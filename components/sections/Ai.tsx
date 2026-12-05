import { BatteryMedium, MapPin, Siren, Sparkles } from "lucide-react";
import { ai } from "@/content";
import { Accent } from "../Accent";
import { AiScene } from "../scenes/AiScene";

export function Ai() {
  return (
    <section id={ai.id} aria-labelledby={`${ai.id}-title`} className="on-navy section bg-navy pt-16 text-on-navy lg:pt-28">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16" data-reveal>
          <div className="max-w-2xl">
            <h2 id={`${ai.id}-title`} className="h2">
              <Accent text={ai.title} word={ai.accent} />
            </h2>
            <p className="lead mt-5">{ai.lead}</p>
          </div>
          {/* большой момент: число состояний из фактов */}
          <p className="flex items-end gap-4">
            <span className="giant text-signal">{ai.big.value}</span>
            <span className="max-w-[11rem] pb-2 text-lg leading-snug font-semibold text-on-navy">{ai.big.label}</span>
          </p>
        </div>

        <AiScene />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16">
          {ai.compare.map((c, i) => {
            const keepo = i === 1;
            return (
              <div
                key={c.who}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
                className={`flex items-start gap-4 rounded-[var(--radius-card)] p-5 ${
                  keepo ? "bg-white text-navy" : "border border-navy-line"
                }`}
              >
                <span className={`icon-tile ${keepo ? "" : "bg-navy-raised text-on-navy-soft"}`}>
                  {keepo ? <Sparkles className="size-5" strokeWidth={1.8} aria-hidden="true" /> : <MapPin className="size-5" strokeWidth={1.8} aria-hidden="true" />}
                </span>
                <span>
                  <span className="block font-semibold">{c.who}</span>
                  <span className={`block ${keepo ? "text-muted" : "text-on-navy-soft"}`}>{c.what}</span>
                </span>
              </div>
            );
          })}
        </div>

        <ul className="mt-6 grid gap-3 text-on-navy-soft md:grid-cols-2">
          <li className="flex items-center gap-3">
            <BatteryMedium className="size-5 shrink-0 text-signal" strokeWidth={1.8} aria-hidden="true" />
            {ai.battery}
          </li>
          <li className="flex items-center gap-3">
            <Siren className="size-5 shrink-0 text-signal" strokeWidth={1.8} aria-hidden="true" />
            {ai.sos}
          </li>
        </ul>
      </div>
    </section>
  );
}
