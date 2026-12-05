import { mission } from "@/content";

/** Миссия: тёмная полоса, где работает только типографика. */
export function Mission() {
  return (
    <section id={mission.id} aria-labelledby={`${mission.id}-title`} className="on-dark section bg-ink text-paper">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-8">
        <h2 id={`${mission.id}-title`} className="h2 text-paper lg:col-span-3" data-reveal>
          {mission.title}
        </h2>
        <figure className="lg:col-span-9" data-reveal>
          <blockquote className="font-display text-[clamp(1.625rem,1.1rem+2.2vw,2.75rem)] leading-[1.22] font-extrabold tracking-[-0.015em] text-balance">
            <p>
              <span className="text-sun">«</span>
              {mission.quote}
              <span className="text-sun">»</span>
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3 font-semibold text-ink-on-dark">
            <span className="h-0.5 w-8 rounded-full bg-sun" aria-hidden="true" />
            {mission.author}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
