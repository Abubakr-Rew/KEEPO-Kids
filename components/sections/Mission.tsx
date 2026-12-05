import { mission } from "@/content";

export function Mission() {
  return (
    <section
      id={mission.id}
      aria-labelledby={`${mission.id}-title`}
      className="on-dark section relative overflow-hidden bg-ink text-paper"
    >
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-64 -bottom-[26rem] w-[36rem] lg:-right-24 lg:-bottom-56 lg:w-[44rem]"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="300" cy="300" r="290" fill="none" stroke="var(--color-night-line)" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="210" fill="none" stroke="var(--color-night-line)" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="300" cy="300" r="130" fill="none" stroke="var(--color-night-line)" strokeWidth="1.5" />
        <circle cx="300" cy="300" r="14" fill="var(--color-sun)" />
      </svg>

      <div className="container-page relative">
        <h2 id={`${mission.id}-title`} className="font-display text-base font-extrabold text-sun" data-reveal>
          {mission.title}
        </h2>
        <figure className="mt-6 max-w-4xl" data-reveal>
          <blockquote className="font-display text-[clamp(1.625rem,1.1rem+2.2vw,2.75rem)] leading-[1.22] font-semibold tracking-[-0.015em]">
            <p>«{mission.quote}»</p>
          </blockquote>
          <figcaption className="mt-8 font-semibold text-ink-on-dark">— {mission.author}</figcaption>
        </figure>
      </div>
    </section>
  );
}
