import { PersonWalking, Radar, Siren } from "lucide-react";
import { hero } from "@/content";
import { LogoMark } from "./Logo";
import { PhoneFrame } from "./PhoneFrame";

/** Макет главного экрана родительского приложения: карта, геозона, статус ребёнка. */
export function MapScreen() {
  const m = hero.mock;
  return (
    <PhoneFrame label={m.ariaLabel}>
      {/* шапка приложения */}
      <div className="flex items-center justify-between px-5 pt-11 pb-3">
        <div className="flex items-center gap-2">
          <LogoMark className="size-6" />
          <span className="font-display text-[0.9375rem] font-extrabold">{m.appTitle}</span>
        </div>
        <span className="grid size-8 place-items-center rounded-full bg-sun-wash font-display text-sm font-extrabold text-sun-ink">
          {m.childName.charAt(0)}
        </span>
      </div>

      {/* карта */}
      <svg viewBox="0 0 300 260" className="block w-full" role="presentation">
        <rect width="300" height="260" fill="#ebe8de" />
        {/* кварталы */}
        <g fill="#e1ddd0">
          <rect x="8" y="8" width="86" height="64" rx="6" />
          <rect x="112" y="8" width="70" height="64" rx="6" />
          <rect x="200" y="8" width="92" height="64" rx="6" />
          <rect x="8" y="92" width="86" height="76" rx="6" />
          <rect x="200" y="92" width="92" height="76" rx="6" />
          <rect x="8" y="188" width="86" height="64" rx="6" />
          <rect x="112" y="188" width="70" height="64" rx="6" />
        </g>
        {/* парк и вода */}
        <rect x="200" y="188" width="92" height="64" rx="6" fill="#d7e5cf" />
        <path d="M0 236 C 60 226, 120 250, 190 238 L 190 260 L 0 260 Z" fill="#cde1e4" />
        {/* улицы */}
        <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round">
          <line x1="103" y1="0" x2="103" y2="260" />
          <line x1="191" y1="0" x2="191" y2="260" />
          <line x1="0" y1="82" x2="300" y2="82" />
          <line x1="0" y1="178" x2="300" y2="178" />
        </g>
        {/* геозона */}
        <circle cx="147" cy="128" r="62" fill="#0b6a68" fillOpacity="0.1" stroke="#0b6a68" strokeWidth="2" strokeDasharray="6 5" />
        {/* школа внутри зоны */}
        <rect x="122" y="104" width="50" height="40" rx="6" fill="#d3cdbd" />
        {/* маршрут */}
        <path
          d="M30 250 C 60 220, 80 190, 103 178 S 140 160, 150 140"
          fill="none"
          stroke="#0b6a68"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0.5 7"
        />
        {/* ребёнок */}
        <circle className="ping" cx="150" cy="138" r="14" fill="#0b6a68" />
        <circle cx="150" cy="138" r="12" fill="#ffffff" />
        <circle cx="150" cy="138" r="9" fill="#0b6a68" />
        <circle cx="150" cy="138" r="3.5" fill="#f4b740" />
        {/* подпись зоны */}
        <g transform="translate(147 58)">
          <rect x="-30" y="-12" width="60" height="24" rx="12" fill="#ffffff" stroke="#cfc7b8" />
          <text
            textAnchor="middle"
            dy="4.5"
            fontSize="12"
            fontWeight="700"
            fill="#10292f"
            fontFamily="var(--font-sans)"
          >
            {m.zoneName}
          </text>
        </g>
      </svg>

      {/* карточка статуса */}
      <div className="relative -mt-5 rounded-t-[1.5rem] bg-surface px-5 pt-4 pb-6 shadow-[0_-8px_24px_-16px_rgb(16_41_47/0.35)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
        <p className="font-display text-lg leading-tight font-extrabold">{m.childName}</p>
        <p className="text-[0.8125rem] text-ink-soft">{m.updated}</p>

        <dl className="mt-4 grid grid-cols-2 gap-2 text-[0.8125rem]">
          <div className="rounded-xl bg-teal-wash p-3">
            <dt className="text-ink-soft">{m.statusLabel}</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-bold text-teal">
              <PersonWalking className="size-4" strokeWidth={1.75} aria-hidden="true" /> {m.status}
            </dd>
          </div>
          <div className="rounded-xl bg-teal-wash p-3">
            <dt className="text-ink-soft">{m.zoneLabel}</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-bold text-teal">
              <Radar className="size-4" strokeWidth={1.75} aria-hidden="true" /> {m.zoneStatus}
            </dd>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
            <dt className="text-ink-soft">{m.batteryLabel}</dt>
            <dd className="flex h-3 w-16 items-center rounded-[3px] border-[1.5px] border-ink p-[1.5px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-teal" />
            </dd>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-xl border border-line px-3 py-2.5">
            <dt className="flex items-center gap-1.5 text-ink-soft">
              <Siren className="size-4" strokeWidth={1.75} aria-hidden="true" /> {m.sosLabel}
            </dt>
            <dd className="font-semibold">{m.sosStatus}</dd>
          </div>
        </dl>
      </div>
    </PhoneFrame>
  );
}
