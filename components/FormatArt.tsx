/**
 * Три формата трекера в стиле значка из экрана «Привязка трекера» (UI kit):
 * тёмно-синий корпус с синей точкой; меняется только крепление.
 */
export type FormatKind = "clip" | "bracelet" | "pendant";

function Body({ x, y, w = 20, h = 32 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w / 2.2} fill="var(--color-navy)" />
      <rect x={x + w / 2 - 3} y={y + 5} width="6" height="2.2" rx="1.1" fill="var(--color-pale-strong)" />
      <circle cx={x + w / 2} cy={y + h * 0.58} r={w * 0.17} fill="var(--color-blue)" />
    </g>
  );
}

export function FormatArt({ kind, className = "size-10" }: { kind: FormatKind; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {kind === "clip" && (
        <>
          <path d="M26 22V11a6 6 0 0 1 12 0v11" fill="none" stroke="var(--color-muted)" strokeWidth="3" strokeLinecap="round" />
          <Body x={22} y={18} />
        </>
      )}
      {kind === "bracelet" && (
        <>
          <ellipse cx="32" cy="34" rx="25" ry="15" fill="none" stroke="var(--color-pale-strong)" strokeWidth="7" />
          <Body x={23} y={17} w={18} h={30} />
        </>
      )}
      {kind === "pendant" && (
        <>
          <path d="M12 4 32 21 52 4" fill="none" stroke="var(--color-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="22" r="3" fill="none" stroke="var(--color-muted)" strokeWidth="2" />
          <Body x={22} y={25} h={32} />
        </>
      )}
    </svg>
  );
}
