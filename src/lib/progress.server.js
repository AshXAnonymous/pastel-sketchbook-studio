import { progressProfiles, progressRefreshMs } from "../data/progress.js";

const dayMs = 24 * 60 * 60 * 1000;
const githubApi = "https://api.github.com/users";
const leetcodeApi = "https://leetcode.com/graphql";

const githubActivity = {
  PushEvent: "Pushed to",
  PullRequestEvent: "Pull request in",
  IssuesEvent: "Issue in",
  CreateEvent: "Created in",
  ReleaseEvent: "Released in",
  WatchEvent: "Starred",
};

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(6500) });
  if (!response.ok) throw new Error(`Upstream responded with ${response.status}`);
  return response;
}

function streaks(calendar) {
  if (!calendar) return { currentStreak: null, longestStreak: null };

  let longestStreak = 0;
  let currentStreak = 0;
  let throughYesterday = 0;

  for (const day of calendar) {
    throughYesterday = currentStreak;
    currentStreak = day.count > 0 ? currentStreak + 1 : 0;
    longestStreak = Math.max(longestStreak, currentStreak);
  }

  return { currentStreak: currentStreak || throughYesterday, longestStreak };
}

function parseGitHubCalendar(html) {
  const tooltips = new Map(
    [...html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g)].map(
      ([, id, label]) => [id, label.trim()],
    ),
  );

  const cells = html.matchAll(
    /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\bid="(contribution-day-component-[^"]+)"[^>]*\bdata-level="([0-4])"/g,
  );
  const days = [...cells].map(([, date, id, level]) => {
    const label = tooltips.get(id);
    const number = label?.match(/^([\d,]+) contributions? on /)?.[1];
    if (label?.startsWith("No contributions on ")) return { date, count: 0, level: 0 };
    if (number) return { date, count: Number(number.replaceAll(",", "")), level: Number(level) };
    throw new Error("Unrecognized GitHub contribution count");
  });

  days.sort((first, second) => first.date.localeCompare(second.date));
  if (days.length < 365) throw new Error("Incomplete GitHub contribution calendar");
  return days.slice(-365);
}

function githubLanguages(repos) {
  if (!Array.isArray(repos)) return null;

  const counts = new Map();
  let total = 0;

  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    total += 1;
  }

  return [...counts]
    .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
    .slice(0, 4)
    .map(([name, count]) => ({ name, percent: Math.round((count / total) * 100) }));
}

function githubEvents(events) {
  if (!Array.isArray(events)) return null;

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

async function fetchGitHub() {
  const username = encodeURIComponent(progressProfiles.github);
  const profileUrl = `${githubApi}/${username}`;
  const headers = { Accept: "application/vnd.github+json" };
  const getJson = async (url) => (await request(url, { headers })).json();

  const results = await Promise.allSettled([
    request(`https://github.com/users/${username}/contributions`)
      .then((response) => response.text())
      .then(parseGitHubCalendar),
    getJson(profileUrl),
    getJson(`${profileUrl}/repos?type=owner&sort=pushed&per_page=100`),
    getJson(`${profileUrl}/events/public?per_page=15`),
  ]);
  const [calendar, profile, repos, events] = results.map((result) =>
    result.status === "fulfilled" ? result.value : null,
  );
  if (!calendar && !profile && !repos && !events) throw new Error("GitHub is unavailable");

  return {
    calendar,
    contributions: calendar?.reduce((total, day) => total + day.count, 0) ?? null,
    repositories: profile?.public_repos ?? null,
    languages: githubLanguages(repos),
    activity: githubEvents(events),
    ...streaks(calendar),
    partial: results.some((result) => result.status === "rejected"),
  };
}

const leetcodeQuery = `
  query PortfolioProgress($username: String!, $year: Int!, $previousYear: Int!) {
    matchedUser(username: $username) {
      profile { ranking }
      submitStatsGlobal { acSubmissionNum { difficulty count } }
      currentCalendar: userCalendar(year: $year) { submissionCalendar }
      previousCalendar: userCalendar(year: $previousYear) { submissionCalendar }
    }
    recentAcSubmissionList(username: $username, limit: 3) { id title titleSlug timestamp }
  }
`;

function leetCodeDays(user, today) {
  if (!user.currentCalendar?.submissionCalendar || !user.previousCalendar?.submissionCalendar) {
    return null;
  }

  const counts = {
    ...JSON.parse(user.previousCalendar.submissionCalendar),
    ...JSON.parse(user.currentCalendar.submissionCalendar),
  };
  const startOfToday = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());

  return Array.from({ length: 365 }, (_, index) => {
    const timestamp = startOfToday - (364 - index) * dayMs;
    const count = Number(counts[timestamp / 1000]) || 0;
    return {
      date: new Date(timestamp).toISOString().slice(0, 10),
      count,
      level: Math.min(count, 4),
    };
  });
}

async function fetchLeetCode() {
  const today = new Date();
  const year = today.getUTCFullYear();
  const response = await request(leetcodeApi, {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com/" },
    body: JSON.stringify({
      query: leetcodeQuery,
      variables: { username: progressProfiles.leetcode, year, previousYear: year - 1 },
    }),
  });
  const { data, errors } = await response.json();
  const user = data?.matchedUser;
  if (!user) throw new Error("LeetCode profile is unavailable");

  const calendar = leetCodeDays(user, today);
  const stats = user.submitStatsGlobal?.acSubmissionNum;
  const getCount = (name) => stats?.find(({ difficulty }) => difficulty === name)?.count ?? null;
  const submissions = data.recentAcSubmissionList;

  return {
    calendar: calendar?.slice(-90) ?? null,
    solved: getCount("All"),
    rank: user.profile?.ranking || null,
    difficulties: stats
      ? ["Easy", "Medium", "Hard"].map((name) => ({ name, count: getCount(name) ?? 0 }))
      : null,
    activity: Array.isArray(submissions)
      ? submissions.map(({ id, title, titleSlug, timestamp }) => ({
          id,
          title,
          url: `https://leetcode.com/problems/${encodeURIComponent(titleSlug)}/`,
          date: new Date(Number(timestamp) * 1000).toISOString(),
        }))
      : null,
    ...streaks(calendar),
    partial: Boolean(errors?.length) || !calendar || !stats || !submissions,
  };
}

const providers = { github: fetchGitHub, leetcode: fetchLeetCode };
const snapshots = new Map();
const inFlight = new Map();

export function getProgress(platform) {
  const previous = snapshots.get(platform);
  if (previous && Date.now() - Date.parse(previous.updatedAt) < progressRefreshMs) {
    return Promise.resolve(previous);
  }
  if (inFlight.has(platform)) return inFlight.get(platform);

  const pending = providers[platform]()
    .then((data) => {
      if (data.partial && previous && !previous.partial) return { ...previous, stale: true };
      const snapshot = { ...data, updatedAt: new Date().toISOString() };
      snapshots.set(platform, snapshot);
      return snapshot;
    })
    .catch((error) => {
      if (previous) return { ...previous, stale: true };
      throw error;
    })
    .finally(() => inFlight.delete(platform));

  inFlight.set(platform, pending);
  return pending;
}
