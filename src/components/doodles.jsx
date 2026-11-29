import { motion } from "motion/react";
import { useState } from "react";

const ink = "currentColor";

export function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.5c.7 4.4 2.4 6.6 7 7.4-4.5 1-6.3 3-7 7.6-.8-4.5-2.6-6.6-7-7.5 4.4-.9 6.2-3 7-7.5Z"
        stroke={ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Heart({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 20s-7-4.3-7-9a3.9 3.9 0 0 1 7-2.4A3.9 3.9 0 0 1 19 11c0 4.7-7 9-7 9Z"
        stroke={ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cloud({ className = "" }) {
  return (
    <svg viewBox="0 0 40 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M9 20c-4 0-6-2.4-6-5.2 0-2.7 2.2-4.8 5-4.7C9.4 6.4 12.4 4 16 4c4.3 0 7.6 3 8.2 7 3.6-.5 6.8 1.7 6.8 4.6 0 2.6-2.3 4.4-5.6 4.4H9Z"
        stroke={ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Flower({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="12"
          cy="6.5"
          rx="3.1"
          ry="4.6"
          stroke={ink}
          strokeWidth="1.5"
          transform={`rotate(${a} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="1.8" stroke={ink} strokeWidth="1.5" />
    </svg>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 60 30" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 8c14 14 32 18 54 14"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0 0"
      />
      <path
        d="M46 16c4 3 8 5 10 6-3 1-6 3-8 6"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Squiggle({ className = "" }) {
  return (
    <svg viewBox="0 0 120 12" className={className} fill="none" aria-hidden="true">
      <path
        d="M2 8c8-8 16 6 24-1s16 7 24 0 16 6 24-1 16 6 22 1"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const techDoodles = {
  gitHub: (
    <>
      <path d="M24 4.5C34.8 4 43.8 12.6 43.6 23.8c-.2 11.2-8.5 19.5-19.4 19.7C13 43.7 4.4 35.4 4.5 24c.1-10.9 8.7-19.2 19.5-19.5Z" />
      <path d="M29.2 36.5v-4.7c0-1.7-.6-2.8-1.4-3.5 4.9-.5 8-2.4 8-7 0-1.9-.7-3.4-1.8-4.5.3-.9.5-2.9-.5-4.7-2.1.1-3.4 1-4.8 1.9-2.9-.8-5.9-.8-8.8 0-1.8-1.2-3.4-1.8-4.9-1.9-.8 1.8-.7 3.5-.3 4.7-1.2 1.2-1.8 2.8-1.8 4.6 0 4.3 2.7 6.3 7.8 6.9-.8.7-1.3 1.7-1.3 3.1v5.1m0-3.5c-3.2.9-4.7-.2-5.6-1.8-.7-1.1-1.5-1.7-2.5-1.8" />
    </>
  ),
  loop: (
    <path
      d="M3 23c9 4 15-6 23-12 6-4 13-2 13 3 0 4-5 8-10 7-7-1-3-11 6-14 7-3 17-2 24 3"
      strokeDasharray="2 4"
    />
  ),
  database: (
    <>
      <path d="M12 13c.1-3.3 5.5-5.6 12-5.6 6.8 0 12.2 2.6 12 5.7-.2 3.3-5.6 5.7-12 5.7-6.5-.1-12.1-2.5-12-5.8Zm0 0-.2 21.6c0 3.2 5.7 5.9 12.1 5.9 6.5 0 12-2.5 12.1-5.7V13.1m-24.1 7.1c0 3 5.6 5.6 12.1 5.6s12-2.4 12-5.5m-24.1 7.1c0 3.2 5.6 5.7 12.1 5.7 6.6 0 12.1-2.5 12-5.7" />
      <path d="M41 8v6m-3-3h6" />
    </>
  ),
  vsCode: (
    <path d="m35 6.5 8 4-.4 26.8-8 4.1-13.2-11.7-8.1 6.3-4.6-2.5-.2-4.1 7.3-6.5-7.4-6.4.1-3.9 4.7-2.5 8 6.7L35 6.5Zm0 8.7L25.6 23l9.3 8.6.1-16.4Z" />
  ),
  code: <path d="M16 13.6 6 23.9l10.4 9.1m15.7-19.2 10 9.9-9.8 9.5M28 9l-7.2 29" />,
  terminal: (
    <>
      <path d="M10 10.5 37 10c3 0 4.7 1.7 4.7 4.3l-.4 20.5c0 2.5-1.5 4-4.4 4l-26.1.3c-2.5 0-4.2-1.4-4.2-4.2l.2-20.4c0-2.4 1.2-4 3.2-4Z" />
      <path d="m7 18.5 34.2-.4M14 24l5 4.5-5.2 4.2m9.3-.5 8.5.1" />
    </>
  ),
  branch: (
    <>
      <path d="M14 16.5v17m0-5.4c1.5-6.8 15.4-2.1 19-10.6" />
      <circle cx="14" cy="12" r="4.4" />
      <circle cx="14" cy="38" r="4.3" />
      <circle cx="34" cy="13" r="4.3" />
    </>
  ),
  chip: (
    <>
      <path d="m15 12 18 .3c2.2 0 3.3 1.2 3.3 3.4l-.3 17.2c0 2.3-1.3 3.5-3.4 3.5l-17.5-.3c-2.1 0-3.4-1.2-3.4-3.3l.3-17.7c0-2 1.2-3.1 3-3.1Z" />
      <path d="m19 19 10 .2-.2 10H19Zm0-7V7m9 5.1V7M19 36.3v4.8m9-4.6v4.7M12 19H7m4.8 9H7m29.3-9H41m-4.9 9H41" />
    </>
  ),
  pen: (
    <>
      <path d="m31 7 10 10-6.3 6.2L24.4 13 31 7Zm-5.3 7.6L13 19.3 7.7 39.5l20.2-5.8 5.3-12" />
      <path d="m8 39.2 12.6-12.4" />
      <circle cx="22.4" cy="25" r="2.5" />
    </>
  ),
  paperPlane: (
    <>
      <path d="m6 18 36-9-9.7 27.7-10.7-9.1-6 7 .9-11.5L6 18Zm10.5 5.1L42 9 21.6 27.6" />
      <path d="M12 33c-2.3 2.3-4 5-5 8" strokeDasharray="2 3" />
    </>
  ),
};

export function TechDoodle({ name, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={name === "loop" ? "0 0 64 32" : "0 0 48 48"}
      className={`pointer-events-none ${className}`}
      fill="none"
      stroke={ink}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {techDoodles[name]}
    </svg>
  );
}

export function HeroTechDoodles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <TechDoodle
        name="gitHub"
        className="absolute top-20 right-7 size-9 -rotate-12 text-ink/25 md:top-24 md:right-auto md:left-[43%] md:size-11"
      />
      <TechDoodle
        name="loop"
        className="absolute top-24 right-[25%] h-6 w-11 -rotate-12 text-ink-soft/30 md:right-[23%] md:h-8 md:w-16"
      />
      <TechDoodle
        name="database"
        className="absolute bottom-5 left-[46%] size-9 -rotate-12 text-primary/32 md:bottom-9 md:left-[30%] md:size-11"
      />
      <TechDoodle
        name="vsCode"
        className="absolute right-[12%] bottom-5 size-9 rotate-12 text-primary/35 md:right-[15%] md:size-12 lg:right-[11%]"
      />
      <TechDoodle
        name="code"
        className="absolute bottom-12 left-1/2 hidden size-10 rotate-6 text-ink-soft/25 md:block"
      />
    </div>
  );
}

export function SectionTechDoodles({ left, right }) {
  return (
    <>
      <TechDoodle
        name={left}
        className="absolute -top-18 left-[max(7.5rem,22%)] size-9 -rotate-12 text-ink/25 md:-top-22 md:size-11 lg:top-2 lg:left-[3%] xl:left-[7%]"
      />
      <TechDoodle
        name={right}
        className="absolute -top-16 right-[12%] size-9 rotate-12 text-primary/32 md:-top-20 md:size-11 lg:top-8 lg:right-[3%] xl:right-[7%]"
      />
    </>
  );
}

/** A doodle you can click for a tiny surprise. */
export function PokeDoodle({ children, className = "", message, float = true }) {
  const [pokes, setPokes] = useState(0);
  const [show, setShow] = useState(false);

  return (
    <span className={`pointer-events-auto relative inline-flex select-none ${className}`}>
      <motion.button
        type="button"
        aria-label="a little doodle"
        animate={float ? { y: [0, -8, 0], rotate: [0, 4, 0] } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.2, rotate: 12 }}
        whileTap={{ scale: 0.85, rotate: 360 }}
        onClick={() => {
          setPokes((p) => p + 1);
          if (message) {
            setShow(true);
            window.setTimeout(() => setShow(false), 1800);
          }
        }}
        className="cursor-pointer text-ink/50 transition-colors hover:text-primary"
      >
        {children}
      </motion.button>
      {show && message && (
        <motion.span
          initial={{ opacity: 0, y: 6, scale: 0.8 }}
          animate={{ opacity: 1, y: -4, scale: 1 }}
          className="paper absolute left-1/2 top-full z-30 w-max -translate-x-1/2 px-3 py-1 font-marker text-sm text-ink"
        >
          {pokes >= 3 ? "okay okay, you found me! ✦" : message}
        </motion.span>
      )}
    </span>
  );
}

export function SectionTitle({ children, kicker, doodles }) {
  return (
    <div className="relative mb-10 text-center">
      {doodles && <SectionTechDoodles {...doodles} />}
      {kicker && <span className="font-marker text-xl text-ink-soft">{kicker}</span>}
      <h2 className="crayon-underline mx-auto inline-block text-3xl text-ink sm:text-4xl md:text-5xl">
        {children}
      </h2>
      <Squiggle className="mx-auto mt-6 h-3 w-40 text-primary/60" />
    </div>
  );
}
