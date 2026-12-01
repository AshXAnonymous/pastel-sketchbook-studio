import { motion, useReducedMotion } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { bio, profile, skills } from "@/data/portfolio";
import { Arrow, Heart, SectionTitle, Star, TechDoodle } from "./doodles";

const noteColors = ["bg-pink/70", "bg-sky/70", "bg-mint/70", "bg-butter/70"];

const skillDescriptions = {
  "Frontend Development": {
    icon: "code",
    experience: "I build storefronts that make it easy to browse and shop.",
    topics: ["Storefronts", "Product browsing", "Checkout"],
    proficiency: "Production storefront work",
    project: "Vastramaya",
    example: "I built the product catalog, cart, and checkout.",
  },
  "Backend Development": {
    icon: "database",
    experience: "I work out how an app should run behind the scenes.",
    topics: ["APIs", "Databases", "App architecture"],
    proficiency: "End-to-end app builds",
    project: "Saathi",
    example: "I designed the API and built the backend.",
  },
  React: {
    icon: "branch",
    experience: "I use React to make sites easier to use on a phone.",
    topics: ["Components", "Responsive UI", "Accessibility"],
    proficiency: "My main frontend tool",
    project: "Rashtra Bharti Public Inter College",
    example: "I rebuilt the school site with a more responsive layout.",
  },
  JavaScript: {
    icon: "terminal",
    experience: "I use JavaScript to make pages respond to what people do.",
    topics: ["Events", "UI state", "Local storage"],
    proficiency: "Interactive frontend work",
    project: "This portfolio",
    example: "I made the mood picker switch palettes and remember your choice.",
  },
  "Node.js": {
    icon: "chip",
    experience: "I use Node.js and Express for server-side integrations.",
    topics: ["Express", "Webhooks", "Payments"],
    proficiency: "Production integrations",
    project: "Vastramaya",
    example: "I handled Razorpay payment webhooks.",
  },
  "UI/UX": {
    icon: "pen",
    experience: "I think through what someone needs at each step.",
    topics: ["Figma", "Wireframes", "User flows"],
    proficiency: "Freelance design work",
    project: "Vastramaya",
    example: "I worked out the shopping flow from browsing to checkout.",
  },
  "Creative Development": {
    icon: "loop",
    experience: "I like adding little surprises to a page.",
    topics: ["Motion", "Micro-interactions", "Cursor effects"],
    proficiency: "Interactive portfolio work",
    project: "This portfolio",
    example: "I made the cursor sparkle grow when you hover over links and buttons.",
  },
};

function SkillDescription({ name, color }) {
  const { icon, experience, topics, proficiency, project, example } = skillDescriptions[name];

  return (
    <div className="grid gap-3 sm:gap-4 md:@min-[21rem]/skill-card:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div>
        <div className="flex items-center gap-3">
          <span className={`sketch grid size-10 shrink-0 -rotate-3 place-items-center ${color}`}>
            <TechDoodle name={icon} className="size-7 text-ink" />
          </span>
          <h4 className="font-marker text-2xl leading-none font-bold text-ink">{name}</h4>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:mt-3">{experience}</p>
        <ul aria-label="Skill topics" className="mt-2 flex flex-wrap gap-1.5 sm:mt-3">
          {topics.map((topic) => (
            <li
              key={topic}
              className="sketch bg-card px-2 py-0.5 font-marker text-base leading-tight"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-3 border-t border-dashed border-ink/25 pt-3 md:@min-[21rem]/skill-card:border-t-0 md:@min-[21rem]/skill-card:border-l md:@min-[21rem]/skill-card:pt-0 md:@min-[21rem]/skill-card:pl-4">
        <div>
          <h5 className="font-marker text-xl leading-tight font-bold text-ink">proficiency</h5>
          <p className="mt-1 inline-block border-b-2 border-primary/45 pb-0.5 text-sm text-ink-soft">
            {proficiency}
          </p>
        </div>
        <div>
          <h5 className="font-marker text-xl leading-tight font-bold text-ink">
            where i’ve used it
          </h5>
          <p className="mt-1 flex items-baseline gap-1.5 font-marker text-lg leading-tight font-bold text-ink">
            <span aria-hidden="true" className="text-primary">
              ↳
            </span>
            {project}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{example}</p>
        </div>
      </div>
    </div>
  );
}

function getArrowPaths(bounds, card, heading, tags, activeIndex) {
  const tag = tags[activeIndex];
  const rowsAbove = tags.filter((other) => other.bottom <= tag.top);
  const startX = tag.left + tag.width / 2 - bounds.left;
  const startY = tag.top - bounds.top - 3;
  const endX =
    Math.min(
      card.right - 32,
      Math.max(card.left + card.width * 0.45, heading.right + 36, tag.left),
    ) - bounds.left;
  const endY = card.bottom - bounds.top + 7;
  const headingGapY = heading.bottom - bounds.top + 8;
  let shaft = `M ${startX} ${startY}`;

  // Wrapped tags reach the card around the rows above them, through the gap between rows.
  if (rowsAbove.length) {
    const laneX = Math.max(endX + 14, ...rowsAbove.map((row) => row.right - bounds.left + 8));
    const rowGapY = (tag.top + Math.max(...rowsAbove.map((row) => row.bottom))) / 2 - bounds.top;
    shaft += ` C ${startX} ${rowGapY}, ${laneX - 24} ${rowGapY}, ${laneX - 10} ${rowGapY}
      Q ${laneX} ${rowGapY}, ${laneX} ${rowGapY - 10}
      C ${laneX} ${rowGapY - 21}, ${laneX} ${headingGapY + 12}, ${laneX} ${headingGapY}
      C ${laneX} ${headingGapY - 20}, ${endX + 9} ${endY + 24}, ${endX} ${endY}`;
  } else {
    const turn = Math.max(-30, Math.min(30, (endX - startX) / 2));
    shaft += ` C ${startX} ${headingGapY}, ${endX - turn * 2} ${headingGapY}, ${endX - turn} ${headingGapY}
      C ${endX + turn / 2} ${headingGapY}, ${endX + 5} ${endY + 24}, ${endX} ${endY}`;
  }

  return {
    shaft,
    tip: `M ${endX - 4} ${endY + 10} Q ${endX - 2} ${endY + 4}, ${endX} ${endY}
      Q ${endX + 4} ${endY + 3}, ${endX + 8} ${endY + 8}`,
  };
}

function SkillArrow({ activeIndex, draw, cardRef, headingRef, tagsRef }) {
  const svgRef = useRef(null);
  const [paths, setPaths] = useState(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const card = cardRef.current;
    const heading = headingRef.current;
    const tags = [...tagsRef.current.querySelectorAll("button")];
    const measure = () => {
      setPaths(
        getArrowPaths(
          svg.getBoundingClientRect(),
          card.getBoundingClientRect(),
          heading.getBoundingClientRect(),
          tags.map((tag) => tag.getBoundingClientRect()),
          activeIndex,
        ),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    [svg, card, heading, tagsRef.current, ...tags].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeIndex, cardRef, headingRef, tagsRef]);

  const animateDraw = draw && !reduceMotion;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none invisible absolute inset-0 h-full w-full overflow-visible text-primary/75 md:visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths && (
        <g key={activeIndex}>
          <motion.path
            d={paths.shaft}
            initial={animateDraw ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.48, ease: "easeInOut" }}
          />
          <motion.path
            d={paths.tip}
            initial={animateDraw ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.14, delay: 0.44 }}
          />
        </g>
      )}
    </svg>
  );
}

export function About() {
  const [selection, setSelection] = useState(null);
  const activeIndex = selection ?? 0;
  const detailsId = useId();
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const tagsRef = useRef(null);
  const selectSkill = (index) => {
    setSelection((previous) => ((previous ?? 0) === index ? previous : index));
  };

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionTitle kicker="get to know me" doodles={{ left: "code", right: "database" }}>
        a little bit about me ✿
      </SectionTitle>

      <div className="relative">
        <div className="grid gap-6 md:grid-cols-5 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="paper grain relative -rotate-1 bg-card p-7 md:col-span-3"
          >
            <h3 className="text-2xl text-ink">the story so far ✎</h3>
            {bio.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <span className="absolute -right-4 -top-5 text-primary/60">
              <Star className="h-10 w-10 animate-floaty" />
            </span>
          </motion.div>

          <div
            ref={cardRef}
            className="paper grain @container/skill-card overflow-hidden bg-secondary/35 md:col-span-2"
          >
            <div className="flex items-center gap-3 border-b border-dashed border-ink/25 bg-secondary/65 px-4 py-2.5 sm:px-5 sm:py-3">
              <span aria-hidden="true" className="sketch size-3 -rotate-6 bg-primary/50" />
              <h3 className="text-xl text-ink">my tech stack</h3>
              <Star className="ml-auto size-6 text-primary/70" />
            </div>
            <div id={detailsId} className="grid p-4 sm:p-5">
              {/* Reserve enough room for every entry at the current card width. */}
              {skills.map(({ name }, index) => (
                <div key={name} aria-hidden="true" className="invisible col-start-1 row-start-1">
                  <SkillDescription name={name} color={noteColors[index % 4]} />
                </div>
              ))}
              <div aria-live="polite" aria-atomic="true" className="col-start-1 row-start-1">
                <SkillDescription
                  name={skills[activeIndex].name}
                  color={noteColors[activeIndex % 4]}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 text-center md:mt-14">
          <div ref={headingRef} className="mb-4 inline-flex items-center gap-2 md:mb-5">
            <Arrow className="hidden h-7 w-14 -scale-x-100 text-ink/40 sm:block" />
            <h3 className="text-2xl text-ink">things i&apos;m good at</h3>
            <Heart className="h-6 w-6 text-primary/70" />
          </div>
          <ul ref={tagsRef} className="flex flex-wrap justify-center gap-2.5 sm:gap-3 md:px-5">
            {skills.map(({ name }, index) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={index === activeIndex}
                  aria-controls={detailsId}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") selectSkill(index);
                  }}
                  onFocus={() => selectSkill(index)}
                  onClick={() => selectSkill(index)}
                  className={`sketch min-h-11 cursor-pointer ${noteColors[index % 4]} px-3 py-1.5 font-marker text-lg text-ink outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:shadow-[2px_3px_0_var(--primary)] sm:px-4`}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-marker text-lg text-ink-soft">
            currently somewhere in {profile.location}
          </p>
        </div>
        <SkillArrow
          activeIndex={activeIndex}
          draw={selection !== null}
          cardRef={cardRef}
          headingRef={headingRef}
          tagsRef={tagsRef}
        />
      </div>
    </section>
  );
}
