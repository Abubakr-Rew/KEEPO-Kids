/**
 * Логотип KEEPO Kids, перерисованный в вектор по public/logo-source.jpg:
 * плитка с волной (кремовый угол, светло-голубая и небесная волна),
 * буква K и метка с ребёнком. Все цвета — токены из app/tokens.css.
 * Сетка 520×520; формы волн повторяют скругление плитки, поэтому clipPath не нужен.
 */
const TILE = "M0 112A112 112 0 0 1 112 0H408A112 112 0 0 1 520 112V408A112 112 0 0 1 408 520H112A112 112 0 0 1 0 408Z";
const CREAM = "M0 112A112 112 0 0 1 112 0H392C352 120 262 232 150 302C96 336 46 368 0 398Z";
const SKY = "M520 256C452 366 324 452 150 520H408A112 112 0 0 0 520 408Z";
/** Верхняя граница нижней волны: из неё же сделаны разделители секций. */
export const WAVE_EDGE = "M520 256C452 366 324 452 150 520";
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

/** Полный цветной значок. */
export function LogoIcon({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden="true" focusable="false">
      <path d={TILE} fill="var(--color-sky-200)" />
      <path d={CREAM} fill="var(--color-cream)" />
      <path d={SKY} fill="var(--color-sky-300)" />
      <g fill="var(--color-navy)" stroke="var(--color-navy)" strokeWidth="10" strokeLinejoin="round">
        <rect x="140" y="118" width="56" height="282" rx="2" />
        <path d={K_ARMS} />
      </g>
      <g transform="translate(-6 -3)">
        <path
          d={PIN}
          transform="rotate(-6 385 240)"
          fill="var(--color-surface)"
          stroke="var(--color-sky-300)"
          strokeWidth="14"
          paintOrder="stroke"
        />
        <Baby stroke="var(--color-gold)" />
      </g>
    </svg>
  );
}

/** Монохромный значок (цвет берёт из currentColor): для тёмных секций. */
export function LogoMono({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden="true" focusable="false">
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
    </svg>
  );
}

/** Прежнее имя знака: используется в бейдже hero и на карте. */
export const LogoMark = LogoIcon;

/** Значок + надпись «KEEPO Kids». light — белый монохром для тёмного фона. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <span className="inline-flex items-center gap-2.5">
      {dark ? <LogoIcon className="size-9 kk-logo-mark" /> : <LogoMono className="size-9 kk-logo-mark text-on-navy" />}
      <span
        className={`font-display text-[1.375rem] leading-none font-extrabold tracking-[-0.02em] ${dark ? "text-ink" : "text-on-navy"}`}
      >
        KEEPO
        <span className={`ml-1 font-extrabold ${dark ? "text-sky-700" : "text-sky"}`}>Kids</span>
      </span>
    </span>
  );
}
