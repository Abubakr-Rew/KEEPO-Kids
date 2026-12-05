import { useId, type ReactNode } from "react";
import { Bell, ChevronLeft, House, Map as MapIcon, School, User } from "lucide-react";
import { sample } from "@/content";

/*
 * Детали экранов приложения по UI kit: корпус телефона, статус-бар, таб-бар,
 * сегменты, переключатель, аватар ребёнка, трекер и иллюстративная карта.
 * Стили — app/screens.css, цвета — токены.
 */

/** Корпус телефона. Весь экран — одна картинка для скринридера (label). */
export function Phone({
  label,
  children,
  className = "",
  hidden = false,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <div
      className={`phone ${className}`}
      {...(hidden ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
    >
      <div className="phone__screen" aria-hidden="true">
        <span className="phone__island" />
        {children}
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="scr-status">
      <span>9:41</span>
      <span className="scr-status__icons">
        <svg viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <path d="M9 2.2c2.6 0 5 1 6.8 2.7l1.2-1.3A11.3 11.3 0 0 0 9 .4 11.3 11.3 0 0 0 1 3.6l1.2 1.3A9.6 9.6 0 0 1 9 2.2Zm0 3.4c1.7 0 3.2.6 4.4 1.7l1.2-1.3A8.2 8.2 0 0 0 9 3.8c-2.2 0-4.2.8-5.6 2.2l1.2 1.3C5.8 6.2 7.3 5.6 9 5.6Zm0 3.3c.8 0 1.5.3 2 .8L9 12 7 9.7c.5-.5 1.2-.8 2-.8Z" />
        </svg>
        <svg viewBox="0 0 27 12" aria-hidden="true">
          <rect x="0.5" y="0.5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="20" height="8" rx="1.6" fill="currentColor" />
          <rect x="25" y="4" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

const TABS = [
  { key: "home", label: "Главная", Icon: House },
  { key: "map", label: "Карта", Icon: MapIcon },
  { key: "alerts", label: "Уведомления", Icon: Bell },
  { key: "profile", label: "Профиль", Icon: User },
] as const;

export type TabKey = (typeof TABS)[number]["key"];

export function TabBar({ active }: { active: TabKey }) {
  return (
    <>
      <div className="scr-tabs">
        {TABS.map(({ key, label, Icon }) => (
          <span key={key} className={`scr-tab ${key === active ? "is-on" : ""}`}>
            <span className="scr-tab__icon">
              <Icon strokeWidth={1.8} />
            </span>
            {label}
          </span>
        ))}
      </div>
      <span className="scr-homebar" />
    </>
  );
}

/** Заголовок экрана: «назад» + название, справа необязательная кнопка. */
export function Head({ title, back = true, end, small = false }: { title: string; back?: boolean; end?: ReactNode; small?: boolean }) {
  return (
    <div className="scr-head">
      {back && (
        <span className="scr-iconbtn">
          <ChevronLeft strokeWidth={2} />
        </span>
      )}
      <span className={`scr-title ${small ? "scr-title--sm" : ""}`}>{title}</span>
      {end && <span className="scr-head__end">{end}</span>}
    </div>
  );
}

/** Сегменты kit: бегунок едет к выбранному пункту. */
export function Seg({ items, index, className = "" }: { items: string[]; index: number; className?: string }) {
  return (
    <div className={`scr-seg ${className}`} style={{ "--n": items.length, "--i": index } as React.CSSProperties}>
      <span className="scr-seg__thumb" />
      {items.map((it, i) => (
        <span key={it} className={`scr-seg__item ${i === index ? "is-on" : ""}`}>
          {it}
        </span>
      ))}
    </div>
  );
}

export function Toggle({ on }: { on: boolean }) {
  return <span className={`scr-toggle ${on ? "is-on" : ""}`} />;
}

/* ── Иллюстрации ── */

/** Аватар Айданы в круге 100×100 (рисуется внутри svg). */
export function AvatarArt({ x, y, size }: { x: number; y: number; size: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})`}>
      <defs>
        <clipPath id={`av${id}`}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <g clipPath={`url(#av${id})`}>
        <rect width="100" height="100" fill="var(--color-avatar-bg)" />
        <path d="M23 56C19 28 35 14 50 14s31 14 27 42l3 22H20Z" fill="var(--color-avatar-hair)" />
        <path d="M12 104c2-20 18-30 38-30s36 10 38 30Z" fill="var(--color-avatar-shirt)" />
        <rect x="44" y="62" width="12" height="14" rx="4" fill="var(--color-avatar-skin)" />
        <ellipse cx="50" cy="47" rx="20" ry="22" fill="var(--color-avatar-skin)" />
        <path d="M29 44c0-15 10-24 22-24s21 9 20 24c-7-8-15-12-23-12-9 2-14 6-19 12Z" fill="var(--color-avatar-hair)" />
        <circle cx="68" cy="27" r="5" fill="var(--color-blue)" />
        <circle cx="42" cy="49" r="2.6" fill="var(--color-navy)" />
        <circle cx="58" cy="49" r="2.6" fill="var(--color-navy)" />
        <circle cx="37" cy="57" r="4" fill="var(--color-avatar-cheek)" opacity="0.7" />
        <circle cx="63" cy="57" r="4" fill="var(--color-avatar-cheek)" opacity="0.7" />
        <path d="M44 59q6 5 12 0" fill="none" stroke="var(--color-avatar-mouth)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Аватар отдельной картинкой (для карточек и чипов). */
export function Avatar({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: `calc(${size} * var(--u))`, height: `calc(${size} * var(--u))` }}>
      <AvatarArt x={50} y={50} size={100} />
    </svg>
  );
}

/** Трекер KEEPO в стиле значка из экрана «Привязка трекера». */
export function DeviceArt({ size = 64 }: { size?: number }) {
  return (
    <svg viewBox="0 0 60 96" aria-hidden="true" style={{ height: `calc(${size} * var(--u))`, width: "auto" }}>
      <rect x="2" y="2" width="56" height="92" rx="24" fill="var(--color-navy)" />
      <rect x="25" y="13" width="10" height="4" rx="2" fill="var(--color-pale-strong)" />
      <circle cx="30" cy="54" r="9" fill="var(--color-blue)" />
    </svg>
  );
}

/* ── Карта ── */

export const PLACES = {
  school: { x: 214, y: 148, zone: { x: 214, y: 196 } },
  home: { x: 70, y: 334, zone: { x: 70, y: 352 } },
} as const;

/** Пунктир маршрута «Дом → Школа» (в координатах карты 390×440). */
export const ROUTE = "M80 352V276H136V196H196";

/** Белая плашка места с иконкой, как на карте kit. */
export function PlacePin({ x, y, kind, label }: { x: number; y: number; kind: "home" | "school"; label: string }) {
  const Icon = kind === "home" ? House : School;
  return (
    <g>
      <rect x={x - 15} y={y - 15} width="30" height="30" rx="9" fill="var(--color-white)" />
      <Icon x={x - 8.5} y={y - 8.5} size={17} strokeWidth={2} color="var(--color-map-place)" />
      <text x={x + 21} y={y + 4.5} fontSize="12.5" fontWeight="600" fill="var(--color-map-place)">
        {label}
      </text>
    </g>
  );
}

/** Метка ребёнка: аватар в синем кольце (или сером, если трекер не в сети). */
export function ChildPin({ x, y, offline = false }: { x: number; y: number; offline?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="27" fill={offline ? "var(--color-map-block)" : "var(--color-zone-strong)"} />
      <circle cx={x} cy={y} r="18.5" fill="var(--color-white)" stroke={offline ? "var(--color-offline-ring)" : "var(--color-blue)"} strokeWidth="3.5" />
      <AvatarArt x={x} y={y} size={30} />
    </g>
  );
}

/** Подпись под меткой: «Айдана · Live» или «Последнее известное». */
export function MapPill({ x, y, text, tone = "live" }: { x: number; y: number; text: string; tone?: "live" | "amber" | "blue" }) {
  const w = text.length * 6.7 + 26;
  const fill = tone === "amber" ? "var(--color-amber-wash)" : "var(--color-white)";
  const color = tone === "amber" ? "var(--color-amber)" : tone === "blue" ? "var(--color-blue-600)" : "var(--color-green)";
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" fill={fill} />
      <text x={x} y={y + 4.3} fontSize="12.5" fontWeight="600" textAnchor="middle" fill={color}>
        {text}
      </text>
    </g>
  );
}

/**
 * Иллюстративная карта kit: кварталы, проспект по диагонали, река, парк.
 * view — какая часть карты 390×440 видна; children рисуются поверх (метки, маршрут).
 */
export function MapArt({
  view = [0, 0, 390, 440],
  children,
  fill = false,
  note = true,
  noteTop = false,
}: {
  view?: [number, number, number, number];
  children?: ReactNode;
  fill?: boolean;
  note?: boolean;
  /** подпись под переключателем карты, когда низ закрыт шторкой */
  noteTop?: boolean;
}) {
  const [vx, vy, , vh] = view;
  return (
    <svg viewBox={view.join(" ")} aria-hidden="true" preserveAspectRatio={fill ? "xMidYMin slice" : "xMidYMid meet"}>
      <rect x="-40" y="-40" width="480" height="540" fill="var(--color-map-land)" />
      {/* кварталы */}
      <g fill="var(--color-map-block)">
        {[
          [20, 20, 34, 22], [70, 70, 40, 30], [160, 18, 40, 26], [214, 26, 38, 30], [160, 74, 30, 28],
          [10, 150, 40, 30], [64, 196, 46, 34], [16, 220, 34, 30], [160, 222, 34, 32], [232, 228, 22, 26],
          [160, 300, 36, 30], [214, 360, 40, 32], [290, 300, 20, 40], [16, 396, 40, 30], [100, 400, 22, 30],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" />
        ))}
      </g>
      <rect x="14" y="20" width="98" height="86" rx="16" fill="var(--color-map-park)" />
      <rect x="208" y="296" width="96" height="120" rx="16" fill="var(--color-map-park)" />
      {/* улицы и проспект */}
      <g fill="var(--color-map-road)">
        <rect x="-40" y="118" width="480" height="16" />
        <rect x="-40" y="268" width="480" height="16" />
        <rect x="128" y="-40" width="16" height="540" />
        <rect x="268" y="-40" width="16" height="540" />
      </g>
      <path d="M-30 470 340-30" stroke="var(--color-map-road)" strokeWidth="24" />
      {/* река */}
      <path d="M320-40c34 90-14 160 18 250 28 80-6 150 20 250h80V-40Z" fill="var(--color-map-water)" />
      <g fill="var(--color-map-label)" fontSize="8" fontWeight="500" letterSpacing="0.6">
        <text x="8" y="113">{sample.streetA}</text>
        <text x="150" y="263">{sample.streetB}</text>
      </g>
      <text x="26" y="44" fontSize="11" fill="var(--color-map-label)">
        {sample.park}
      </text>
      {children}
      {note && (
        <text x={noteTop ? vx + 195 : vx + 14} y={noteTop ? vy + 58 : vy + vh - 10} textAnchor={noteTop ? "middle" : "start"} fontSize="8.5" fill="var(--color-map-label)">
          {sample.mapNote}
        </text>
      )}
    </svg>
  );
}
