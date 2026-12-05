/*
 * Фирменные мотивы из значка KEEPO Kids: метка с ребёнком и волна.
 * Геометрия метки — из public/brand/keepo-kids-icon.svg (520×520).
 */

const PIN = "M385 184a52 52 0 0 1 52 52c0 40-52 92-52 92s-52-52-52-92a52 52 0 0 1 52-52z";

/**
 * Метка с ребёнком, как в значке: белая капля с голубым контуром и лицо ребёнка.
 * tone="gold" — как в логотипе, "navy" — для мелких маркеров и буллетов.
 */
export function PinChild({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "navy" }) {
  const face = tone === "gold" ? "var(--color-logo-gold)" : "var(--color-navy)";
  return (
    <svg viewBox="324 172 122 166" className={className} aria-hidden="true" focusable="false">
      <path d={PIN} fill="var(--color-logo-pin)" stroke="var(--color-logo-wave)" strokeWidth="14" paintOrder="stroke" />
      <g fill="none" stroke={face} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="385" cy="242" r="29" />
        <path d="M356.5 235a7 7 0 0 0 0 14M413.5 235a7 7 0 0 1 0 14" />
        <path d="M380 214c-1 8 9 11 12 4.5c2-4.5-3-7.5-6-4" />
      </g>
    </svg>
  );
}

/**
 * Переход между секциями: две плавные волны, как кремовое и голубое поле значка.
 * Рисуется на всю ширину по краю секции; fill — цвет следующей секции.
 */
export function WaveEdge({
  fill,
  back = "var(--color-wave)",
  flip = false,
  className = "",
}: {
  fill: string;
  back?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[clamp(3rem,7vw,6.5rem)] w-full ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 74C240 18 520 6 820 40s470 60 620 18V120H0Z" fill={back} opacity="0.55" />
      <path d="M0 98C300 46 600 40 900 70s420 34 540 6V120H0Z" fill={fill} />
    </svg>
  );
}

/**
 * Большая фигура за контентом: диагональная волна из значка (голубое поле
 * под буквой K), растянутая на блок. Чисто декоративная.
 */
export function WaveShape({ className = "", color = "var(--color-sky)", deep = "var(--color-wave)" }: { className?: string; color?: string; deep?: string }) {
  return (
    <svg viewBox="0 0 520 520" preserveAspectRatio="none" className={`pointer-events-none ${className}`} aria-hidden="true" focusable="false">
      <path d="M520 120C450 260 300 380 60 520H520Z" fill={color} />
      <path d="M520 256C452 366 324 452 150 520H520Z" fill={deep} />
    </svg>
  );
}
