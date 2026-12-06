import { ArrowUpRight, Paperclip } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile, socials } from "@/data/portfolio";
import { Cloud, Heart, PokeDoodle, SectionTitle, Star, TechDoodle } from "./doodles";

const emptyForm = { name: "", email: "", message: "" };

export function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const submitting = useRef(false);
  const sending = status === "sending";

  useEffect(() => {
    if (status !== "sent") return;
    const timer = window.setTimeout(() => setStatus("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const validate = (fields) => {
    const e = {};
    if (!fields.name) e.name = "oops! this field needs a little something ✿";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email))
      e.email = "hmm, that email looks a bit shy ☁";
    if (fields.message.length < 10) e.message = "tell me a tiny bit more? (10+ characters) ♡";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (submitting.current) return;

    const fields = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    if (!validate(fields)) {
      setStatus("idle");
      return;
    }

    const submission = { ...Object.fromEntries(new FormData(ev.currentTarget)), ...fields };
    submitting.current = true;
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();

      if (!response.ok || String(result?.success) !== "true") {
        const needsActivation = /needs activation/i.test(result?.message ?? "");
        setStatus(needsActivation ? "inactive" : "error");
        return;
      }

      setForm(emptyForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  const field = (key, label, isArea = false) => (
    <label className="block">
      <span className="font-marker text-xl text-ink">{label}</span>
      {isArea ? (
        <textarea
          name={key}
          rows={4}
          required
          disabled={sending}
          aria-invalid={Boolean(errors[key])}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          className="sketch mt-2 w-full bg-card px-4 py-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
        />
      ) : (
        <input
          name={key}
          type={key === "email" ? "email" : "text"}
          autoComplete={key}
          required
          disabled={sending}
          aria-invalid={Boolean(errors[key])}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          className="sketch mt-2 w-full bg-card px-4 py-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
        />
      )}
      {errors[key] && (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 block font-marker text-base text-primary"
        >
          {errors[key]}
        </motion.span>
      )}
    </label>
  );

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionTitle kicker="don't be a stranger" doodles={{ left: "loop", right: "paperPlane" }}>
        let&apos;s be internet friends! ☺
      </SectionTitle>

      <div className="grid gap-8 md:grid-cols-2">
        <motion.form
          action={`https://formsubmit.co/${profile.email}`}
          method="post"
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="paper grain relative space-y-5 bg-card p-7"
        >
          <input type="hidden" name="_subject" value="New message from your portfolio" />
          <input name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
          {field("name", "your name ✎")}
          {field("email", "your email ✉")}
          {field("message", "your message ♡", true)}
          <motion.button
            type="submit"
            disabled={sending}
            whileHover={{ y: -3, rotate: -2, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="sketch bg-primary px-6 py-3 font-marker text-xl text-primary-foreground disabled:opacity-60"
          >
            {sending ? "sending…" : "send it! ✦"}
          </motion.button>

          {(status === "inactive" || status === "error") && (
            <p role="alert" className="font-marker text-lg text-ink">
              {status === "inactive"
                ? "the contact form is awaiting activation. "
                : "i couldn't send your message. please try again or "}
              <a href={`mailto:${profile.email}`} className="underline">
                email me directly
              </a>
              .
            </p>
          )}

          <AnimatePresence>
            {status === "sent" && (
              <motion.div
                role="status"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="sketch flex items-center gap-3 bg-mint/70 px-4 py-3 font-marker text-lg text-ink"
              >
                <motion.span
                  animate={{ x: [0, 40, 90], y: [0, -14, -30], opacity: [1, 1, 0] }}
                  transition={{ duration: 1.4 }}
                >
                  ✈
                </motion.span>
                sent! i&apos;ll write back soon ♡
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        <div className="space-y-4">
          <div className="paper grain rotate-1 bg-butter/70 p-6">
            <h3 className="text-2xl text-ink">or find me here ✦</h3>
            <ul className="mt-4 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href={s.href}
                    whileHover={{ x: 6, rotate: -1 }}
                    className="sketch flex items-center gap-3 bg-card px-4 py-3 text-ink"
                  >
                    <span className="font-display text-lg">{s.icon}</span>
                    <span className="font-marker text-lg">{s.label}</span>
                    <span className="ml-auto min-w-0 text-right text-sm break-words text-ink-soft">
                      {s.value}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="paper -rotate-1 bg-sky/60 p-6">
            <p className="font-marker text-xl text-ink">
              usually replying within a day, mostly powered by {profile.location}.
            </p>
            <div className="mt-3 flex gap-4">
              <PokeDoodle message="beep ☁">
                <Cloud className="h-9 w-12" />
              </PokeDoodle>
              <PokeDoodle message="shiny ✦">
                <Star className="h-8 w-8" />
              </PokeDoodle>
              <PokeDoodle message="thanks for visiting ♡">
                <Heart className="h-8 w-8" />
              </PokeDoodle>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      id="footer"
      className="grain isolate mt-10 overflow-hidden text-ink"
      style={{
        backgroundColor: "color-mix(in oklab, var(--pastel-mint) 43%, var(--background))",
        backgroundImage:
          "linear-gradient(to bottom, color-mix(in oklab, var(--ink) 8%, transparent) 1px, transparent 1px)",
        backgroundSize: "100% 2.65rem",
        backgroundPosition: "0 1.5rem",
      }}
    >
      <div className="mx-auto max-w-[112rem] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-20 px-2 pt-16 pb-14 sm:px-8 sm:pt-20 sm:pb-16 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:gap-12 lg:px-[5%] lg:pt-[clamp(5.5rem,8.1vw,8rem)] lg:pb-[clamp(4.5rem,6.8vw,7rem)]">
          <div className="relative min-w-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 70 64"
              className="pointer-events-none absolute -top-9 -left-2 size-11 -rotate-6 sm:-left-5 sm:size-14 lg:-top-12 lg:-left-9 lg:size-17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="m22 19 9 10 13-4-6 13 8 10-14-1-8 12-4-13-14-4 12-7Z"
                className="fill-butter"
              />
              <path d="m47 17 4-12m3 17 8-8m-4 17 10-2" />
            </svg>

            <h2 className="font-display text-[clamp(1.6rem,6.9vw,3.6rem)] leading-[1.3] lg:text-[clamp(2.35rem,4vw,4.35rem)] xl:text-[clamp(3.3rem,4.37vw,5.2rem)] 2xl:text-[clamp(3.75rem,4.58vw,5.2rem)]">
              <span className="block">Stay curious.</span>
              <span className="relative block w-fit">
                Keep making things.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-3.5 left-[19%] h-3 w-[64%] text-[color-mix(in_oklab,var(--pastel-lilac)_62%,var(--ink))] sm:h-4"
                >
                  <path
                    d="M2 11C40-1 94-1 138 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-8 max-w-[31ch] text-base leading-relaxed sm:text-xl lg:mt-10 lg:text-[clamp(1.1rem,1.65vw,1.65rem)]">
              Thanks for spending a little time in my corner of the internet.
            </p>
            <p className="mt-3 font-marker text-3xl leading-none sm:mt-4 lg:text-4xl">— Ansh</p>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
            <svg
              aria-hidden="true"
              viewBox="0 0 560 380"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -top-13 -left-3 h-[calc(100%+5.75rem)] w-[calc(100%+2.25rem)] text-ink/80 sm:-top-17 sm:h-[calc(100%+7.5rem)] sm:w-[calc(100%+3.25rem)]"
              fill="none"
            >
              <path
                d="M287 31c53 29 87-15 136-4 34 8 43 43 25 57-21 16-38-14-10-24 27-10 78 22 96 62 24 52 11 84-21 122-27 33-54 66-91 95-58 46-91-15-133 24"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeDasharray="6 8"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <TechDoodle
              name="paperPlane"
              className="absolute -top-13 left-[38%] size-12 -rotate-8 text-ink/85 sm:-top-17 sm:size-17"
            />

            <div className="paper grain relative rotate-2 rounded-[5%_3%_4%_2%_/_5%_4%_6%_4%] border-ink/80 bg-[color-mix(in_oklab,var(--pastel-pink)_73%,var(--card))] px-5 py-8 text-center shadow-[7px_9px_0_var(--border)] sm:px-8 sm:py-10 lg:px-6 lg:py-[clamp(2.5rem,4.2vw,4.2rem)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 left-6 size-12 -rotate-23 drop-shadow-[3px_3px_0_var(--border)] sm:-top-7 sm:left-8 sm:size-16"
              >
                <Paperclip className="absolute inset-0 size-full text-ink" strokeWidth={3.8} />
                <Paperclip className="absolute inset-0 size-full text-lilac" strokeWidth={2.15} />
              </span>

              <h2 className="font-display text-[clamp(1.55rem,6vw,3.15rem)] leading-[1.32] lg:text-[clamp(1.9rem,3.15vw,3.55rem)]">
                <span className="block">Tell me what</span>
                <span className="block">you’re building.</span>
              </h2>
              <div className="relative mt-6 inline-flex sm:mt-8">
                <a
                  href="#contact"
                  className="sketch inline-flex min-h-12 items-center justify-center gap-2 rounded-[6%_4%_6%_4%_/_13%_11%_14%_10%] border-ink/75 bg-lilac px-5 py-2 font-marker text-2xl leading-none font-bold text-ink shadow-[4px_5px_0_var(--border)] transition-[background-color,translate] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:hover:-translate-y-0.5 sm:gap-3 sm:px-8 sm:py-3 sm:text-3xl lg:min-h-[clamp(4rem,4.5vw,5.1rem)] lg:min-w-[clamp(14.5rem,17.5vw,20rem)] lg:px-10 lg:text-4xl"
                >
                  Say hello{" "}
                  <ArrowUpRight aria-hidden="true" className="size-5 sm:size-6 lg:size-7" />
                </a>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 38"
                  className="pointer-events-none absolute -right-6 top-0 h-8 w-5 sm:-right-8 sm:h-9 sm:w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="m4 9 10-6M8 18l12-1M6 28l10 5" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1200 7"
          preserveAspectRatio="none"
          className="block h-2 w-full text-ink/80"
          fill="none"
        >
          <path
            d="M1 4c55-2 100 1 151 0s103-1 151 0 101-1 149-1 106 2 151 1 99-1 149 0 103-1 150-1 103 2 150 1 96 0 147-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative px-1 pt-5 pb-18 text-center sm:px-14 sm:pt-6 sm:pb-12 lg:pb-9">
          <TechDoodle
            name="code"
            className="absolute top-5 left-3 hidden size-11 text-ink/45 sm:block lg:top-4 lg:left-6 lg:size-13"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-2 lg:gap-x-12 2xl:gap-x-16">
            <p className="font-display text-xl leading-snug sm:text-2xl lg:text-3xl 2xl:text-[2.55rem]">
              {profile.name}
            </p>
            <ul
              aria-label="Social links"
              className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 min-[360px]:gap-x-2 sm:gap-x-3.5"
            >
              {socials.map((social, index) => (
                <li
                  key={social.label}
                  className="flex items-center gap-x-1.5 min-[360px]:gap-x-2 sm:gap-x-3.5"
                >
                  {index > 0 && <span aria-hidden="true">·</span>}
                  <a
                    href={social.href}
                    className="crayon-underline font-marker text-base leading-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring min-[360px]:text-lg sm:text-2xl 2xl:text-[1.9rem]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm sm:mt-5 sm:text-base lg:text-lg 2xl:text-xl">
            © {new Date().getFullYear()} Ansh Verma.
          </p>
        </div>
      </div>
    </footer>
  );
}
