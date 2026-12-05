/**
 * Схематичные иллюстрации трёх форматов ношения.
 * Сам трекер везде один и тот же: бирюзовая «галька» с жёлтой точкой.
 */
type Kind = "clip" | "bracelet" | "pendant";

function Pebble({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-26" y="-22" width="52" height="44" rx="20" fill="var(--color-teal)" />
      <rect x="-26" y="-22" width="52" height="44" rx="20" fill="none" stroke="var(--color-teal-deep)" strokeWidth="2" />
      <circle cx="0" cy="0" r="9" fill="none" stroke="var(--color-paper)" strokeWidth="1.5" strokeDasharray="2.4 2" />
      <circle cx="0" cy="0" r="4" fill="var(--color-sun)" />
    </g>
  );
}

export function FormatArt({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 200 160" className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* кольца геозоны как фон */}
      <circle cx="100" cy="82" r="66" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
      <circle cx="100" cy="82" r="44" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="4 5" />

      {kind === "clip" && (
        <g>
          <clipPath id="clip-fabric">
            <circle cx="100" cy="82" r="65" />
          </clipPath>
          {/* карман одежды, вписанный в кольцо */}
          <g clipPath="url(#clip-fabric)">
            <rect x="20" y="58" width="160" height="100" fill="var(--color-sand)" />
            <path d="M20 66 L180 66" stroke="var(--color-line-strong)" strokeWidth="2" strokeDasharray="5 4" />
          </g>
          {/* зажим */}
          <rect x="92" y="34" width="16" height="44" rx="6" fill="var(--color-ink-soft)" />
          <Pebble x={100} y={86} />
        </g>
      )}

      {kind === "bracelet" && (
        <g>
          {/* ремешок в перспективе */}
          <ellipse cx="100" cy="86" rx="70" ry="30" fill="none" stroke="var(--color-ink-soft)" strokeWidth="14" />
          <ellipse cx="100" cy="86" rx="70" ry="30" fill="none" stroke="var(--color-ink-on-dark)" strokeWidth="2" strokeDasharray="1 9" />
          <Pebble x={100} y={114} />
        </g>
      )}

      {kind === "pendant" && (
        <g>
          {/* шнурок */}
          <path d="M42 18 C 52 70, 80 96, 100 98 C 120 96, 148 70, 158 18" fill="none" stroke="var(--color-ink-soft)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="100" r="6" fill="none" stroke="var(--color-ink-soft)" strokeWidth="3" />
          <Pebble x={100} y={126} />
        </g>
      )}
    </svg>
  );
}
