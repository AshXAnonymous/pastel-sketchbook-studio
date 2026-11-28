import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { sections } from "@/data/portfolio";

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Nav() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const visibleSections = new Set();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) visibleSections.add(target.id);
          else visibleSections.delete(target.id);
        });

        const current = sections.findLast(({ id }) => visibleSections.has(id));
        if (current) setActive(current.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
        <nav className="paper grain flex w-full max-w-5xl items-center justify-between gap-2 bg-card/90 px-4 py-2 backdrop-blur-sm">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-w-0 truncate font-display text-lg text-ink transition-transform hover:-rotate-3"
          >
            ansh ✦ Chai☕• Code• Curiosity
          </button>

          <ul className="hidden shrink-0 items-center gap-1 whitespace-nowrap lg:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <motion.button
                  whileHover={{ rotate: -3, y: -3 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => go(s.id)}
                  data-active={active === s.id}
                  className="crayon-underline rounded-full px-3 py-1.5 font-marker text-lg text-ink transition-colors hover:bg-accent/60 data-[active=true]:bg-secondary/70"
                >
                  {s.label}
                </motion.button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="menu"
            aria-expanded={open}
            className="sketch shrink-0 whitespace-nowrap bg-secondary/60 px-3 py-1 font-marker text-lg text-ink lg:hidden"
          >
            {open ? "close ✕" : "menu ☰"}
          </button>
        </nav>
      </header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-3 top-20 z-50 lg:hidden"
        >
          <ul className="paper grain space-y-1 bg-card p-3">
            {sections.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  onClick={() => go(s.id)}
                  className="w-full rounded-2xl px-4 py-3 text-left font-marker text-xl text-ink hover:bg-accent/60"
                >
                  {s.label}
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </>
  );
}
