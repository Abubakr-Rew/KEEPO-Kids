/**
 * Знак KEEPO: ребёнок (жёлтая точка) в центре своей безопасной зоны.
 * Тот же мотив концентрических колец повторяется на карте и в декоре сайта.
 */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="15" fill="var(--color-teal)" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="var(--color-paper)" strokeWidth="2" strokeDasharray="3.2 2.6" />
      <circle cx="16" cy="16" r="4" fill="var(--color-sun)" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const word = tone === "dark" ? "text-ink" : "text-paper";
  const kids = tone === "dark" ? "text-teal" : "text-sun";
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="size-8 kk-logo-mark" />
      <span className={`font-display text-[1.375rem] font-extrabold leading-none tracking-[-0.02em] ${word}`}>
        KEEPO
        <span className={`ml-1 font-extrabold ${kids}`}>Kids</span>
      </span>
    </span>
  );
}
