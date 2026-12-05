/*
 * Фирменные иллюстрации KEEPO Kids в стиле значка: мягкие формы, линии navy,
 * заливки голубым и кремовым. Лицо ребёнка повторяет метку из логотипа
 * (круг, ушки, завиток). Все картинки декоративные: смысл передаёт текст рядом.
 */

import type { ReactNode } from "react";

const LINE = {
  stroke: "var(--color-navy)",
  strokeWidth: 3,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

function Art({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Трекер KEEPO: тёмная капсула с прорезью и синей точкой. */
function Tracker({ x, y, w = 22, h = 32 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w / 2.1} fill="var(--color-navy)" />
      <rect x={x + w / 2 - 4} y={y + h * 0.2} width="8" height="3" rx="1.5" fill="var(--color-pale-strong)" />
      <circle cx={x + w / 2} cy={y + h * 0.62} r={w * 0.16} fill="var(--color-blue)" />
    </g>
  );
}

/** Лицо ребёнка, как в метке логотипа. */
function Face({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const k = r / 19;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--color-cream)" {...LINE} />
      <g fill="none" {...LINE}>
        <path d={`M${cx - r} ${cy - 4 * k}a${4.5 * k} ${4.5 * k} 0 0 0 0 ${9 * k}M${cx + r} ${cy - 4 * k}a${4.5 * k} ${4.5 * k} 0 0 1 0 ${9 * k}`} />
        <path d={`M${cx - 4 * k} ${cy - r + 1}c${-1 * k} ${6 * k} ${7 * k} ${8 * k} ${9 * k} ${3.5 * k}c${1.5 * k} ${-3.5 * k} ${-2.5 * k} ${-5.5 * k} ${-4.5 * k} ${-3 * k}`} />
        <path d={`M${cx - 5 * k} ${cy + 7 * k}q${5 * k} ${4 * k} ${10 * k} 0`} strokeWidth={2.4} />
      </g>
      <circle cx={cx - 7 * k} cy={cy + 1 * k} r={2 * k} fill="var(--color-navy)" />
      <circle cx={cx + 7 * k} cy={cy + 1 * k} r={2 * k} fill="var(--color-navy)" />
    </g>
  );
}

/** Ребёнок с рюкзаком; трекер-клипса на лямке. */
export function ChildBackpackArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 120 170" className={className}>
      {/* рюкзак за спиной */}
      <path d="M50 58q10-10 20 0" fill="none" {...LINE} />
      <rect x="26" y="58" width="68" height="62" rx="20" fill="var(--color-cream-deep)" {...LINE} />
      {/* ноги и обувь */}
      <rect x="45" y="118" width="12" height="34" rx="6" fill="var(--color-cream)" {...LINE} />
      <rect x="63" y="118" width="12" height="34" rx="6" fill="var(--color-cream)" {...LINE} />
      <ellipse cx="50" cy="154" rx="10" ry="5.5" fill="var(--color-navy)" />
      <ellipse cx="70" cy="154" rx="10" ry="5.5" fill="var(--color-navy)" />
      {/* шорты */}
      <path d="M38 106h44l5 22H33Z" fill="var(--color-wave)" {...LINE} />
      {/* руки: рукав и ладонь */}
      <path d="M41 72q-11 18-7 36" fill="none" stroke="var(--color-navy)" strokeWidth="11" strokeLinecap="round" />
      <path d="M41 72q-11 18-7 36" fill="none" stroke="var(--color-sky)" strokeWidth="5" strokeLinecap="round" />
      <path d="M79 72q11 18 7 36" fill="none" stroke="var(--color-navy)" strokeWidth="11" strokeLinecap="round" />
      <path d="M79 72q11 18 7 36" fill="none" stroke="var(--color-sky)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="34" cy="112" r="5.5" fill="var(--color-cream)" {...LINE} />
      <circle cx="86" cy="112" r="5.5" fill="var(--color-cream)" {...LINE} />
      {/* футболка */}
      <path d="M41 70q0-9 10-10h18q10 1 10 10l2 40H39Z" fill="var(--color-sky)" {...LINE} />
      {/* лямки */}
      <path d="M48 61l-3 40M72 61l3 40" fill="none" stroke="var(--color-navy)" strokeWidth="8" strokeLinecap="round" />
      <path d="M48 61l-3 40M72 61l3 40" fill="none" stroke="var(--color-cream-deep)" strokeWidth="3" strokeLinecap="round" />
      <Tracker x={68} y={78} w={14} h={20} />
      <Face cx={60} cy={36} r={19} />
    </Art>
  );
}

/** Клипса на одежде: трекер прикреплён к карману футболки. */
export function ClipArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 160 160" className={className}>
      <path
        d="M50 22 30 30 12 56l20 12 8-10v84h80V58l8 10 20-12-18-26-20-8q-12 14-30 14T50 22Z"
        fill="var(--color-sky)"
        {...LINE}
      />
      <path d="M60 26q20 18 40 0" fill="none" {...LINE} strokeWidth={2.5} />
      <rect x="84" y="76" width="28" height="30" rx="5" fill="var(--color-wave)" {...LINE} strokeWidth={2.5} />
      <rect x="92" y="62" width="12" height="22" rx="4" fill="var(--color-white)" {...LINE} strokeWidth={2.5} />
      <Tracker x={87} y={70} w={22} h={32} />
      <g fill="none" stroke="var(--color-blue)" strokeWidth="3" strokeLinecap="round">
        <path d="M118 66a14 14 0 0 1 6 14" />
        <path d="M124 56a26 26 0 0 1 10 24" />
      </g>
    </Art>
  );
}

/** Браслет на руке: ладонь машет, на запястье ремешок с трекером. */
export function BraceletArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 160 160" className={className}>
      {/* предплечье */}
      <path d="M62 110 59 162h48l-3-52" fill="var(--color-cream)" {...LINE} />
      {/* большой палец */}
      <path d="M62 82q-14-2-19-14-3-9 4-11 7-1 12 8l5 7" fill="var(--color-cream)" {...LINE} />
      {/* пальцы */}
      <rect x="59" y="24" width="12" height="42" rx="6" fill="var(--color-cream)" {...LINE} />
      <rect x="72" y="14" width="12" height="50" rx="6" fill="var(--color-cream)" {...LINE} />
      <rect x="85" y="16" width="12" height="48" rx="6" fill="var(--color-cream)" {...LINE} />
      <rect x="98" y="28" width="11" height="38" rx="5.5" fill="var(--color-cream)" {...LINE} />
      {/* ладонь: заливка закрывает основания пальцев, контур только по бокам и снизу */}
      <rect x="58" y="52" width="52" height="54" rx="14" fill="var(--color-cream)" />
      <path d="M58.5 56v32q0 18 18 18h15q18 0 18-18V58" fill="none" {...LINE} />
      {/* ремешок и трекер */}
      <rect x="58" y="100" width="50" height="20" rx="8" fill="var(--color-wave)" {...LINE} />
      <Tracker x={70} y={94} w={26} h={32} />
    </Art>
  );
}

/** Кулон на шее: шнурок и трекер поверх футболки. */
export function PendantArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 160 166" className={className}>
      <rect x="66" y="52" width="28" height="44" rx="12" fill="var(--color-cream)" {...LINE} />
      <Face cx={80} cy={36} r={30} />
      <path d="M8 166q2-60 46-76h52q44 16 46 76Z" fill="var(--color-sky)" {...LINE} />
      <path d="M56 90q24 22 48 0" fill="var(--color-cream)" {...LINE} />
      <path d="M63 90q7 26 17 34 10-8 17-34" fill="none" {...LINE} strokeWidth={2.5} />
      <circle cx="80" cy="124" r="3.5" fill="var(--color-white)" {...LINE} strokeWidth={2.5} />
      <Tracker x={70} y={126} w={20} h={28} />
    </Art>
  );
}

/** Дом. */
export function HomeArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 160 140" className={className}>
      <path d="M6 134h148" fill="none" {...LINE} />
      <rect x="104" y="26" width="14" height="30" rx="3" fill="var(--color-cream-deep)" {...LINE} />
      <rect x="26" y="60" width="108" height="74" rx="8" fill="var(--color-cream)" {...LINE} />
      <path d="M14 66 80 16l66 50q2 6-4 6H18q-6 0-4-6Z" fill="var(--color-wave)" {...LINE} />
      <rect x="68" y="94" width="26" height="40" rx="8" fill="var(--color-sky)" {...LINE} />
      <circle cx="88" cy="116" r="2.2" fill="var(--color-navy)" />
      <rect x="38" y="88" width="22" height="20" rx="5" fill="var(--color-sky)" {...LINE} />
      <rect x="104" y="88" width="20" height="20" rx="5" fill="var(--color-sky)" {...LINE} />
      <path d="M49 88v20M38 98h22M114 88v20M104 98h20" fill="none" {...LINE} strokeWidth={2} />
    </Art>
  );
}

/** Школа с часами и флажком. */
export function SchoolArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 160 140" className={className}>
      <path d="M4 134h152" fill="none" {...LINE} />
      <path d="M80 18V2" fill="none" {...LINE} />
      <path d="M80 3h20l-6 6 6 6H80Z" fill="var(--color-blue)" {...LINE} strokeWidth={2} />
      <rect x="14" y="62" width="132" height="72" rx="8" fill="var(--color-sky)" {...LINE} />
      <rect x="56" y="30" width="48" height="40" rx="6" fill="var(--color-cream)" {...LINE} />
      <path d="M52 34 80 18l28 16Z" fill="var(--color-wave)" {...LINE} />
      <circle cx="80" cy="50" r="10" fill="var(--color-white)" {...LINE} />
      <path d="M80 44v6h5" fill="none" {...LINE} strokeWidth={2.2} />
      <g fill="var(--color-white)" {...LINE} strokeWidth={2.4}>
        <rect x="24" y="76" width="15" height="15" rx="3.5" />
        <rect x="45" y="76" width="15" height="15" rx="3.5" />
        <rect x="100" y="76" width="15" height="15" rx="3.5" />
        <rect x="121" y="76" width="15" height="15" rx="3.5" />
        <rect x="24" y="102" width="15" height="15" rx="3.5" />
        <rect x="45" y="102" width="15" height="15" rx="3.5" />
        <rect x="100" y="102" width="15" height="15" rx="3.5" />
        <rect x="121" y="102" width="15" height="15" rx="3.5" />
      </g>
      <path d="M68 134v-24q12-14 24 0v24" fill="var(--color-cream)" {...LINE} />
    </Art>
  );
}
