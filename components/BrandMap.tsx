/*
 * Иллюстративная карта для крупных карточек лендинга (вне телефона): кварталы,
 * улицы, река и парк в цветах бренда. Мир 600×440; сверху сцены кладут свои слои.
 */

import type { ReactNode } from "react";

export const MAP_W = 600;
export const MAP_H = 440;

export function MapBase({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <rect width={MAP_W} height={MAP_H} fill="var(--color-pale)" />
      {/* река */}
      <path d="M548 -10c-26 90 40 150 10 250s30 140 20 210h40V-10Z" fill="var(--color-wave)" />
      {/* парк */}
      <rect x="380" y="300" width="130" height="96" rx="22" fill="var(--color-mint)" />
      {/* кварталы */}
      <g fill="var(--color-white)" opacity="0.7">
        {[
          [24, 24, 90, 60], [150, 24, 110, 60], [24, 120, 90, 70], [300, 24, 90, 44],
          [150, 120, 110, 70], [24, 226, 90, 50], [300, 104, 90, 70], [420, 24, 90, 60],
          [300, 210, 60, 60], [160, 330, 90, 60], [24, 380, 90, 50], [420, 212, 90, 60],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="12" />
        ))}
      </g>
      {/* улицы */}
      <g fill="none" stroke="var(--color-white)" strokeLinecap="round">
        <path d="M-10 102H560M-10 300H540M132 -10V450M282 -10V450" strokeWidth="14" />
        <path d="M400 -10 520 450" strokeWidth="10" />
      </g>
      {children}
    </svg>
  );
}

/** Подпись-пилюля поверх карты (HTML), крупная и читаемая. */
export function MapTag({
  x,
  y,
  children,
  tone = "blue",
  className = "",
}: {
  x: number;
  y: number;
  children: ReactNode;
  tone?: "blue" | "green" | "amber";
  className?: string;
}) {
  const tones = {
    blue: "bg-white text-blue-600",
    green: "bg-white text-green",
    amber: "bg-amber-wash text-amber",
  };
  return (
    <span
      className={`num absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-[0.9375rem] font-semibold whitespace-nowrap shadow-[var(--shadow-card)] ${tones[tone]} ${className}`}
      style={{ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` }}
    >
      {children}
    </span>
  );
}

/** Положение HTML-слоя в процентах от карты. */
export const at = (x: number, y: number) => ({ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` });
