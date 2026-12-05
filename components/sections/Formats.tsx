import type { CSSProperties, ComponentType } from "react";
import { formats } from "@/content";
import { Accent } from "../Accent";
import { BraceletArt, ClipArt, PendantArt } from "../Illustrations";
import { PairScene } from "../scenes/PairScene";

const ART: Record<(typeof formats.items)[number]["kind"], ComponentType<{ className?: string }>> = {
  clip: ClipArt,
  bracelet: BraceletArt,
  pendant: PendantArt,
};

export function Formats() {
  return (
    <section id={formats.id} aria-labelledby={`${formats.id}-title`} className="section">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16" data-reveal>
          <div className="max-w-2xl">
            <h2 id={`${formats.id}-title`} className="h2">
              <Accent text={formats.title} word={formats.accent} />
            </h2>
            <p className="lead mt-5">{formats.lead}</p>
          </div>
          {/* большой момент: число форматов из фактов */}
          <p className="flex items-end gap-4">
            <span className="giant text-blue-600">{formats.big.value}</span>
            <span className="max-w-[10rem] pb-2 text-lg leading-snug font-semibold">{formats.big.label}</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
          <div className="min-w-0">
            {/* одна тёплая панель: клипса крупнее, браслет и кулон рядом */}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-[var(--radius-block)] bg-cream p-6 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)] sm:p-8">
              {formats.items.map((f, i) => {
                const Art = ART[f.kind];
                const lead = i === 0;
                return (
                  <li
                    key={f.kind}
                    data-reveal
                    style={{ "--i": i } as CSSProperties}
                    className={`flex flex-col justify-end ${lead ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <Art className={`h-auto ${lead ? "w-[min(100%,15rem)]" : "w-[min(100%,10rem)]"} self-center sm:self-start`} />
                    <h3 className={`mt-4 font-bold tracking-[-0.02em] ${lead ? "text-2xl" : "text-xl"}`}>{f.title}</h3>
                    <p className="text-ink-soft">{f.text}</p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 max-w-xl" data-reveal>
              <h3 className="text-[length:var(--text-title)] font-bold tracking-[-0.02em]">{formats.pairTitle}</h3>
              <p className="mt-2 text-[1.0625rem] text-ink-soft">{formats.pairText}</p>
            </div>
          </div>

          <PairScene />
        </div>
      </div>
    </section>
  );
}
