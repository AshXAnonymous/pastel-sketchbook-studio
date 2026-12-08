import { motion, useMotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { experience } from "@/data/portfolio";
import { TechDoodle } from "./doodles";
import "./roadmap.css";

const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const tapeColors = ["peach", "lilac", "mint", "sky"];
const rows = experience.flatMap((milestone, index) => {
  const year = milestone.date.slice(0, 4);
  const stop = { key: `${milestone.date}-${milestone.title}`, milestone, index };
  return experience[index - 1]?.date.startsWith(year) ? [stop] : [{ key: year, year }, stop];
});

function useRoadmapScroll() {
  const trackRef = useRef(null);
  const lineProgress = useMotionValue(0);
  const [revealedThrough, setRevealedThrough] = useState(-1);
  const [transitionsReady, setTransitionsReady] = useState(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const markers = [...track.querySelectorAll("[data-roadmap-marker]")];
    let frame = 0;
    let furthestMarker = -1;

    function update() {
      frame = 0;
      const { top, bottom, height } = track.getBoundingClientRect();
      // Use one viewport position for the line tip and every reveal threshold.
      const readingLine = window.innerHeight * 0.74;
      const progress = height ? Math.min(1, Math.max(0, (readingLine - top) / height)) : 0;
      let next = furthestMarker;

      while (
        next + 1 < markers.length &&
        markers[next + 1].getBoundingClientRect().top <= readingLine
      ) {
        next += 1;
      }
      if (height && readingLine >= bottom) next = markers.length;

      lineProgress.set(progress);
      if (next > furthestMarker) {
        furthestMarker = next;
        setRevealedThrough(next);
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    const firstPaint = window.requestAnimationFrame(() => setTransitionsReady(true));
    const observer = new ResizeObserver(schedule);
    observer.observe(track);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(firstPaint);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [lineProgress]);

  return { trackRef, lineProgress, revealedThrough, transitionsReady };
}

export function Roadmap() {
  const { trackRef, lineProgress, revealedThrough, transitionsReady } = useRoadmapScroll();

  return (
    <section
      id="milestones"
      aria-labelledby="milestones-title"
      className="roadmap relative mt-24 scroll-mt-28"
      data-transitions={transitionsReady}
    >
      <h3
        id="milestones-title"
        className="mb-10 text-center text-3xl text-ink sm:text-4xl md:mb-12"
      >
        the road here ✎
      </h3>

      <div className="mx-auto max-w-5xl">
        <div ref={trackRef} className="relative">
          <div className="roadmap-spine" aria-hidden="true">
            <motion.div className="roadmap-ink" style={{ scaleY: lineProgress }} />
          </div>
          <ol role="list">
            {rows.map((row, position) => {
              const revealed = revealedThrough >= position;
              return row.year ? (
                <li key={row.key} className="roadmap-row roadmap-year" data-year={row.year}>
                  <span className="roadmap-pin" data-roadmap-marker aria-hidden="true" />
                  <h4 className="roadmap-tab roadmap-reveal font-marker" data-revealed={revealed}>
                    <span>{row.year}</span>
                  </h4>
                </li>
              ) : (
                <RoadmapStop key={row.key} row={row} revealed={revealed} />
              );
            })}
          </ol>
        </div>

        <div
          className="roadmap-ending roadmap-reveal flex items-center justify-center gap-3 text-ink"
          data-revealed={revealedThrough >= rows.length}
        >
          <p className="roadmap-signoff font-marker text-2xl font-bold sm:text-3xl lg:text-4xl">
            and the journey continues…
          </p>
          <TechDoodle
            name="paperPlane"
            className="size-11 shrink-0 -rotate-8 text-primary sm:size-14"
          />
        </div>
      </div>
    </section>
  );
}

function RoadmapStop({ row, revealed }) {
  const { milestone, index } = row;
  const { date, title, description, link, doodle } = milestone;

  return (
    <li
      className="roadmap-row roadmap-stop"
      data-side={index % 2 === 0 ? "left" : "right"}
      style={{ "--roadmap-tape": `var(--pastel-${tapeColors[index % tapeColors.length]})` }}
    >
      <span className="roadmap-pin" data-roadmap-marker aria-hidden="true">
        <span className="roadmap-connector roadmap-reveal" data-revealed={revealed} />
        <span className="roadmap-dot roadmap-reveal" data-revealed={revealed} />
      </span>

      <div className="roadmap-entry roadmap-reveal" data-revealed={revealed}>
        <article className="roadmap-card paper grain text-ink">
          <time className="roadmap-month font-marker" dateTime={date}>
            {months[Number(date.slice(5)) - 1]}
          </time>
          <h5 className="mt-2 font-display text-lg leading-snug sm:text-xl">{title}</h5>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">
            {description}
            {link && (
              <>
                <a
                  href={link.href}
                  className="roadmap-link rounded-sm font-bold text-ink underline decoration-primary/65 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
                >
                  {link.label}
                </a>
                .
              </>
            )}
          </p>
        </article>
      </div>

      {doodle && (
        <div
          className="roadmap-margin roadmap-reveal"
          data-art={doodle}
          data-revealed={revealed}
          aria-hidden="true"
        >
          <RoadmapDoodle name={doodle} />
        </div>
      )}
    </li>
  );
}

function RoadmapDoodle({ name }) {
  if (name === "note") {
    return (
      <p className="roadmap-note font-marker text-2xl font-bold text-ink-soft sm:text-3xl">
        still curious
      </p>
    );
  }

  const sketches = {
    laptop: (
      <>
        <ellipse cx="92" cy="108" rx="64" ry="10" className="fill-lilac/80" stroke="none" />
        <path d="M47 68 55 22q1-6 7-7l72-3q8 0 7 7l-6 51Z" className="fill-cream" />
        <path d="m56 61 6-36 71-4-5 42Z" className="fill-ink" />
        <text x="75" y="39" className="fill-cream font-marker" fontSize="16" stroke="none">
          <tspan x="76">Hello</tspan>
          <tspan x="73" dy="15">
            World_
          </tspan>
        </text>
        <path d="m47 68 88 2-12 29-93 1q-6-1-3-7Z" className="fill-butter" />
        <path d="m51 76 72 1-7 13-73 1ZM49 82h70m-58-6-8 14m20-14-8 14m20-13-7 13m19-13-6 13m18-13-5 13m-42 6h25m-59 4 91-1 13-29" />
        <path
          d="M44 67C25 66 15 56 16 48c11 1 20 8 28 19Zm0-4C30 55 26 38 30 30c8 4 12 17 14 33Z"
          className="fill-mint"
        />
        <path d="m148 12 4-7m3 12 8-4m-5 12 10-1" />
      </>
    ),
    trophy: (
      <>
        <ellipse cx="86" cy="108" rx="43" ry="7" className="fill-lilac/75" stroke="none" />
        <path d="M60 30c-23-11-22 19 4 25m45-24c24-9 19 19-6 24" className="fill-pink" />
        <path d="M60 23q23-3 51 1l-5 26q-5 19-21 20-16-1-21-20Z" className="fill-butter" />
        <path d="M82 70q2 17-8 19h23q-10-5-9-19m-17 18 30 1 5 10-40-1Z" className="fill-peach" />
        <path d="m85 33 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" className="fill-cream" />
        <path d="m120 19 5-8m1 12 9-5m-7 12 10-1M77 94h18" />
      </>
    ),
    tree: (
      <>
        <path d="M82 26 49 58m39-31 31 31M44 64 26 93m25-29 15 28m50-28-14 28m21-29 20 29" />
        <circle cx="85" cy="20" r="12" className="fill-lilac" />
        <circle cx="47" cy="61" r="10" className="fill-mint" />
        <circle cx="121" cy="61" r="10" className="fill-sky" />
        <circle cx="24" cy="97" r="8" className="fill-peach" />
        <circle cx="68" cy="97" r="8" className="fill-butter" />
        <circle cx="100" cy="97" r="8" className="fill-pink" />
        <circle cx="145" cy="97" r="8" className="fill-mint" />
        <path d="M102 13 108 7m-3 13 10-3M28 54l-7-6m6 12-8-1" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 174 116"
      className="w-40 -rotate-4 text-ink/85 lg:w-48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {sketches[name]}
    </svg>
  );
}
