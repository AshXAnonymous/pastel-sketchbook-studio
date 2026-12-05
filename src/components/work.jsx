import { ArrowUpRight, FileText, Github, Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import { experience, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionTechDoodles, SectionTitle } from "./doodles";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const actionIcons = { github: Github, resume: FileText };
const actionStyle =
  "sketch inline-flex min-h-11 items-center justify-center gap-1.5 px-2 py-1.5 text-center font-marker text-lg leading-none font-bold text-ink";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionTitle
        kicker="my little universe of work"
        doodles={{ left: "gitHub", right: "terminal" }}
      >
        things i&apos;ve made ✦
      </SectionTitle>

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <Timeline />
    </section>
  );
}

function ProjectCard({ project, index }) {
  const { id, title, category, color, description, image, tags, liveUrl, secondary } = project;

  return (
    <article
      aria-labelledby={`project-${id}-title`}
      style={{ "--project-accent": `var(--pastel-${color})` }}
      className="paper grain group row-span-5 grid min-w-0 grid-rows-subgrid gap-y-3.5 overflow-hidden transition-transform motion-safe:hover:-translate-y-1"
    >
      <header className="grid grid-cols-[3.5rem_minmax(0,1fr)] border-b-2 border-ink/25 bg-(--project-accent)/45">
        <div
          aria-hidden="true"
          className="grid min-h-18 place-items-center border-r-2 border-ink/25 bg-(--project-accent)"
        >
          <span className="font-marker text-3xl leading-none font-bold text-ink tabular-nums motion-safe:group-hover:animate-[project-number-flip_0.55s_ease-in-out]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-col justify-center gap-1 px-3 py-2.5 sm:px-4">
          <h3 id={`project-${id}-title`} className="text-xl leading-snug text-ink">
            {title}
          </h3>
          <p className="font-marker text-lg leading-none text-ink-soft">{category}</p>
        </div>
      </header>

      <p className="mx-4 text-sm leading-relaxed text-ink-soft">{description}</p>

      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Enlarge ${title} preview`}
            className="relative z-10 mx-4 grid aspect-[2.12] min-w-0 cursor-zoom-in place-items-center overflow-hidden rounded-xl border-2 border-ink/40 bg-(--project-accent)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ProjectImage image={image} thumbnail />
            <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full border border-ink/25 bg-card/90 text-ink">
              <Maximize2 aria-hidden="true" className="size-3.5" />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="paper z-[85] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl gap-3 overflow-y-auto bg-card p-5 sm:rounded-2xl sm:p-6">
          <DialogTitle className="pr-8 font-display text-xl leading-snug font-normal text-ink sm:text-2xl">
            {title}
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-ink-soft">
            {description}
          </DialogDescription>
          <div className="overflow-hidden rounded-xl border-2 border-ink/35">
            <ProjectImage image={image} />
          </div>
        </DialogContent>
      </Dialog>

      <ul aria-label="Project tags" className="mx-4 flex flex-wrap content-start gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-ink/20 bg-(--project-accent)/35 px-2.5 py-1 text-xs font-semibold text-ink"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mx-4 mb-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-2">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${title} live (opens in a new tab)`}
          className={cn(
            actionStyle,
            "bg-(--project-accent) transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
        >
          Visit live <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
        <SecondaryAction action={secondary} />
      </div>
    </article>
  );
}

function ProjectImage({ image, thumbnail }) {
  const { src, alt, width, height, crop, enhance } = image;
  const preview = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn(
        "block",
        crop ? "absolute h-auto max-w-none" : "h-auto w-full",
        thumbnail && !crop && "absolute inset-0 h-full object-cover object-[center_48%]",
        enhance && "brightness-[1.06] contrast-[1.04] saturate-[1.05]",
      )}
      style={
        crop && {
          width: `${(width / crop.width) * 100}%`,
          left: `${(-crop.left / crop.width) * 100}%`,
          top: `${(-crop.top / crop.height) * 100}%`,
        }
      }
    />
  );

  return crop ? (
    <span
      className="relative block w-full overflow-hidden"
      style={{ aspectRatio: `${crop.width} / ${crop.height}` }}
    >
      {preview}
    </span>
  ) : (
    preview
  );
}

function SecondaryAction({ action }) {
  const Icon = actionIcons[action.icon];
  const label = (
    <>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {action.label}
    </>
  );

  return action.href ? (
    <a
      href={action.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        actionStyle,
        "bg-card transition-colors hover:bg-secondary/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      )}
    >
      {label}
    </a>
  ) : (
    <span className={cn(actionStyle, "border-ink/30 bg-card text-ink-soft")}>{label}</span>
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
      <h3 id="milestones-title" className="mb-12 text-center text-3xl text-ink">
        the road here ✎
      </h3>
      <div className="relative mx-auto max-w-3xl">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-4 top-0 h-full w-6 -translate-x-1/2 text-primary/50 sm:left-1/2"
        >
          <motion.path
            d="M10 0 C 7 15, 13 30, 10 45 S 7 75, 10 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        </svg>

        <ol className="space-y-8">
          {experience.map((e, i) => (
            <li key={e.role} className="relative">
              <span
                aria-hidden="true"
                className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink/50 bg-butter sm:left-1/2"
              />
              <motion.div
                initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: 0.1 * i }}
                className={`pl-14 sm:w-1/2 ${
                  i % 2 ? "sm:ml-auto sm:pl-12" : "sm:pl-0 sm:pr-12 sm:text-right"
                }`}
              >
                <div className="paper bg-card p-5">
                  <p className="font-marker text-lg text-primary">{e.date}</p>
                  <h4 className="mt-1 text-xl text-ink">{e.role}</h4>
                  <p className="font-marker text-lg text-ink-soft">{e.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.description}</p>
                </div>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
