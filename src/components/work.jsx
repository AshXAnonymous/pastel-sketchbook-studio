import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { milestones, projects } from "@/data/portfolio";
import { Arrow, SectionTechDoodles, SectionTitle, Squiggle, Star, TechDoodle } from "./doodles";

const cardTints = ["bg-pink/60", "bg-sky/60", "bg-butter/60", "bg-mint/60"];

export function Work() {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionTitle
        kicker="my little universe of work"
        doodles={{ left: "gitHub", right: "terminal" }}
      >
        things i&apos;ve made ✦
      </SectionTitle>

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
            className={`paper grain group relative ${cardTints[i % 4]} p-5`}
          >
            <div className="relative flex h-44 items-center justify-center rounded-2xl border-2 border-dashed border-ink/25 bg-card/70">
              <span className="font-display text-5xl text-ink/60 transition-transform group-hover:scale-110">
                {p.emoji}
              </span>
              <span className="absolute right-3 top-3 font-marker text-base text-ink-soft">
                {p.year}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-marker text-lg text-ink-soft">{p.index}</span>
              <h3 className="text-2xl text-ink">{p.title}</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>

            <ul className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full bg-card/80 px-3 py-1 text-xs text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setOpenProject(p)}
              className="sketch mt-5 inline-flex items-center gap-2 bg-card px-4 py-2 font-marker text-lg text-ink transition-transform group-hover:-rotate-2"
            >
              view project
              <Arrow className="h-4 w-8 text-ink/50 transition-transform group-hover:translate-x-1" />
            </button>

            <span className="absolute -left-4 -top-4 text-ink/40 opacity-0 transition-opacity group-hover:opacity-100">
              <Star className="h-8 w-8" />
            </span>
          </motion.article>
        ))}
      </div>

      <Timeline />

      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/35 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={openProject.title}
              className="paper grain w-full max-w-lg bg-card p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-3xl text-ink">
                  {openProject.emoji} {openProject.title}
                </h3>
                <button
                  onClick={() => setOpenProject(null)}
                  className="sketch bg-pink/70 px-3 py-1 font-marker text-lg text-ink"
                >
                  close ✕
                </button>
              </div>
              <Squiggle className="my-4 h-3 w-32 text-primary/60" />
              <p className="leading-relaxed text-ink-soft">{openProject.longDescription}</p>
              <p className="mt-4 font-marker text-lg text-ink-soft">
                {openProject.year} · {openProject.tags.join(" · ")}
              </p>
              <a
                href={openProject.link}
                className="sketch mt-6 inline-block bg-primary px-5 py-2 font-marker text-lg text-primary-foreground"
              >
                visit the live thing →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Timeline() {
  return (
    <section
      id="milestones"
      aria-labelledby="milestones-title"
      className="relative mt-24 scroll-mt-28"
    >
      <SectionTechDoodles left="branch" right="chip" />
      <h3 id="milestones-title" className="text-center text-3xl text-ink sm:text-4xl">
        My Milestones
      </h3>
      <Squiggle className="mx-auto mt-4 mb-10 h-3 w-36 text-primary/60" />

      <ol className="mx-auto max-w-5xl" role="list">
        {milestones.map(({ year, color, entries }) => (
          <li
            key={year}
            style={{ "--milestone-color": `var(--pastel-${color})` }}
            className="group relative grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 not-last:pb-8 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-x-0 md:not-last:pb-10"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-2.5 w-0.5 -translate-x-1/2 bg-primary/60 group-first:top-5 group-last:bottom-[calc(100%-1.25rem)] md:left-1/2"
            />
            <span
              aria-hidden="true"
              className="absolute top-5 left-2.5 h-0.5 w-[1.375rem] -translate-y-1/2 bg-primary/60 md:left-1/2 md:w-14 md:-translate-x-1/2"
            />
            <span
              aria-hidden="true"
              className="absolute top-5 left-2.5 z-10 size-4 -translate-1/2 rounded-full border-2 border-ink/65 bg-(--milestone-color) ring-2 ring-background md:left-1/2"
            />

            <h4 className="sketch relative col-start-2 row-start-1 flex h-10 min-w-18 -rotate-2 items-center justify-center justify-self-start bg-(--milestone-color) px-3 font-marker text-2xl leading-none font-bold text-ink shadow-[2px_3px_0_var(--border)] md:col-start-3 md:group-even:col-start-1 md:group-even:rotate-2 md:group-even:justify-self-end">
              {year}
            </h4>

            <ol
              className="paper grain col-start-2 row-start-2 min-w-0 divide-y divide-ink/15 p-4 sm:p-5 md:col-start-1 md:row-start-1 md:group-even:col-start-3"
              role="list"
            >
              {entries.map(({ title, organization, dates, doodle, description }) => (
                <li
                  key={title}
                  className="grid gap-x-2.5 gap-y-1.5 py-4 first:pt-0 last:pb-0 min-[420px]:grid-cols-[minmax(4.5rem,max-content)_minmax(0,1fr)] sm:gap-x-4"
                >
                  <p className="flex flex-wrap gap-x-1.5 font-marker text-lg leading-tight font-bold text-ink-soft min-[420px]:block min-[420px]:pt-0.5 min-[420px]:text-base">
                    {dates.map(({ label, dateTime }, index) => (
                      <span key={label} className="block whitespace-nowrap">
                        {index > 0 && "– "}
                        {dateTime ? <time dateTime={dateTime}>{label}</time> : label}
                      </span>
                    ))}
                  </p>

                  <div className="grid min-w-0 grid-cols-[0.625rem_minmax(0,1fr)_auto] items-start gap-x-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-2.5 rounded-full border border-ink/35 bg-(--milestone-color)"
                    />
                    <h5 className="font-display text-base leading-relaxed text-ink sm:text-lg">
                      {title}
                    </h5>
                    <TechDoodle
                      name={doodle}
                      className="size-7 rotate-6 text-primary/80 sm:size-8"
                    />
                    <p className="col-span-2 col-start-2 mt-1 font-marker text-xl leading-tight text-ink-soft">
                      {organization}
                    </p>
                    {description && (
                      <p className="col-span-2 col-start-2 mt-2 text-sm leading-relaxed text-ink-soft">
                        {description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
