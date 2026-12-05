import { day } from "@/content";
import { Accent } from "../Accent";
import { ChildBackpackArt, HomeArt } from "../Illustrations";
import { PinChild, WaveEdge } from "../brand/Motifs";
import { DayScene } from "../scenes/DayScene";

export function Day() {
  return (
    <section id={day.id} aria-labelledby={`${day.id}-title`} className="section relative pb-0">
      <div className="container-page">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16" data-reveal>
          <h2 id={`${day.id}-title`} className="h2">
            <Accent text={day.title} word={day.accent} />
          </h2>
          <p className="lead">{day.lead}</p>
        </div>

        <DayScene />
      </div>
      {/* переход в тёплую секцию: волна из значка */}
      <WaveEdge fill="var(--color-cream)" back="var(--color-sky)" className="mt-16 lg:mt-24" />
    </section>
  );
}

/** Иллюстрация к блоку про РАС: ребёнок вышел за пунктир безопасной зоны. */
function LeftZoneArt() {
  return (
    <div className="relative mx-auto aspect-[1.2/1] w-full max-w-[34rem]" aria-hidden="true">
      <div className="absolute top-[6%] left-0 aspect-square w-[68%] rounded-full border-[3px] border-dashed border-navy/45 bg-sky/70" />
      <p className="font-display absolute top-[14%] left-[34%] -translate-x-1/2 text-[clamp(0.875rem,0.8rem+0.3vw,1.0625rem)] font-semibold whitespace-nowrap text-navy/80">
        безопасная зона
      </p>
      <div className="absolute top-[30%] left-[12%] w-[44%]">
        <HomeArt className="h-auto w-full" />
      </div>
      <svg viewBox="0 0 240 200" className="absolute inset-0 h-full w-full" fill="none">
        <path d="M150 150c14 8 26 6 36-6" stroke="var(--color-navy)" strokeOpacity="0.5" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
      </svg>
      <div className="absolute top-[30%] left-[72%] w-[26%]">
        <ChildBackpackArt className="h-auto w-full" />
      </div>
      <div className="absolute top-[2%] left-[78%] w-[14%]">
        <PinChild className="h-auto w-full drop-shadow-sm" />
      </div>
    </div>
  );
}

/** Тёплая секция бренда: почему это особенно важно для детей с РАС. */
export function Autism() {
  const a = day.autism;
  return (
    <section id={a.id} aria-labelledby={`${a.id}-title`} className="cv-auto relative bg-cream pt-6 pb-0 lg:pt-10">
      <div className="container-page grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <LeftZoneArt />
        <div data-reveal>
          <h2 id={`${a.id}-title`} className="h2">
            <Accent text={a.title} word={a.accent} />
          </h2>
          <p className="mt-6 max-w-xl text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-relaxed text-ink-soft">{a.text}</p>
        </div>
      </div>
      {/* переход в тёмную секцию AI */}
      <WaveEdge fill="var(--color-navy)" back="var(--color-cream-deep)" flip className="mt-8 lg:mt-10" />
    </section>
  );
}
