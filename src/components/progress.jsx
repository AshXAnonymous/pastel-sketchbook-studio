import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowUpRight, CodeXml, Github, RotateCw } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  dayMs,
  mergeProgress,
  progressCacheMs,
  progressProfiles,
  progressRefreshMs,
  utcDate,
} from "@/data/progress";
import { SectionTitle } from "./doodles";

const platforms = [
  {
    id: "github",
    name: "GitHub",
    icon: Github,
    url: `https://github.com/${progressProfiles.github}`,
    tint: "var(--pastel-mint)",
    metrics: [
      ["contributions", "Contributions"],
      ["currentStreak", "Current streak"],
      ["longestStreak", "Longest streak"],
      ["repositories", "Public repos"],
    ],
  },
  {
    id: "leetcode",
    name: "LeetCode",
    icon: CodeXml,
    url: `https://leetcode.com/u/${progressProfiles.leetcode}/`,
    tint: "var(--pastel-peach)",
    metrics: [
      ["solved", "Problems solved"],
      ["currentStreak", "Current streak"],
      ["longestStreak", "Longest streak"],
      ["rank", "Global rank"],
    ],
  },
];

const tileColors = ["bg-mint/65", "bg-pink/65", "bg-butter/65", "bg-sky/65"];
const githubLevels = ["bg-ink/10", "bg-mint", "bg-emerald-200", "bg-emerald-400", "bg-emerald-600"];
const leetcodeLevels = ["bg-ink/10", "bg-peach", "bg-amber-200", "bg-amber-300", "bg-amber-500"];
const difficultyColors = ["var(--pastel-mint)", "var(--pastel-butter)", "var(--pastel-pink)"];
const languageColors = [
  "var(--pastel-mint)",
  "var(--pastel-lilac)",
  "var(--pastel-sky)",
  "var(--pastel-peach)",
];
const number = new Intl.NumberFormat("en-US");
const dateLabel = new Intl.DateTimeFormat("en-IN", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const calendarDateLabel = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const updatedLabel = new Intl.DateTimeFormat("en-IN", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
const relativeTime = new Intl.RelativeTimeFormat("en");

async function loadProgress(platform, signal, manual, previous) {
  const response = await fetch(`/api/progress/${platform}`, {
    signal,
    method: manual ? "POST" : "GET",
  });
  if (!response.ok) throw new Error(`Could not load ${platform} progress`);
  const snapshot = await response.json();
  const progress = mergeProgress(previous(), snapshot);
  if (!progress.stale && !signal.aborted) {
    try {
      localStorage.setItem(`portfolio-progress:${platform}`, JSON.stringify(progress));
    } catch {
      // The in-memory query still works when browser storage is unavailable.
    }
  }
  return progress;
}

export function Progress() {
  return (
    <section
      id="progress"
      aria-label="Consistent progress"
      className="scroll-mt-28 overflow-x-clip py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle doodles={{ left: "gitHub", right: "code" }}>
          consistent progress ✦
        </SectionTitle>
        <div className="grid gap-7 lg:grid-cols-2">
          {platforms.map((platform, index) => (
            <ProgressCard key={platform.id} platform={platform} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressCard({ platform, index }) {
  const target = useRef(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "start 60%"] });
  const reveal = useSpring(scrollYProgress, { stiffness: 145, damping: 28, mass: 0.35 });
  const x = useTransform(reveal, [0, 1], [index === 0 ? -76 : 76, 0]);
  const opacity = useTransform(reveal, [0, 0.85, 1], [0, 1, 1]);
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => ["portfolio-progress", platform.id], [platform.id]);
  const manualRefresh = useRef(false);
  const [ready, setReady] = useState(false);
  const { data, isError, fetchStatus, refetch } = useQuery({
    queryKey,
    queryFn: ({ signal }) => {
      const manual = manualRefresh.current;
      manualRefresh.current = false;
      return loadProgress(platform.id, signal, manual, () => queryClient.getQueryData(queryKey));
    },
    enabled: ready,
    staleTime: ({ state }) => {
      if (!state.data || state.data.day !== utcDate(Date.now())) return 0;
      if (state.error || state.data.stale || state.data.partial) return progressCacheMs;
      return Math.max(
        0,
        Date.parse(state.data.updatedAt) + progressRefreshMs - state.dataUpdatedAt,
      );
    },
    refetchOnWindowFocus: ({ state }) =>
      state.data?.day !== utcDate(Date.now()) ? "always" : true,
    refetchOnReconnect: true,
    refetchInterval: progressRefreshMs,
    refetchIntervalInBackground: false,
    retry: false,
  });

  useEffect(() => {
    if (!queryClient.getQueryData(queryKey)) {
      try {
        const saved = JSON.parse(localStorage.getItem(`portfolio-progress:${platform.id}`));
        if (saved?.day && Number.isFinite(Date.parse(saved.updatedAt))) {
          queryClient.setQueryData(queryKey, saved, { updatedAt: Date.parse(saved.updatedAt) });
        }
      } catch {
        // Storage can be unavailable or contain an older, invalid entry.
      }
    }
    setReady(true);
  }, [platform.id, queryClient, queryKey]);

  useEffect(() => {
    if (!ready) return;
    let timer;
    const schedule = () => {
      const now = Date.now();
      timer = window.setTimeout(
        () => {
          if (!document.hidden) void refetch({ cancelRefetch: false });
          schedule();
        },
        dayMs - (now % dayMs),
      );
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [ready, refetch]);

  const refresh = () => {
    if (!ready || queryClient.getQueryState(queryKey)?.fetchStatus !== "idle") return;
    manualRefresh.current = true;
    void refetch({ cancelRefetch: false });
  };

  const loading = !data && !isError;
  const Icon = platform.icon;

  return (
    <div ref={target} className="min-w-0">
      <motion.article
        aria-labelledby={`progress-${platform.id}-title`}
        style={{
          "--progress-tint": platform.tint,
          x,
          opacity,
        }}
        className="paper grain flex h-full min-w-0 flex-col overflow-hidden bg-card motion-reduce:transform-none! motion-reduce:opacity-100!"
      >
        <header className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-stretch border-b-2 border-ink/20 bg-(--progress-tint)/55">
          <span
            aria-hidden="true"
            className="grid place-items-center border-r-2 border-ink/20 bg-(--progress-tint) font-marker text-2xl font-bold text-ink"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 px-3 py-3 sm:px-4">
            <h3
              id={`progress-${platform.id}-title`}
              className="text-xl leading-snug text-ink sm:text-2xl"
            >
              {platform.name}
            </h3>
            <p className="mt-0.5 truncate font-marker text-lg leading-none text-ink-soft">
              @{progressProfiles[platform.id]}
            </p>
          </div>
          <Icon aria-hidden="true" className="mr-4 size-6 self-center text-ink-soft sm:mr-5" />
        </header>

        <div className="flex min-w-0 flex-1 flex-col gap-5 p-4 sm:p-5">
          <dl className="grid grid-cols-2 gap-2 min-[540px]:grid-cols-4">
            {platform.metrics.map(([key, label], metricIndex) => (
              <div
                key={key}
                className={`sketch flex min-w-0 flex-col-reverse justify-end gap-1 border-ink/20 px-2.5 py-2 ${tileColors[metricIndex]}`}
              >
                <dt className="text-xs leading-snug font-semibold text-ink-soft">{label}</dt>
                <dd className="font-marker text-xl leading-none font-bold text-ink tabular-nums sm:text-2xl">
                  {loading ? (
                    <Skeleton className="h-[1em] w-12" />
                  ) : data?.[key] == null ? (
                    "—"
                  ) : (
                    number.format(data[key])
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {data ? (
            platform.id === "github" ? (
              <GitHubDetails data={data} />
            ) : (
              <LeetCodeDetails data={data} />
            )
          ) : (
            <ProgressPlaceholder platform={platform} loading={loading} />
          )}

          <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-ink/15 pt-3">
            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch inline-flex items-center gap-1.5 bg-(--progress-tint) px-3 py-1.5 font-marker text-lg leading-none font-bold text-ink transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {platform.name} profile <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <Freshness
              data={data}
              platform={platform}
              isError={isError}
              fetching={fetchStatus === "fetching"}
              disabled={!ready || fetchStatus !== "idle"}
              refresh={refresh}
            />
          </footer>
        </div>
      </motion.article>
    </div>
  );
}

function Skeleton({ className }) {
  return (
    <span
      aria-hidden="true"
      className={`block rounded-md bg-(--progress-tint)/65 motion-safe:animate-pulse ${className}`}
    />
  );
}

function ProgressPlaceholder({ platform, loading }) {
  const leetcode = platform.id === "leetcode";
  return (
    <>
      <div className="min-h-36 lg:min-h-44">
        <p role="status" className={loading ? "sr-only" : "font-marker text-lg text-ink-soft"}>
          {loading
            ? `Loading ${platform.name} progress…`
            : `${platform.name} progress is temporarily unavailable.`}
        </p>
        {loading && (
          <div className={leetcode ? leetcodeCharts : ""}>
            {leetcode && (
              <div>
                <Skeleton className="h-5 w-28" />
                <Skeleton className="mt-3 size-18 rounded-full!" />
              </div>
            )}
            <div className={leetcode ? "max-w-56 lg:max-w-40" : undefined}>
              <Skeleton className="h-5 w-32" />
              <Skeleton className={`mt-3 w-full ${leetcode ? "h-26" : "h-20"}`} />
              <Skeleton className={`mt-2 w-20 ${leetcode ? "h-7" : "h-4"}`} />
            </div>
          </div>
        )}
      </div>
      <div aria-hidden="true" className={`${detailsGrid} min-h-32`}>
        {loading &&
          [0, 1].map((column) => (
            <div key={column} className="space-y-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
      </div>
    </>
  );
}

function Freshness({ data, platform, isError, fetching, disabled, refresh }) {
  const [now, setNow] = useState(null);
  const updatedAt = data?.updatedAt;
  useEffect(() => {
    if (!updatedAt) return;
    const tick = () => setNow(Date.now());
    tick();
    const elapsed = Math.max(0, Date.now() - Date.parse(updatedAt));
    let interval;
    const timeout = window.setTimeout(
      () => {
        tick();
        interval = window.setInterval(tick, 60_000);
      },
      60_000 - (elapsed % 60_000),
    );
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [updatedAt]);

  const minutes = Math.max(0, Math.floor((now - Date.parse(updatedAt)) / 60_000));
  const age =
    !now || minutes < 1
      ? "just now"
      : minutes < 60
        ? relativeTime.format(-minutes, "minute")
        : minutes < 1440
          ? relativeTime.format(-Math.floor(minutes / 60), "hour")
          : relativeTime.format(-Math.floor(minutes / 1440), "day");
  const stale = isError || data?.stale;
  const action = `${isError && !data ? "Retry" : "Refresh"} ${platform.name} statistics`;

  return (
    <div className="flex min-w-0 items-center gap-1">
      <div className="text-sm leading-tight text-ink-soft">
        <p className="flex items-center gap-1.5 font-marker">
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${stale || data?.partial ? "bg-amber-500" : data ? "bg-emerald-500" : "bg-ink/25"}`}
          />
          {data ? (
            <span>
              {stale ? "Last saved" : data.partial ? "Partially updated" : "Updated"}{" "}
              <time dateTime={updatedAt} title={`${updatedLabel.format(new Date(updatedAt))} IST`}>
                {age}
              </time>
            </span>
          ) : isError ? (
            "Try again"
          ) : (
            "Checking for updates"
          )}
        </p>
        {data && (stale || data.partial) && (
          <p role="status" className="mt-0.5 text-xs">
            {stale
              ? "Fresh data is unavailable right now."
              : "Some statistics couldn’t be refreshed."}
          </p>
        )}
      </div>
      <button
        type="button"
        aria-label={action}
        title={action}
        aria-busy={fetching}
        disabled={disabled}
        onClick={refresh}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-(--progress-tint)/65 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-60"
      >
        <RotateCw
          aria-hidden="true"
          className={`size-4 -rotate-12 ${fetching ? "motion-safe:animate-[spin_1.6s_linear_infinite]" : ""}`}
        />
      </button>
    </div>
  );
}

const chartTitle = "font-marker text-xl leading-none font-bold text-ink";
const detailsGrid =
  "grid grid-cols-1 gap-5 border-t border-ink/15 pt-4 min-[420px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]";
const leetcodeCharts = "grid grid-cols-1 gap-4 min-[420px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]";

function GitHubDetails({ data }) {
  return (
    <>
      <div className="min-h-36 lg:min-h-44">
        <Heatmap
          title="Contribution calendar"
          days={data.calendar}
          levels={githubLevels}
          unit="contributions"
        />
      </div>
      <div className={detailsGrid}>
        <RecentActivity items={data.activity} />
        <Distribution
          title="Top languages"
          entries={data.languages}
          colors={languageColors}
          note="By primary language in public repositories"
        />
      </div>
    </>
  );
}

function LeetCodeDetails({ data }) {
  const counts = data.difficulties;
  const total = data.solved ?? 0;
  const distribution =
    counts?.map((item) => ({
      ...item,
      percent: total ? Math.round((item.count / total) * 100) : 0,
    })) ?? null;

  return (
    <>
      <div className={`${leetcodeCharts} lg:min-h-44`}>
        <SolvedRing data={counts} total={total} />
        <div className="min-w-0 max-w-56 lg:max-w-40">
          <Heatmap
            title="Last 90 days"
            days={data.calendar}
            levels={leetcodeLevels}
            unit="submissions"
          />
        </div>
      </div>
      <div className={detailsGrid}>
        <RecentActivity items={data.activity} />
        <Distribution title="Difficulty" entries={distribution} colors={difficultyColors} />
      </div>
    </>
  );
}

const Heatmap = memo(function Heatmap({ title, days, levels, unit }) {
  const grid = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [tabStop, setTabStop] = useState(null);
  const { cells, weeks, months, activeDays } = useMemo(() => {
    if (!days?.length) return { cells: [], weeks: 0, months: [], activeDays: 0 };
    const firstWeekday = new Date(days[0].date).getUTCDay();
    const weeks = Math.ceil((firstWeekday + days.length) / 7);
    const months = [];
    let activeDays = 0;

    const cells = days.map((day, index) => {
      const offset = firstWeekday + index;
      const column = Math.floor(offset / 7) + 1;
      const month = day.date.slice(0, 7);
      if (month !== months.at(-1)?.month) {
        months.push({ month, column, label: monthLabel.format(new Date(day.date)) });
      }
      if (day.count > 0) activeDays += 1;
      return {
        ...day,
        column,
        row: (offset % 7) + 2,
        label: `${calendarDateLabel.format(new Date(day.date))} · ${number.format(day.count)} ${day.count === 1 ? unit.slice(0, -1) : unit}`,
      };
    });
    return { cells, weeks, months, activeDays };
  }, [days, unit]);

  useLayoutEffect(() => {
    const element = grid.current;
    if (!element) return;
    const labels = Array.from(element.querySelectorAll("[data-calendar-month]"));
    const alignMonths = () => {
      const gap = Number.parseFloat(getComputedStyle(element).columnGap) * 2;
      let nextLeft = element.getBoundingClientRect().right + gap;
      // Give the newer month priority when its first column is shared with a partial month.
      for (let index = labels.length - 1; index >= 0; index -= 1) {
        const label = labels[index];
        const { left, right } = label.getBoundingClientRect();
        const fits = right + gap <= nextLeft + 0.05;
        label.style.visibility = fits ? "visible" : "hidden";
        if (fits) nextLeft = left;
      }
    };
    alignMonths();
    const observer = new ResizeObserver(alignMonths);
    observer.observe(element);
    for (const label of labels) observer.observe(label);
    document.fonts?.addEventListener("loadingdone", alignMonths);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener("loadingdone", alignMonths);
    };
  }, [months]);

  if (!weeks) {
    return (
      <div>
        <h4 className={chartTitle}>{title}</h4>
        <p className="mt-2 text-sm text-ink-soft">Calendar unavailable.</p>
      </div>
    );
  }

  const moveFocus = (event, index) => {
    const movement = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!(event.key in movement)) return;
    event.preventDefault();
    const nextIndex = Math.min(cells.length - 1, Math.max(0, index + movement[event.key]));
    const next = grid.current.querySelector(`[data-calendar-day="${nextIndex}"]`);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest", inline: "nearest" });
    setHoveredIndex(null);
    setFocusedIndex(nextIndex);
    setTabStop(nextIndex);
  };

  return (
    <div className="min-w-0">
      <h4 className={chartTitle}>{title}</h4>
      <div
        role="group"
        aria-label={`${title}, ${days.length} days of ${unit}, with activity on ${activeDays} days. Use arrow keys to explore dates.`}
        className="mt-3 max-w-full overflow-x-auto overscroll-x-contain"
        onPointerLeave={() => setHoveredIndex(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocusedIndex(null);
        }}
      >
        <div
          ref={grid}
          className="grid grid-rows-[auto_repeat(7,auto)] gap-[var(--heatmap-gap)] overflow-clip [--heatmap-gap:0.125rem]"
          style={{
            "--heatmap-cell": unit === "contributions" ? "0.4375rem" : "0.5625rem",
            gridTemplateColumns: `repeat(${weeks}, minmax(var(--heatmap-cell), 1fr))`,
            minWidth: `calc(${weeks} * var(--heatmap-cell) + ${weeks - 1} * var(--heatmap-gap))`,
          }}
        >
          {months.map(({ month, column, label }) => (
            <span
              key={month}
              aria-hidden="true"
              data-calendar-month={month}
              style={{ gridColumnStart: column, gridRowStart: 1 }}
              className="invisible w-max justify-self-start pb-0.5 text-[0.65rem] leading-none text-ink-soft"
            >
              {label}
            </span>
          ))}
          {cells.map(({ date, column, row, label, level }, index) => (
            <button
              key={date}
              type="button"
              aria-label={label}
              data-calendar-day={index}
              tabIndex={index === (tabStop ?? cells.length - 1) ? 0 : -1}
              style={{ gridColumnStart: column, gridRowStart: row }}
              className={`aspect-square w-full cursor-pointer rounded-[2px] hover:ring-1 hover:ring-inset hover:ring-ink focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ink ${levels[level]}`}
              onPointerEnter={() => setHoveredIndex(index)}
              onFocus={() => {
                setFocusedIndex(index);
                setTabStop(index);
              }}
              onClick={() => setHoveredIndex(index)}
              onKeyDown={(event) => moveFocus(event, index)}
            />
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-x-2 gap-y-1 text-[0.65rem] text-ink-soft">
        <div aria-hidden="true" className="flex items-center gap-1">
          Less
          {levels.map((level) => (
            <span key={level} className={`size-2 rounded-[2px] ${level}`} />
          ))}
          More
        </div>
        <p aria-hidden="true" className={`min-h-4 ${unit === "submissions" ? "basis-full" : ""}`}>
          {cells[hoveredIndex ?? focusedIndex]?.label}
        </p>
      </div>
    </div>
  );
});

function SolvedRing({ data, total }) {
  const easy = total ? (data[0].count / total) * 100 : 0;
  const medium = total ? easy + (data[1].count / total) * 100 : 0;
  const background = total
    ? `conic-gradient(${difficultyColors[0]} 0 ${easy}%, ${difficultyColors[1]} ${easy}% ${medium}%, ${difficultyColors[2]} ${medium}% 100%)`
    : "var(--muted)";

  return (
    <div>
      <h4 className={chartTitle}>Solved problems</h4>
      {data ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div
            aria-hidden="true"
            className="grid size-18 shrink-0 place-items-center rounded-full"
            style={{ background }}
          >
            <span className="grid size-13 place-items-center rounded-full bg-card font-marker text-xl font-bold text-ink">
              {number.format(total)}
            </span>
          </div>
          <ul
            aria-label="Problems solved by difficulty"
            className="grid min-w-19 gap-1 text-xs text-ink-soft"
          >
            {data.map(({ name, count }, index) => (
              <li key={name} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full border border-ink/15"
                  style={{ backgroundColor: difficultyColors[index] }}
                />
                {name} <strong className="ml-auto text-ink">{number.format(count)}</strong>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">Solved counts unavailable.</p>
      )}
    </div>
  );
}

function RecentActivity({ items }) {
  return (
    <div className="min-w-0">
      <h4 className={chartTitle}>Recent activity</h4>
      {items?.length ? (
        <ul className="mt-2 space-y-2">
          {items.map(({ id, label, title, url, date }) => (
            <li
              key={id}
              className="flex items-baseline justify-between gap-2 text-xs text-ink-soft"
            >
              <span className="min-w-0">
                {label && <span className="mr-1">{label}</span>}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold wrap-anywhere text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-primary"
                >
                  {title}
                </a>
              </span>
              <time dateTime={date} className="shrink-0">
                {dateLabel.format(new Date(date))}
              </time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          {items ? "No recent public activity." : "Activity unavailable."}
        </p>
      )}
    </div>
  );
}

function Distribution({ title, entries, colors, note }) {
  return (
    <div className="min-w-0">
      <h4 className={chartTitle}>{title}</h4>
      {note && <p className="mt-1 text-xs text-ink-soft">{note}</p>}
      {entries?.length ? (
        <ul className="mt-2 grid gap-1.5">
          {entries.map(({ name, percent }, index) => (
            <li
              key={name}
              className="grid grid-cols-[4.25rem_minmax(0,1fr)_2.25rem] items-center gap-2 text-xs text-ink-soft"
            >
              <span className="truncate" title={name}>
                {name}
              </span>
              <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-ink/10">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${percent}%`, backgroundColor: colors[index] }}
                />
              </span>
              <span className="text-right font-bold text-ink">{percent}%</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          {entries ? "No public language data." : "Breakdown unavailable."}
        </p>
      )}
    </div>
  );
}
