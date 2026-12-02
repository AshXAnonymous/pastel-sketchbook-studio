import { Atom, Box, Coffee, Container, Figma, Layers, Leaf, Sprout, Waves } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { bio, profile } from "@/data/portfolio";
import { Arrow, Cloud, Heart, SectionTitle, Star, TechDoodle } from "./doodles";

const defaultSkill = "Frontend Development";
const learningSkill = "Creative Development";

const skillGroups = [
  {
    title: "Languages",
    skill: "Languages",
    color: "butter",
    tools: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend",
    skill: "Frontend Development",
    color: "pink",
    tools: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Backend",
    skill: "Backend Development",
    color: "mint",
    tools: ["Node.js", "Express", "Spring Boot"],
  },
  {
    title: "Database",
    skill: "Database",
    color: "sky",
    tools: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "DevOps & Tools",
    skill: "DevOps & Tools",
    color: "lilac",
    tools: ["Docker", "Git", "GitHub", "VS Code"],
  },
  {
    title: "Extras",
    skill: "UI/UX",
    color: "peach",
    tools: ["Figma", "Linux", "Cloud", "More"],
  },
];

// The proficiency values are sample percentages and can be set from 0 to 100.
const skillDescriptions = {
  Languages: {
    doodle: "terminal",
    experience: "I use JavaScript to make the pages I build interactive.",
    topics: ["JavaScript", "Events", "App logic"],
    proficiency: 78,
    focus: "Interactive frontend work",
    project: "This portfolio",
    example: "I made the compliment button pick a message and clear it after a few seconds.",
  },
  Java: {
    Icon: Coffee,
    experience: "Java’s types and classes help give larger programs some structure.",
    topics: ["Classes", "Interfaces", "Collections"],
    proficiency: 62,
    focus: "Object-oriented programming",
    example: "A library app can model books, readers, and loans as separate classes.",
  },
  Python: {
    mark: "Py",
    experience: "Python is handy for automating repetitive work and tidying data.",
    topics: ["Scripts", "Data", "Automation"],
    proficiency: 69,
    focus: "Scripting and data cleanup",
    example: "A small script can clean up a CSV before it goes into an app.",
  },
  JavaScript: {
    mark: "JS",
    experience: "I use JavaScript to make pages respond to what people do.",
    topics: ["Events", "UI state", "Local storage"],
    proficiency: 91,
    focus: "Interactive frontend work",
    project: "This portfolio",
    example: "I made the mood picker switch palettes and remember your choice.",
  },
  "Frontend Development": {
    doodle: "code",
    experience: "I build storefronts that make it easy to browse and shop.",
    topics: ["Storefronts", "Product browsing", "Checkout"],
    proficiency: 90,
    focus: "Production storefront work",
    project: "Vastramaya",
    example: "I built the product catalog, cart, and checkout.",
  },
  React: {
    Icon: Atom,
    experience: "I use React to make sites easier to use on a phone.",
    topics: ["Components", "Responsive UI", "Accessibility"],
    proficiency: 92,
    focus: "My main frontend tool",
    project: "Rashtra Bharti Public Inter College",
    example: "I rebuilt the school site with a more responsive layout.",
  },
  "Next.js": {
    mark: "N",
    experience: "I use Next.js to build React apps with multiple pages.",
    topics: ["React", "Routing", "Web apps"],
    proficiency: 79,
    focus: "Full-stack project work",
    project: "Saathi",
    example: "I used Next.js in the web stack for Saathi.",
  },
  Tailwind: {
    Icon: Waves,
    experience: "I use Tailwind utilities to style components across screen sizes.",
    topics: ["Utilities", "Breakpoints", "Theme tokens"],
    proficiency: 85,
    focus: "Responsive interfaces",
    project: "This portfolio",
    example: "I used Tailwind to make these paper cards wrap as the screen narrows.",
  },
  "Backend Development": {
    doodle: "database",
    experience: "I work out how an app should run behind the scenes.",
    topics: ["APIs", "Databases", "App architecture"],
    proficiency: 77,
    focus: "End-to-end app builds",
    project: "Saathi",
    example: "I designed the API and built the backend.",
  },
  "Node.js": {
    Icon: Box,
    experience: "I use Node.js and Express for server-side integrations.",
    topics: ["Express", "Webhooks", "Payments"],
    proficiency: 83,
    focus: "Production integrations",
    project: "Vastramaya",
    example: "I handled Razorpay payment webhooks.",
  },
  Express: {
    mark: "ex",
    experience: "I use Express to organize the routes and logic in a Node.js API.",
    topics: ["Routing", "Middleware", "APIs"],
    proficiency: 80,
    focus: "Full-stack backends",
    project: "Vastramaya",
    example: "I used Express in the backend for the store’s catalog and checkout.",
  },
  "Spring Boot": {
    Icon: Sprout,
    experience: "Spring Boot gives Java apps a starting point for building HTTP services.",
    topics: ["Java", "REST APIs", "Services"],
    proficiency: 54,
    focus: "Java backend services",
    example: "A shop API can look up products and validate new orders.",
  },
  Database: {
    doodle: "database",
    experience: "I use SQL to keep the moving parts of an app organized.",
    topics: ["PostgreSQL", "Supabase", "Data modeling"],
    proficiency: 76,
    focus: "Full-stack project work",
    project: "Vastramaya",
    example: "I used PostgreSQL and Supabase for the store’s backend.",
  },
  PostgreSQL: {
    mark: "Pg",
    experience: "I use PostgreSQL when the data has clear relationships.",
    topics: ["SQL", "Tables", "Relationships"],
    proficiency: 78,
    focus: "Relational databases",
    project: "Vastramaya",
    example: "I used PostgreSQL with Supabase for the store’s backend.",
  },
  MongoDB: {
    Icon: Leaf,
    experience: "I use MongoDB for projects that store data as documents.",
    topics: ["Documents", "Collections", "Queries"],
    proficiency: 74,
    focus: "Full-stack project work",
    project: "Management systems",
    example: "I used MongoDB in the stack for school and restaurant management systems.",
  },
  Redis: {
    Icon: Layers,
    experience: "Redis keeps short-lived data close at hand for quick lookups.",
    topics: ["Caching", "Keys", "Expiry"],
    proficiency: 49,
    focus: "In-memory data",
    example: "A store can cache a popular product list for a short time.",
  },
  "DevOps & Tools": {
    doodle: "terminal",
    experience: "I take projects from my local setup to a live deployment.",
    topics: ["Git", "Docker", "Deployment"],
    proficiency: 72,
    focus: "Production deployments",
    project: "Vastramaya",
    example: "I shipped the storefront, checkout, and admin tools as a live platform.",
  },
  Docker: {
    Icon: Container,
    experience: "Docker packages an app and its dependencies into a repeatable setup.",
    topics: ["Containers", "Images", "Local setup"],
    proficiency: 64,
    focus: "Consistent app environments",
    example: "A container can run the same database setup on each developer’s machine.",
  },
  Git: {
    doodle: "branch",
    experience: "I use Git to track edits and keep work organized in branches.",
    topics: ["Branches", "Commits", "Diffs"],
    proficiency: 89,
    focus: "Project version control",
    project: "This portfolio",
    example: "I used Git to track changes to the layout and components.",
  },
  GitHub: {
    doodle: "gitHub",
    experience: "I use GitHub to keep my code and its history in one place.",
    topics: ["Repositories", "Branches", "Reviews"],
    proficiency: 84,
    focus: "Project source hosting",
    project: "This portfolio",
    example: "I keep the portfolio’s source code and commit history on GitHub.",
  },
  "VS Code": {
    doodle: "vsCode",
    experience: "VS Code puts the editor, file search, and project terminal together.",
    topics: ["Editor", "Terminal", "Debugging"],
    proficiency: 93,
    focus: "Day-to-day development",
    example: "A JSX edit and a build check can happen in the same workspace.",
  },
  "UI/UX": {
    doodle: "pen",
    experience: "I think through what someone needs at each step.",
    topics: ["Figma", "Wireframes", "User flows"],
    proficiency: 81,
    focus: "Freelance design work",
    project: "Vastramaya",
    example: "I worked out the shopping flow from browsing to checkout.",
  },
  Figma: {
    Icon: Figma,
    experience: "I use Figma to sketch screens and think through how they connect.",
    topics: ["Wireframes", "Layouts", "Prototypes"],
    proficiency: 75,
    focus: "Design and wireframing",
    example: "A clickable prototype can try out a checkout flow before it’s built.",
  },
  Linux: {
    mark: "🐧",
    experience: "The Linux terminal is handy for managing files and running dev tools.",
    topics: ["Shell", "Files", "Permissions"],
    proficiency: 66,
    focus: "Command-line workflows",
    example: "Shell commands can check permissions and run a project’s build.",
  },
  Cloud: {
    Icon: Cloud,
    experience: "I use hosted environments to put full-stack apps online.",
    topics: ["Hosting", "Deployment", "Configuration"],
    proficiency: 65,
    focus: "Live deployments",
    project: "Vastramaya",
    example: "I deployed the full-stack store as a live site.",
  },
  More: {
    Icon: Star,
    experience: "I like trying little tools and techniques when an idea calls for them.",
    topics: ["Motion", "Doodles", "Prototypes"],
    proficiency: 70,
    focus: "Creative experiments",
    project: "This portfolio",
    example: "I used Motion to draw the arrow between the skill notes and this card.",
  },
  "Creative Development": {
    doodle: "loop",
    experience: "I like adding little surprises to a page.",
    topics: ["Motion", "Micro-interactions", "Cursor effects"],
    proficiency: 87,
    focus: "Interactive portfolio work",
    project: "This portfolio",
    example: "I made the cursor sparkle grow when you hover over links and buttons.",
  },
};

function SkillDescription({ name }) {
  const skill = skillDescriptions[name];
  const { experience, topics, focus, proficiency, project, example } = skill;

  return (
    <div className="grid gap-3 sm:gap-4 md:@min-[21rem]/skill-card:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div>
        <div className="flex items-center gap-3">
          <span className="sketch grid size-10 shrink-0 -rotate-3 place-items-center bg-(--stack-color) font-marker text-xl font-bold text-ink">
            <SkillMark skill={skill} />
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
          <div className="mt-1.5 flex items-center gap-2">
            <div
              role="meter"
              aria-label={`${name} proficiency`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={proficiency}
              aria-valuetext={`${proficiency}%`}
              className="sketch h-4 min-w-0 flex-1 overflow-hidden bg-card p-0.5"
            >
              <div
                className="h-full rounded-full bg-primary/75 transition-[width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: `${proficiency}%` }}
              />
            </div>
            <span
              aria-hidden="true"
              className="w-9 shrink-0 text-right font-marker text-lg leading-none font-bold text-ink tabular-nums"
            >
              {proficiency}%
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-soft">{focus}</p>
        </div>
        <div>
          <h5 className="font-marker text-xl leading-tight font-bold text-ink">
            {project ? "where i’ve used it" : "where it fits"}
          </h5>
          {project && (
            <p className="mt-1 flex items-baseline gap-1.5 font-marker text-lg leading-tight font-bold text-ink">
              <span aria-hidden="true" className="text-primary">
                ↳
              </span>
              {project}
            </p>
          )}
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{example}</p>
        </div>
      </div>
    </div>
  );
}

function SkillMark({ skill }) {
  const { Icon, doodle, mark } = skill;
  if (Icon) return <Icon aria-hidden="true" className="size-6" strokeWidth={1.65} />;
  if (doodle) return <TechDoodle name={doodle} className="size-7" />;
  return <span aria-hidden="true">{mark}</span>;
}

function SkillGroupCard({ group, active, className, buttonProps }) {
  return (
    <li
      data-skill-group
      data-active={active}
      style={{ "--stack-color": `var(--pastel-${group.color})` }}
      className={`paper grain min-w-0 bg-(--stack-color)/25 p-4 shadow-[5px_6px_0_var(--stack-color)] data-[active=true]:border-primary data-[active=true]:bg-(--stack-color)/55 xl:p-5 ${className}`}
    >
      <h4 className="font-display text-lg text-ink lg:text-xl">
        <button
          {...buttonProps(group.skill)}
          className="flex min-h-9 w-full cursor-pointer items-baseline justify-between gap-2 text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
        >
          {group.title}
          <span aria-hidden="true" className="font-marker text-xl text-primary">
            ↗
          </span>
        </button>
      </h4>
      <ul className="mt-2 flex flex-wrap items-start gap-x-2.5 gap-y-3 md:gap-x-1.5 xl:gap-x-2.5">
        {group.tools.map((name) => (
          <li key={name} className="min-w-0">
            <button
              {...buttonProps(name)}
              className="group flex min-w-11 cursor-pointer flex-col items-center gap-1.5 text-center outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="sketch grid size-11 place-items-center bg-(--stack-color) font-marker text-2xl leading-none font-bold text-ink group-hover:border-primary group-aria-pressed:border-primary group-aria-pressed:bg-card group-aria-pressed:shadow-[2px_3px_0_var(--primary)] xl:size-12">
                <SkillMark skill={skillDescriptions[name]} />
              </span>
              <span className="font-marker text-base leading-tight font-bold text-ink-soft group-hover:text-ink group-aria-pressed:text-ink">
                {name}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </li>
  );
}

function getArrowPaths(bounds, card, heading, groups, activeIndex) {
  const group = groups[activeIndex];
  const rowsAbove = groups.filter((other) => other.bottom <= group.top);
  const startX = group.left + group.width / 2 - bounds.left;
  const startY = group.top - bounds.top - 5;
  const endX =
    Math.min(
      card.right - 32,
      Math.max(card.left + card.width * 0.45, heading.right + 36, group.left),
    ) - bounds.left;
  const endY = card.bottom - bounds.top + 7;
  const headingGapY = heading.bottom - bounds.top + 8;
  let shaft = `M ${startX} ${startY}`;

  // Lower notes reach the detail card around the rows above them.
  if (rowsAbove.length) {
    const laneX = Math.max(endX + 14, ...rowsAbove.map((row) => row.right - bounds.left + 10));
    const rowGapY = (group.top + Math.max(...rowsAbove.map((row) => row.bottom))) / 2 - bounds.top;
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

function SkillArrow({ activeSkill, draw, cardRef, headingRef, groupsRef }) {
  const svgRef = useRef(null);
  const [paths, setPaths] = useState(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const card = cardRef.current;
    const heading = headingRef.current;
    const grid = groupsRef.current;
    const groups = [...grid.querySelectorAll("[data-skill-group]")];
    const activeIndex = groups.findIndex((group) => group.dataset.active === "true");
    const measure = () => {
      setPaths(
        getArrowPaths(
          svg.getBoundingClientRect(),
          card.getBoundingClientRect(),
          heading.getBoundingClientRect(),
          groups.map((group) => group.getBoundingClientRect()),
          activeIndex,
        ),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    [svg, card, heading, grid, ...groups].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeSkill, cardRef, headingRef, groupsRef]);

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
        <g key={activeSkill}>
          <motion.path
            d={paths.shaft}
            initial={draw ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.48, ease: "easeInOut" }}
          />
          <motion.path
            d={paths.tip}
            initial={draw ? { pathLength: 0 } : false}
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
  const activeSkill = selection ?? defaultSkill;
  const activeGroup = skillGroups.find(
    (group) => group.skill === activeSkill || group.tools.includes(activeSkill),
  );
  const reduceMotion = useReducedMotion();
  const detailsId = useId();
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const groupsRef = useRef(null);

  const selectSkill = (name) => {
    setSelection((previous) => ((previous ?? defaultSkill) === name ? previous : name));
  };

  const buttonProps = (name) => ({
    type: "button",
    "aria-pressed": name === activeSkill,
    "aria-controls": detailsId,
    onPointerEnter: (event) => {
      if (event.pointerType !== "touch") selectSkill(name);
    },
    onFocus: () => selectSkill(name),
    onClick: () => {
      selectSkill(name);
      const card = cardRef.current;
      const { top, bottom } = card.getBoundingClientRect();
      if (top < 96 || bottom > window.innerHeight) {
        card.scrollIntoView({ block: "start", behavior: reduceMotion ? "instant" : "smooth" });
      }
    },
  });

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionTitle kicker="get to know me" doodles={{ left: "code", right: "database" }}>
        a little bit about me ✿
      </SectionTitle>

      <div className="relative">
        <div className="grid gap-6 md:grid-cols-5 md:gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="paper grain relative bg-card p-7 max-md:-rotate-1 md:col-span-3"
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
            style={{ "--stack-color": `var(--pastel-${activeGroup?.color ?? "butter"})` }}
            className="paper grain @container/skill-card scroll-mt-24 overflow-hidden bg-secondary/35 md:col-span-2"
          >
            <div className="flex items-center gap-3 border-b border-dashed border-ink/25 bg-secondary/65 px-4 py-2.5 sm:px-5 sm:py-3">
              <span aria-hidden="true" className="sketch size-3 -rotate-6 bg-primary/50" />
              <h3 className="text-xl text-ink">my tech stack</h3>
              <Star className="ml-auto size-6 text-primary/70" />
            </div>
            <div id={detailsId} className="grid p-4 sm:p-5">
              {/* Reserve enough room for every entry at the current card width. */}
              {Object.keys(skillDescriptions).map((name) => (
                <div key={name} aria-hidden="true" className="invisible col-start-1 row-start-1">
                  <SkillDescription name={name} />
                </div>
              ))}
              <div aria-live="polite" aria-atomic="true" className="col-start-1 row-start-1">
                <SkillDescription name={activeSkill} />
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
          <ul
            ref={groupsRef}
            className="grid gap-5 text-left min-[30rem]:grid-cols-2 md:grid-cols-3 md:px-4 lg:grid-cols-12 lg:gap-6"
          >
            {skillGroups.map((group, index) => (
              <SkillGroupCard
                key={group.title}
                group={group}
                active={activeGroup === group}
                className={index < 4 ? "lg:col-span-3" : "lg:col-span-4"}
                buttonProps={buttonProps}
              />
            ))}
            <li
              data-skill-group
              data-active={activeSkill === learningSkill}
              className="sketch grain flex border-dashed bg-accent/45 data-[active=true]:border-primary data-[active=true]:bg-accent min-[30rem]:col-span-2 md:col-span-3 lg:col-span-4"
            >
              <button
                {...buttonProps(learningSkill)}
                className="relative flex w-full cursor-pointer items-center gap-4 p-5 pr-10 text-left text-ink outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring sm:p-6 sm:pr-12"
              >
                <span className="paper grid size-12 shrink-0 -rotate-6 place-items-center bg-card text-primary">
                  <TechDoodle name="loop" className="h-6 w-8" />
                </span>
                <span className="font-display text-base leading-relaxed sm:text-lg">
                  always exploring,
                  <br className="hidden sm:block" /> always learning.
                  <span className="mt-1 block font-marker text-lg leading-tight text-ink-soft">
                    creative development <span aria-hidden="true">↗</span>
                  </span>
                </span>
                <Star className="pointer-events-none absolute top-5 right-5 size-6 text-primary/60" />
              </button>
            </li>
          </ul>
          <p className="mt-8 font-marker text-lg text-ink-soft">
            currently somewhere in {profile.location}
          </p>
        </div>
        <SkillArrow
          activeSkill={activeSkill}
          draw={selection !== null && !reduceMotion}
          cardRef={cardRef}
          headingRef={headingRef}
          groupsRef={groupsRef}
        />
      </div>
    </section>
  );
}
