import {
  dayMs,
  mergeProgress,
  progressCacheMs,
  progressProfiles,
  utcDate,
} from "../data/progress.js";
import { env } from "node:process";

const githubApi = "https://api.github.com";
const leetcodeApi = "https://leetcode.com/graphql";
const upstreamCooldowns = new Map();

const githubActivity = {
  PushEvent: "Pushed to",
  PullRequestEvent: "Pull request in",
  IssuesEvent: "Issue in",
  CreateEvent: "Created in",
  ReleaseEvent: "Released in",
  WatchEvent: "Starred",
};

async function request(url, options = {}) {
  const { origin } = new URL(url);
  const now = Date.now();
  if (upstreamCooldowns.get(origin) > now) throw new Error("Upstream is cooling down");

  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(6500) });
  const retryAfter = response.headers.get("retry-after");
  const retryAt =
    retryAfter &&
    (/^\d+$/.test(retryAfter) ? now + Number(retryAfter) * 1000 : Date.parse(retryAfter));
  const resetAt =
    response.headers.get("x-ratelimit-remaining") === "0"
      ? Number(response.headers.get("x-ratelimit-reset")) * 1000
      : 0;
  const limited = response.status === 429 || (origin === githubApi && response.status === 403);
  const cooldownUntil = Math.max(retryAt || 0, resetAt || 0, limited ? now + progressCacheMs : 0);
  if (cooldownUntil > now) {
    upstreamCooldowns.set(origin, Math.max(upstreamCooldowns.get(origin) ?? 0, cooldownUntil));
  }
  if (!response.ok) throw new Error(`Upstream responded with ${response.status}`);
  return response;
}

function validCount(count) {
  return Number.isSafeInteger(count) && count >= 0;
}

function streaks(activeDates, today) {
  let previous = -Infinity;
  let streak = 0;
  let longestStreak = 0;

  for (const date of new Set(activeDates.sort())) {
    const timestamp = Date.parse(date);
    if (timestamp > today) break;
    streak = timestamp - previous === dayMs ? streak + 1 : 1;
    longestStreak = Math.max(longestStreak, streak);
    previous = timestamp;
  }

  return { currentStreak: today - previous <= dayMs ? streak : 0, longestStreak };
}

function parseGitHubCalendar(html) {
  const tooltips = new Map(
    [...html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g)].map(
      ([, id, label]) => [id, label.trim()],
    ),
  );
  const days = [];

  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = tag.match(/\bdata-date="([^"]+)"/)?.[1];
    const id = tag.match(/\bid="(contribution-day-component-[^"]+)"/)?.[1];
    const level = Number(tag.match(/\bdata-level="([0-4])"/)?.[1]);
    const label = tooltips.get(id);
    const count = label?.startsWith("No contributions on ")
      ? 0
      : Number(label?.match(/^([\d,]+) contributions? on /)?.[1].replaceAll(",", ""));
    if (!validCount(count) || !validCount(level)) {
      throw new Error("Unrecognized GitHub contribution cell");
    }
    days.push({ date, count, level });
  }
  return days;
}

const githubLevels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];
const githubCalendarQuery = `
  query PortfolioCalendar($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }
`;

async function githubCalendar(username, token, today) {
  const start = today - 364 * dayMs;
  let days;

  if (token) {
    const response = await request(`${githubApi}/graphql`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query: githubCalendarQuery,
        variables: {
          username,
          from: new Date(start).toISOString(),
          to: new Date(today + dayMs - 1).toISOString(),
        },
      }),
    });
    const { data, errors } = await response.json();
    if (errors?.length) throw new Error("GitHub GraphQL calendar is unavailable");
    const weeks = data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    days = weeks
      ?.flatMap(({ contributionDays }) => contributionDays)
      .map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: githubLevels.indexOf(day.contributionLevel),
      }));
    if (!days) throw new Error("GitHub GraphQL calendar is incomplete");
  } else {
    // GitHub's public profile endpoint switches to a calendar year when given a date range.
    const url = `https://github.com/users/${encodeURIComponent(username)}/contributions`;
    days = parseGitHubCalendar(await (await request(url)).text());
  }

  const byDate = new Map(days.map((day) => [day.date, day]));
  return Array.from({ length: 365 }, (_, index) => {
    const day = byDate.get(utcDate(start + index * dayMs));
    if (!day || !validCount(day.count) || !validCount(day.level) || day.level > 4) {
      throw new Error("Incomplete GitHub contribution calendar");
    }
    return day;
  });
}

async function githubLanguages(url, headers) {
  const counts = new Map();
  let total = 0;

  while (url) {
    const response = await request(url, { headers });
    const repos = await response.json();
    for (const repo of repos) {
      if (repo.fork || repo.private || !repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      total += 1;
    }
    const next = response.headers.get("link")?.match(/<([^>]+)>; rel="next"/)?.[1];
    url = next && new URL(next).origin === githubApi ? next : null;
  }

  return [...counts]
    .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
    .slice(0, 4)
    .map(([name, count]) => ({ name, percent: Math.round((count / total) * 100) }));
}

function githubEvents(events) {
  return events
    .filter(({ type, repo }) => githubActivity[type] && /^[\w.-]+\/[\w.-]+$/.test(repo?.name))
    .slice(0, 3)
    .map((event) => ({
      id: event.id,
      label: githubActivity[event.type],
      title: event.repo.name.split("/")[1],
      url: `https://github.com/${event.repo.name}`,
      date: event.created_at,
    }));
}

async function fetchGitHub(today) {
  const username = progressProfiles.github;
  const token = env.GITHUB_TOKEN;
  const profileUrl = `${githubApi}/users/${encodeURIComponent(username)}`;
  const headers = {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const getJson = async (url) => (await request(url, { headers })).json();
  const getCalendar = () =>
    githubCalendar(username, token, today).catch((error) => {
      if (!token) throw error;
      return githubCalendar(username, null, today);
    });

  const results = await Promise.allSettled([
    getCalendar(),
    getJson(profileUrl).then(({ public_repos }) =>
      validCount(public_repos) ? public_repos : null,
    ),
    githubLanguages(`${profileUrl}/repos?type=owner&per_page=100`, headers),
    getJson(`${profileUrl}/events/public?per_page=30`).then(githubEvents),
  ]);
  const [calendar, repositories, languages, activity] = results.map((result) =>
    result.status === "fulfilled" ? result.value : null,
  );
  const progress = { calendar, repositories, languages, activity };
  if (calendar) {
    progress.contributions = calendar.reduce((total, day) => total + day.count, 0);
    Object.assign(
      progress,
      streaks(
        calendar.filter(({ count }) => count > 0).map(({ date }) => date),
        today,
      ),
    );
  }
  return progress;
}

const leetcodeQuery = `
  query PortfolioProgress($username: String!, $year: Int!, $previousYear: Int!) {
    matchedUser(username: $username) {
      profile { ranking }
      submitStatsGlobal { acSubmissionNum { difficulty count } }
      currentCalendar: userCalendar(year: $year) { activeYears submissionCalendar }
      previousCalendar: userCalendar(year: $previousYear) { submissionCalendar }
    }
    recentAcSubmissionList(username: $username, limit: 3) { id title titleSlug timestamp }
  }
`;

async function leetcodeRequest(query, variables = {}) {
  const response = await request(leetcodeApi, {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com/" },
    body: JSON.stringify({
      query,
      variables: { username: progressProfiles.leetcode, ...variables },
    }),
  });
  return response.json();
}

function leetcodeCounts(calendar, year) {
  try {
    const data = JSON.parse(calendar?.submissionCalendar);
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    const counts = new Map();
    for (const [seconds, count] of Object.entries(data)) {
      const timestamp = Math.floor((Number(seconds) * 1000) / dayMs) * dayMs;
      if (!/^\d+$/.test(seconds) || !Number.isFinite(timestamp) || !validCount(count)) return null;
      if (new Date(timestamp).getUTCFullYear() === year) {
        counts.set(timestamp, (counts.get(timestamp) ?? 0) + count);
      }
    }
    return counts;
  } catch {
    return null;
  }
}

const pastLeetcodeYears = new Map();

async function leetcodeHistory(years) {
  const missing = years.filter((year) => !(pastLeetcodeYears.get(year)?.expires > Date.now()));
  if (missing.length) {
    const fields = missing
      .map((year) => `y${year}: userCalendar(year: ${year}) { submissionCalendar }`)
      .join("\n");
    const { data } = await leetcodeRequest(`
      query PortfolioHistory($username: String!) {
        matchedUser(username: $username) { ${fields} }
      }
    `);
    for (const year of missing) {
      const counts = leetcodeCounts(data?.matchedUser?.[`y${year}`], year);
      if (counts) pastLeetcodeYears.set(year, { counts, expires: Date.now() + dayMs });
    }
  }
  return years.map((year) => pastLeetcodeYears.get(year)?.counts);
}

async function fetchLeetCode(today) {
  const year = new Date(today).getUTCFullYear();
  const { data } = await leetcodeRequest(leetcodeQuery, { year, previousYear: year - 1 });
  const user = data?.matchedUser;
  if (!user) throw new Error("LeetCode profile is unavailable");

  const current = leetcodeCounts(user.currentCalendar, year);
  const previous = leetcodeCounts(user.previousCalendar, year - 1);
  const start = today - 89 * dayMs;
  const activeYears = user.currentCalendar?.activeYears;
  const previousRequired = !Array.isArray(activeYears) || activeYears.includes(year - 1);
  const includesPrevious = new Date(start).getUTCFullYear() < year;
  const calendar =
    current && (!includesPrevious || previous || !previousRequired)
      ? Array.from({ length: 90 }, (_, index) => {
          const time = start + index * dayMs;
          const count = current.get(time) ?? previous?.get(time) ?? 0;
          return { date: utcDate(time), count, level: Math.min(count, 4) };
        })
      : null;

  const stats = user.submitStatsGlobal?.acSubmissionNum;
  const solved = stats?.find(({ difficulty }) => difficulty === "All")?.count;
  const difficulties = ["Easy", "Medium", "Hard"].map((name) => ({
    name,
    count: stats?.find(({ difficulty }) => difficulty === name)?.count,
  }));
  const validDifficulties =
    validCount(solved) &&
    difficulties.every(({ count }) => validCount(count)) &&
    difficulties.reduce((sum, { count }) => sum + count, 0) === solved;
  const rank = user.profile?.ranking;
  const submissions = data.recentAcSubmissionList;
  const activity =
    Array.isArray(submissions) &&
    submissions.every(
      ({ id, title, titleSlug, timestamp }) =>
        id &&
        title &&
        titleSlug &&
        /^\d+$/.test(timestamp) &&
        Number.isFinite(Date.parse(new Date(Number(timestamp) * 1000))),
    )
      ? submissions.map(({ id, title, titleSlug, timestamp }) => ({
          id,
          title,
          url: `https://leetcode.com/problems/${encodeURIComponent(titleSlug)}/`,
          date: new Date(Number(timestamp) * 1000).toISOString(),
        }))
      : null;

  let results;
  if (current && (previous || !previousRequired) && Array.isArray(activeYears)) {
    const olderYears = [...new Set(activeYears)].filter(
      (activeYear) => Number.isInteger(activeYear) && activeYear >= 2011 && activeYear < year - 1,
    );
    try {
      const history = await leetcodeHistory(olderYears);
      if (history.every(Boolean)) {
        const activeDates = [current, previous, ...history]
          .filter(Boolean)
          .flatMap((counts) =>
            [...counts].filter(([, count]) => count > 0).map(([time]) => utcDate(time)),
          );
        results = streaks(activeDates, today);
      }
    } catch {
      // The current calendar and solved statistics can still be refreshed.
    }
  }

  return {
    solved: validDifficulties ? solved : null,
    difficulties: validDifficulties ? difficulties : null,
    rank: validCount(rank) ? rank : null,
    calendar,
    activity,
    currentStreak: results?.currentStreak ?? null,
    longestStreak: results?.longestStreak ?? null,
  };
}

const providers = { github: fetchGitHub, leetcode: fetchLeetCode };
const snapshots = new Map();
const attempts = new Map();
const inFlight = new Map();

export function getProgress(platform) {
  if (inFlight.has(platform)) return inFlight.get(platform);

  const now = Date.now();
  const day = utcDate(now);
  const previous = snapshots.get(platform);
  const attempt = attempts.get(platform);
  if (attempt?.day === day && now - attempt.time < progressCacheMs) return attempt.result;

  const pending = providers[platform](Date.parse(day))
    .then((data) => {
      const fields = Object.values(data);
      if (fields.every((value) => value == null)) throw new Error("Progress is unavailable");
      const next = {
        ...data,
        updatedAt: new Date().toISOString(),
        day,
        partial: fields.some((value) => value == null),
      };
      const snapshot = mergeProgress(previous, next);
      snapshots.set(platform, snapshot);
      return snapshot;
    })
    .catch(() => (previous ? { ...previous, stale: true } : null))
    .finally(() => inFlight.delete(platform));

  attempts.set(platform, { day, time: now, result: pending });
  inFlight.set(platform, pending);
  return pending;
}
