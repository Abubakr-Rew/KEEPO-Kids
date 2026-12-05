/**
 * Схема ношения трекера в трёх форматах.
 * Это схема, а не иллюстрация: сам трекер везде один и тот же (бирюзовая «галька»
 * с жёлтой точкой), меняется только крепление.
 */
type Kind = "clip" | "bracelet" | "pendant";

function Pebble({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-26" y="-22" width="52" height="44" rx="20" fill="var(--color-navy)" stroke="var(--color-navy-deep)" strokeWidth="2" />
      <circle cx="0" cy="0" r="9" fill="none" stroke="var(--color-paper)" strokeWidth="1.5" strokeDasharray="2.4 2" />
      <circle cx="0" cy="0" r="4" fill="var(--color-gold)" />
    </g>
  );
}

export function FormatArt({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 200 160" className="diagram h-auto w-full" aria-hidden="true" focusable="false">
      {kind === "clip" && (
        <g>
          {/* край одежды со швом */}
          <rect x="34" y="56" width="132" height="96" rx="10" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeWidth="1.75" />
          <path d="M46 70 L154 70" stroke="var(--color-line-strong)" strokeWidth="1.75" strokeDasharray="5 4" />
          {/* зажим */}
          <rect x="92" y="32" width="16" height="46" rx="6" fill="var(--color-ink-soft)" />
          <Pebble x={100} y={90} />
        </g>
      )}

      {kind === "bracelet" && (
        <g>
          {/* ремешок в перспективе */}
          <ellipse cx="100" cy="80" rx="70" ry="30" fill="none" stroke="var(--color-ink-soft)" strokeWidth="13" />
          <Pebble x={100} y={108} />
        </g>
      )}

      {kind === "pendant" && (
        <g>
          {/* шнурок */}
          <path
            d="M44 14 C 54 66, 80 92, 100 94 C 120 92, 146 66, 156 14"
            fill="none"
            stroke="var(--color-ink-soft)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="97" r="6" fill="none" stroke="var(--color-ink-soft)" strokeWidth="3" />
          <Pebble x={100} y={124} />
        </g>
      )}
    </svg>
  );
}
