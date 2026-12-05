/**
 * Фирменная волна из логотипа: та же диагональ, что отделяет небесную
 * часть плитки от светло-голубой. Цвет берётся из currentColor.
 */
const EDGE = "M0 64C300 70 640 58 960 36S1320 6 1440 0V64Z";

/** Разделитель на границе секции: волна поднимается слева направо. */
export function WaveDivider({ side, className = "" }: { side: "top" | "bottom"; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute left-0 z-[1] block h-10 w-full sm:h-14 lg:h-16 ${
        side === "top" ? "bottom-full" : "top-full rotate-180"
      } ${className}`}
    >
      <path d={EDGE} fill="currentColor" />
    </svg>
  );
}

/** Фон первого экрана: две волны, как в плитке логотипа. */
export function HeroWaves() {
  return (
    <svg
      viewBox="0 0 1440 820"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    >
      <path d="M0 700C420 690 880 560 1180 330C1290 246 1370 160 1440 70V820H0Z" fill="var(--color-sky-100)" />
      <path d="M560 820C900 760 1200 600 1440 380V820Z" fill="var(--color-sky-200)" />
    </svg>
  );
}
