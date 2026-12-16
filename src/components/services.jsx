import { RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useId, useRef, useState } from "react";
import { services } from "@/data/portfolio";
import { SectionTitle, Star, TechDoodle } from "./doodles";

const cardOutline = "rounded-[7%_4%_5%_6%_/_5%_6%_4%_5%]";
const faceStyle = `paper grain relative col-start-1 row-start-1 flex min-w-0 flex-col border-ink/65 p-4 shadow-[4px_6px_0_var(--border)] [backface-visibility:hidden] motion-reduce:aria-hidden:invisible xl:p-5 ${cardOutline}`;
const illustrationSheet = { src: "/services/illustration-panels.jpg", width: 1774, height: 887 };

export function Services() {
  return (
    <section
      id="services"
      aria-label="Things I can help with"
      className="mx-auto max-w-[108rem] scroll-mt-28 px-5 py-24 sm:px-8 xl:px-12"
    >
      <div className="relative mx-auto w-fit">
        <Star className="pointer-events-none absolute top-1 -left-12 hidden size-10 -rotate-12 text-primary/55 lg:block" />
        <Star className="pointer-events-none absolute top-7 -right-12 hidden size-9 rotate-12 text-primary/55 lg:block" />
        <SectionTitle>things i can help with ♡</SectionTitle>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.index} service={service} />
        ))}
      </div>
      <p className="mt-8 text-center font-marker text-2xl text-ink-soft">
        flip a card to see what’s inside
      </p>
    </section>
  );
}

function ServiceCard({ service }) {
  const [flipped, setFlipped] = useState(false);
  const pointerType = useRef(null);
  const detailsId = useId();

  function checkHover(event, showBack) {
    if (event.pointerType === "mouse") setFlipped(showBack);
  }

  function toggleFromPress(event) {
    // Native button clicks with detail 0 come from the keyboard or assistive technology.
    if (event.detail === 0 || pointerType.current !== "mouse") setFlipped((visible) => !visible);
  }

  return (
    <article
      className="relative grid min-w-0 [perspective:1200px]"
      style={{ "--service-tint": `var(--pastel-${service.tint})` }}
    >
      <button
        type="button"
        aria-label={`${service.title} details`}
        aria-expanded={flipped}
        aria-controls={detailsId}
        onPointerEnter={(event) => checkHover(event, true)}
        onPointerLeave={(event) => checkHover(event, false)}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
        }}
        onClick={toggleFromPress}
        className={`absolute inset-0 z-10 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${cardOutline}`}
      />

      <motion.div
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.48, ease: [0.28, 0.1, 0.24, 1] }}
        className="pointer-events-none grid min-w-0 [transform-style:preserve-3d] motion-reduce:transform-none!"
      >
        <div
          aria-hidden={flipped}
          className={`${faceStyle} bg-[color-mix(in_oklab,var(--pastel-cream)_75%,var(--card))]`}
        >
          <ServiceHeading service={service} />
          <ServiceIllustration image={service.image} crop={service.crop} />
          <div className="mt-auto px-1 pt-4">
            <p className="sketch relative flex min-h-10 items-center justify-center border-ink/20 bg-(--service-tint)/65 px-2 py-1.5 text-center font-marker text-xl leading-tight font-semibold text-ink shadow-[1px_2px_0_var(--border)] before:absolute before:-top-0.5 before:-left-2 before:h-2.5 before:w-5 before:-rotate-45 before:border before:border-ink/15 before:bg-butter/75 before:content-[''] after:absolute after:-top-0.5 after:-right-2 after:h-2.5 after:w-5 after:rotate-45 after:border after:border-ink/15 after:bg-butter/75 after:content-[''] lg:text-lg xl:text-xl 2xl:text-2xl">
              {service.subtitle}
            </p>
          </div>
        </div>

        <div
          id={detailsId}
          aria-hidden={!flipped}
          className={`${faceStyle} rotate-y-180 bg-(--service-tint) motion-reduce:transform-none`}
        >
          <ServiceHeading service={service} />
          <ul
            role="list"
            className="mt-5 rounded-[1rem_0.6rem_0.9rem_0.7rem] border border-ink/15 bg-cream/45 px-2.5 text-base leading-snug text-ink xl:mt-7 xl:px-3 xl:text-lg 2xl:text-xl"
          >
            {service.details.map((detail) => (
              <li
                key={detail}
                className="flex items-baseline gap-2 border-ink/20 py-2 not-last:border-b not-last:border-dashed"
              >
                <span
                  aria-hidden="true"
                  className="relative -top-0.5 size-1.5 shrink-0 rotate-12 rounded-[2px] bg-ink/55"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="mt-auto flex items-end justify-end gap-1 px-1 pt-3">
            <Star className="mb-3 size-6 -rotate-12 text-ink/45" />
            <div className="paper relative grid size-11 rotate-9 place-items-center border border-ink/40 bg-cream/80 before:absolute before:-top-1.5 before:left-1/2 before:h-2.5 before:w-6 before:-translate-x-1/2 before:-rotate-12 before:border before:border-ink/15 before:bg-butter/90 xl:size-12">
              <TechDoodle name={service.backDoodle} className="size-7 text-ink/80 xl:size-8" />
            </div>
            <Star className="mb-7 size-3 rotate-12 text-ink/50" />
          </div>
        </div>
      </motion.div>
    </article>
  );
}

function ServiceHeading({ service }) {
  return (
    <header>
      <div aria-hidden="true" className="flex h-9 items-center justify-between text-ink">
        <span className="font-display text-3xl leading-none text-ink/90 xl:text-4xl">
          {service.icon}
        </span>
        <RefreshCw className="size-6 -rotate-12 text-ink/80 xl:size-7" strokeWidth={1.55} />
      </div>
      <h3 className="mt-2.5 text-2xl leading-snug text-ink lg:text-xl xl:text-2xl 2xl:text-[1.9rem]">
        {service.title}
      </h3>
    </header>
  );
}

function ServiceIllustration({ image, crop }) {
  // Position the source panel within the frame so each reference illustration keeps its artwork.
  const position = crop && {
    width: `${(illustrationSheet.width / crop.width) * 100}%`,
    height: `${(illustrationSheet.height / crop.height) * 100}%`,
    left: `${(-crop.left / crop.width) * 100}%`,
    top: `${(-crop.top / crop.height) * 100}%`,
  };

  return (
    <div className="relative mt-4 aspect-[5/4] overflow-hidden rounded-[6%_4%_5%_6%_/_5%_6%_4%_6%] border border-ink/20 bg-(--service-tint)">
      <img
        src={image ?? illustrationSheet.src}
        alt=""
        loading="lazy"
        decoding="async"
        className={crop ? "absolute max-w-none" : "size-full object-cover"}
        style={position}
      />
    </div>
  );
}
