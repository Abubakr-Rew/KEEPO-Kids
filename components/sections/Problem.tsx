import { problem } from "@/content";
import { SectionHead, delay } from "../ui";

export function Problem() {
  return (
    <section id={problem.id} aria-labelledby={`${problem.id}-title`} className="section border-t border-line">
      <div className="container-page">
        <SectionHead id={problem.id} title={problem.title} lead={problem.lead} />

        <div
          className="mt-12 grid gap-6 rounded-[var(--radius-xl)] bg-mist p-7 sm:p-10 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-14"
          data-reveal
        >
          <h3 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.15] font-extrabold">
            {problem.autism.title}
          </h3>
          <p className="text-[clamp(1.0625rem,1rem+0.4vw,1.3125rem)] leading-relaxed">{problem.autism.text}</p>
        </div>

        <h3 className="mt-16 max-w-2xl text-[1.5rem] leading-snug font-extrabold lg:mt-24" data-reveal>
          {problem.trackersTitle}
        </h3>
        <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {problem.trackers.map((t, i) => (
            <li key={t.title} className="border-t-2 border-ink pt-5" data-reveal style={delay(i)}>
              <p className="font-display text-lg font-extrabold">{t.title}</p>
              <p className="mt-2 text-ink-soft">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
