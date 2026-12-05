import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, CodeXml, Github } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { progressProfiles, progressRefreshMs } from "@/data/progress";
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
const updatedLabel = new Intl.DateTimeFormat("en-IN", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

async function loadProgress(platform, signal) {
  const response = await fetch(`/api/progress/${platform}`, { signal });
  if (!response.ok) throw new Error(`Could not load ${platform} progress`);
  return response.json();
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
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: ["portfolio-progress", platform.id],
    queryFn: ({ signal }) => loadProgress(platform.id, signal),
    staleTime: progressRefreshMs,
    refetchInterval: progressRefreshMs,
    retry: 1,
  });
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

        <div className="flex flex-1 flex-col gap-5 p-4 sm:p-5">
          <dl className="grid grid-cols-2 gap-2 min-[540px]:grid-cols-4">
            {platform.metrics.map(([key, label], metricIndex) => (
              <div
                key={key}
                className={`sketch flex min-w-0 flex-col-reverse justify-end gap-1 border-ink/20 px-2.5 py-2 ${tileColors[metricIndex]}`}
              >
                <dt className="text-xs leading-snug font-semibold text-ink-soft">{label}</dt>
                <dd className="font-marker text-xl leading-none font-bold text-ink tabular-nums sm:text-2xl">
                  {data?.[key] == null ? "—" : number.format(data[key])}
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
            <div className="grid min-h-60 place-items-center rounded-2xl border border-dashed border-ink/25 bg-(--progress-tint)/20 p-4 text-center">
              <div>
                <p role="status" className="font-marker text-lg text-ink-soft">
                  {isError
                    ? `${platform.name} progress is temporarily unavailable.`
                    : `Loading ${platform.name} progress…`}
                </p>
                {isError && (
                  <button
                    type="button"
                    disabled={isFetching}
                    onClick={() => refetch()}
                    className="sketch mt-2 cursor-pointer bg-card px-3 py-1 font-marker text-base text-ink hover:bg-(--progress-tint)/60 disabled:opacity-60"
                  >
                    Try again
                  </button>
                )}
              </div>
            </div>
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
            {data && (
              <p className="text-xs text-ink-soft">
                {data.stale || isError
                  ? "Last saved "
                  : data.partial
                    ? "Partially updated "
                    : "Updated "}
                <time dateTime={data.updatedAt}>
                  {updatedLabel.format(new Date(data.updatedAt))} IST
                </time>
              </p>
            )}
          </footer>
        </div>
      </motion.article>
    </div>
  );
}

const chartTitle = "font-marker text-xl leading-none font-bold text-ink";
const detailsGrid = "grid gap-5 border-t border-ink/15 pt-4 min-[420px]:grid-cols-2";

function GitHubDetails({ data }) {
  return (
    <>
      <div className="lg:min-h-38">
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
  const total = counts?.reduce((sum, item) => sum + item.count, 0) ?? 0;
  const distribution =
    counts?.map((item) => ({
      ...item,
      percent: total ? Math.round((item.count / total) * 100) : 0,
    })) ?? null;

  return (
    <>
      <div className="grid gap-4 min-[420px]:grid-cols-2 lg:min-h-38">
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

function Heatmap({ title, days, levels, unit }) {
  if (!days?.length) {
    return (
      <div>
        <h4 className={chartTitle}>{title}</h4>
        <p className="mt-2 text-sm text-ink-soft">Calendar unavailable.</p>
      </div>
    );
  }

  const firstWeekday = new Date(days[0].date).getUTCDay();
  const cells = [...Array(firstWeekday).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };
  const months = [];

  for (const [index, day] of cells.entries()) {
    if (!day) continue;
    const month = day.date.slice(0, 7);
    const column = Math.floor(index / 7) + 1;
    if (month !== months.at(-1)?.month && column < weeks - 1) {
      months.push({ month, column, label: monthLabel.format(new Date(day.date)) });
    }
  }

  return (
    <div className="min-w-0">
      <h4 className={chartTitle}>{title}</h4>
      <div
        role="img"
        aria-label={`${days.length} days of ${unit}, with activity on ${days.filter((day) => day.count > 0).length} days`}
        className="mt-3"
      >
        <div
          aria-hidden="true"
          className="mb-1 grid text-[0.65rem] leading-none text-ink-soft"
          style={columns}
        >
          {months.map(({ month, column, label }, index) => (
            <span
              key={month}
              style={{ gridColumnStart: column, gridRowStart: 1 }}
              className={weeks > 25 && index % 2 ? "hidden min-[540px]:block" : ""}
            >
              {label}
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="grid grid-flow-col grid-rows-7 gap-[2px]"
          style={columns}
        >
          {cells.map((day, index) => (
            <span
              key={day?.date ?? `padding-${index}`}
              title={day ? `${day.date} · ${number.format(day.count)} ${unit}` : undefined}
              className={`aspect-square rounded-[2px] ${day ? levels[day.level] : ""}`}
            />
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 flex items-center gap-1 text-[0.65rem] text-ink-soft">
        Less{" "}
        {levels.map((level) => (
          <span key={level} className={`size-2 rounded-[2px] ${level}`} />
        ))}{" "}
        More
      </div>
    </div>
  );
}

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
