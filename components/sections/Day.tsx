import { day } from "@/content";
import { AvatarArt } from "../app/kit";
import { DayScene } from "../scenes/DayScene";

/** Иллюстрация к блоку про РАС: ребёнок вышел за пунктир безопасной зоны. */
function LeftZoneArt() {
  return (
    <svg viewBox="0 0 220 160" className="h-auto w-full max-w-[15rem]" aria-hidden="true" focusable="false">
      <circle cx="86" cy="82" r="58" fill="var(--color-navy-raised)" stroke="var(--color-on-navy-soft)" strokeWidth="2" strokeDasharray="6 6" />
      <text x="86" y="86" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--color-on-navy-soft)">
        безопасная зона
      </text>
      <path d="M118 112c22 10 42 6 60-12" fill="none" stroke="var(--color-on-navy-soft)" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round" />
      <circle cx="184" cy="88" r="25" fill="var(--color-red)" opacity="0.35" />
      <circle cx="184" cy="88" r="18" fill="var(--color-white)" stroke="var(--color-red)" strokeWidth="3.5" />
      <AvatarArt x={184} y={88} size={29} />
    </svg>
  );
}

export function Day() {
  return (
    <section id={day.id} aria-labelledby={`${day.id}-title`} className="section">
      <div className="container-page">
        <div className="max-w-3xl" data-reveal>
          <h2 id={`${day.id}-title`} className="h2">
            {day.title}
          </h2>
          <p className="lead mt-5">{day.lead}</p>
        </div>

        <DayScene />

        <div
          className="on-navy mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-[var(--radius-block)] bg-navy p-7 text-on-navy sm:p-10 lg:mt-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14 lg:p-12"
          data-reveal
        >
          <LeftZoneArt />
          <div className="max-w-2xl">
            <h3 className="text-[length:var(--text-title)] font-semibold">{day.autism.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-on-navy-soft">{day.autism.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
