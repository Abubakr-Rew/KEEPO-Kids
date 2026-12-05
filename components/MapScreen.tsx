import { BatteryMedium, Bell, LocateFixed, Map as MapIcon, PersonWalking, Radar, Siren } from "lucide-react";
import { hero } from "@/content";
import { LogoMark } from "./Logo";
import { PhoneFrame } from "./PhoneFrame";

const minorStreets = [
  "M90 -4 L104 304",
  "M208 -4 L222 304",
  "M-4 210 L324 220",
  "M-4 44 L212 36",
];

const buildings: [number, number, number, number][] = [
  [10, 8, 34, 22], [52, 10, 30, 18], [116, 6, 40, 20], [164, 8, 32, 18],
  [12, 58, 30, 20], [52, 56, 30, 24], [14, 86, 26, 18], [50, 88, 32, 14],
  [12, 132, 30, 26], [52, 134, 28, 20], [14, 168, 26, 26], [50, 164, 32, 30],
  [232, 126, 34, 24], [274, 124, 36, 30], [234, 160, 28, 34], [272, 164, 38, 32],
  [112, 230, 40, 20], [164, 232, 32, 18], [234, 232, 30, 24], [274, 230, 34, 26],
];

/** Макет главного экрана родительского приложения: карта, геозона, статус ребёнка. */
export function MapScreen() {
  const m = hero.mock;
  return (
    <PhoneFrame label={m.ariaLabel} slot="app-map-screen">
      <div className="relative">
        {/* карта: улицы, кварталы, парк, река, геозона и трек ребёнка */}
        <svg viewBox="0 0 320 290" className="map block w-full" role="presentation" aria-hidden="true">
          <rect width="320" height="290" fill="var(--color-map-land)" />
          <path
            d="M226 16 C 262 8, 300 20, 324 40 L 324 98 C 292 106, 254 104, 236 92 C 222 76, 214 40, 226 16 Z"
            fill="var(--color-map-park)"
          />
          <path
            d="M-10 252 C 40 236, 72 262, 124 252 S 206 270, 250 300 L -10 300 Z"
            fill="var(--color-map-water)"
          />
          {/* двор школы */}
          <rect x="118" y="132" width="76" height="66" rx="6" fill="var(--color-map-block)" />
          <rect x="126" y="140" width="54" height="30" rx="3" fill="var(--color-map-school)" />
          <rect x="128" y="176" width="40" height="16" rx="3" fill="var(--color-map-park)" />
          <g fill="var(--color-map-building)">
            {buildings.map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="2.5" />
            ))}
          </g>
          {/* второстепенные улицы */}
          <g fill="none" strokeLinecap="round">
            {minorStreets.map((d) => (
              <path key={d} d={d} stroke="var(--color-map-road-edge)" strokeWidth="10" />
            ))}
            {minorStreets.map((d) => (
              <path key={`${d}-fill`} d={d} stroke="var(--color-map-road)" strokeWidth="7.5" />
            ))}
            {/* проспект */}
            <path d="M-4 118 L324 100" stroke="var(--color-map-avenue-edge)" strokeWidth="17" />
            <path d="M-4 118 L324 100" stroke="var(--color-map-avenue)" strokeWidth="14" />
          </g>
          {/* геозона «Школа» */}
          <circle
            cx="156"
            cy="166"
            r="58"
            fill="var(--color-sky-300)"
            fillOpacity="0.55"
            stroke="var(--color-navy-500)"
            strokeWidth="1.75"
            strokeDasharray="5 4"
          />
          {/* трек ребёнка: пройденный путь бледнее, последний отрезок ярче */}
          <path
            d="M44 268 L 60 246 L 97 228 L 99 196 L 101 168"
            fill="none"
            stroke="var(--color-navy)"
            strokeOpacity="0.4"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M101 168 L 128 164 L 150 165"
            fill="none"
            stroke="var(--color-navy)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="268" r="4.5" fill="var(--color-map-road)" stroke="var(--color-navy)" strokeWidth="2" />
          {/* ребёнок */}
          {/* расходящиеся круги-пульс */}
          <circle className="kk-pulse" cx="152" cy="165" r="15" fill="var(--color-gold)" />
          <circle className="kk-pulse kk-pulse--2" cx="152" cy="165" r="15" fill="var(--color-gold)" />
          <circle cx="152" cy="165" r="12.5" fill="var(--color-map-road)" />
          <circle cx="152" cy="165" r="9.5" fill="var(--color-gold)" stroke="var(--color-navy)" strokeWidth="2" />
          <circle cx="152" cy="165" r="3.25" fill="var(--color-navy)" />
          {/* подпись геозоны */}
          <g transform="translate(156 108)">
            <g className="kk-pin">
            <rect x="-30" y="-12" width="60" height="24" rx="12" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
            <text
              textAnchor="middle"
              dy="4.25"
              fontSize="12"
              fontWeight="600"
              fill="var(--color-ink)"
              fontFamily="var(--font-sans)"
            >
              {m.zoneName}
            </text>
            </g>
          </g>
        </svg>

        {/* плавающие элементы карты */}
        <span className="absolute top-10 left-3 flex items-center gap-1.5 rounded-full bg-surface py-1.5 pr-3 pl-1.5 text-[0.8125rem] font-semibold shadow-control">
          <LogoMark className="size-5" />
          KEEPO Kids
        </span>
        <span className="absolute right-3 bottom-9 grid size-9 place-items-center rounded-full bg-surface text-navy shadow-control">
          <LocateFixed className="size-[1.125rem]" strokeWidth={1.75} />
        </span>
      </div>

      {/* нижняя панель со статусом */}
      <div className="relative -mt-6 rounded-t-[1.5rem] bg-surface px-4 pt-3 pb-3 shadow-sheet">
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-line" />
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sky font-display text-base font-extrabold text-navy">
            {m.childName.charAt(0)}
          </span>
          <span className="min-w-0">
            <span className="block font-display text-[1.0625rem] leading-tight font-extrabold">{m.childName}</span>
            <span className="block text-[0.75rem] text-ink-soft">{m.updated}</span>
          </span>
        </div>

        <p style={{ "--i": 0 } as React.CSSProperties} className="kk-row mt-3 flex items-center gap-2 rounded-xl bg-sky px-3 py-2.5 text-[0.9375rem] font-semibold text-navy">
          <PersonWalking className="size-[1.125rem] shrink-0" strokeWidth={1.75} />
          {m.statusLine}
        </p>

        <dl className="mt-1 text-[0.8125rem]">
          <div style={{ "--i": 1 } as React.CSSProperties} className="kk-row flex items-center justify-between gap-3 border-b border-line py-2.5">
            <dt className="flex items-center gap-2 text-ink-soft">
              <Radar className="size-4" strokeWidth={1.75} />
              {m.zoneLabel}
            </dt>
            <dd className="font-semibold text-navy">{m.zoneStatus}</dd>
          </div>
          <div style={{ "--i": 2 } as React.CSSProperties} className="kk-row flex items-center justify-between gap-3 border-b border-line py-2.5">
            <dt className="flex items-center gap-2 text-ink-soft">
              <BatteryMedium className="size-4" strokeWidth={1.75} />
              {m.batteryLabel}
            </dt>
            <dd className="flex items-center gap-2 font-semibold">
              <span className="block h-1.5 w-12 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-navy" style={{ width: `${m.batteryValue}%` }} />
              </span>
              <span className="num">{m.batteryValue}%</span>
            </dd>
          </div>
          <div style={{ "--i": 3 } as React.CSSProperties} className="kk-row flex items-center justify-between gap-3 py-2.5">
            <dt className="flex items-center gap-2 text-ink-soft">
              <Siren className="size-4" strokeWidth={1.75} />
              {m.sosLabel}
            </dt>
            <dd className="font-semibold">{m.sosStatus}</dd>
          </div>
        </dl>
      </div>

      {/* таб-бар */}
      <div className="grid grid-cols-3 border-t border-line bg-surface px-2 pt-2 pb-4 text-[0.6875rem] font-semibold">
        {[MapIcon, Radar, Bell].map((Icon, i) => (
          <span
            key={m.tabs[i]}
            className={`flex flex-col items-center gap-1 ${i === 0 ? "text-navy" : "text-ink-soft"}`}
          >
            <Icon className="size-5" strokeWidth={1.75} />
            {m.tabs[i]}
          </span>
        ))}
      </div>
    </PhoneFrame>
  );
}
