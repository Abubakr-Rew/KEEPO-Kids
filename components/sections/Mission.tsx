import { mission } from "@/content";

/** Миссия: единственная тёплая (кремовая) полоса на странице, работает только типографика. */
export function Mission() {
  return (
    <section id={mission.id} aria-labelledby={`${mission.id}-title`} className="section bg-cream text-ink">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-8">
        <h2 id={`${mission.id}-title`} className="h2 lg:col-span-3" data-reveal>
          {mission.title}
        </h2>
        <figure className="lg:col-span-9" data-reveal>
          <blockquote className="font-display text-[clamp(1.625rem,1.1rem+2.2vw,2.75rem)] leading-[1.22] font-extrabold tracking-[-0.015em] text-balance">
            <p>
              <span className="text-gold-ink">«</span>
              {mission.quote}
              <span className="text-gold-ink">»</span>
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3 font-semibold text-ink-soft">
            <span className="h-0.5 w-8 rounded-full bg-gold" aria-hidden="true" />
            {mission.author}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
