import { WORD_KEEPO, WORD_KIDS } from "./wordmark";

/**
 * Логотип KEEPO Kids в векторе (по public/logo-source.jpg): плитка с волной,
 * буква K и метка с ребёнком. Кремовый и золотистый живут только здесь,
 * в самом значке; в интерфейсе сайта их нет. Цвета — токены --color-logo-*.
 */
const TILE = "M0 112A112 112 0 0 1 112 0H408A112 112 0 0 1 520 112V408A112 112 0 0 1 408 520H112A112 112 0 0 1 0 408Z";
const CREAM = "M0 112A112 112 0 0 1 112 0H392C352 120 262 232 150 302C96 336 46 368 0 398Z";
const WAVE = "M520 256C452 366 324 452 150 520H408A112 112 0 0 0 520 408Z";
const K_ARMS = "M196 240 300 118H358L244 258 374 400H308L196 286Z";
const PIN = "M385 184a52 52 0 0 1 52 52c0 40-52 92-52 92s-52-52-52-92a52 52 0 0 1 52-52z";

function Baby({ stroke }: { stroke: string }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="385" cy="242" r="29" />
      <path d="M356.5 235a7 7 0 0 0 0 14M413.5 235a7 7 0 0 1 0 14" />
      <path d="M380 214c-1 8 9 11 12 4.5c2-4.5-3-7.5-6-4" />
    </g>
  );
}

/** Значок в цвете (геометрия 520×520). */
function IconArt() {
  return (
    <>
      <path d={TILE} fill="var(--color-logo-sky)" />
      <path d={CREAM} fill="var(--color-logo-cream)" />
      <path d={WAVE} fill="var(--color-logo-wave)" />
      <g fill="var(--color-logo-navy)" stroke="var(--color-logo-navy)" strokeWidth="10" strokeLinejoin="round">
        <rect x="140" y="118" width="56" height="282" rx="2" />
        <path d={K_ARMS} />
      </g>
      <g transform="translate(-6 -3)">
        <path
          d={PIN}
          transform="rotate(-6 385 240)"
          fill="var(--color-logo-pin)"
          stroke="var(--color-logo-wave)"
          strokeWidth="14"
          paintOrder="stroke"
        />
        <Baby stroke="var(--color-logo-gold)" />
      </g>
    </>
  );
}

/** Значок в белом монохроме (currentColor) для тёмного фона. */
function MonoArt() {
  return (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="22">
        <path d="M11 112A101 101 0 0 1 112 11H408A101 101 0 0 1 509 112V408A101 101 0 0 1 408 509H112A101 101 0 0 1 11 408Z" />
        <path d="M505 278C444 372 322 450 160 507" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
      </g>
      <g fill="currentColor" stroke="currentColor" strokeWidth="10" strokeLinejoin="round">
        <rect x="140" y="118" width="56" height="282" rx="2" />
        <path d={K_ARMS} />
      </g>
      <g transform="translate(-6 -3)">
        <path d={PIN} transform="rotate(-6 385 240)" fill="none" stroke="currentColor" strokeWidth="12" />
        <Baby stroke="currentColor" />
      </g>
    </>
  );
}

export function LogoIcon({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden="true" focusable="false">
      <IconArt />
    </svg>
  );
}

/** Полный логотип: значок и надпись. tone="light" — белая версия для тёмного фона. */
export function Logo({ tone = "dark", className = "h-9 w-auto" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <svg
      viewBox="0 0 2312 520"
      className={`${className} ${light ? "text-on-navy" : ""}`}
      role="img"
      aria-label="KEEPO Kids"
      focusable="false"
    >
      {light ? <MonoArt /> : <IconArt />}
      <path d={WORD_KEEPO} fill={light ? "currentColor" : "var(--color-logo-navy)"} />
      <path d={WORD_KIDS} fill={light ? "var(--color-on-navy-soft)" : "var(--color-logo-kids)"} />
    </svg>
  );
}
