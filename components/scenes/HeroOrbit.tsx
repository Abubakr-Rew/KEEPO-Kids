"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BatteryMedium, House, Pause, Play, Radar, School } from "lucide-react";
import { hero, sample } from "@/content";
import { FormatArt, type FormatKind } from "../FormatArt";
import { AvatarArt, Phone } from "../app/kit";
import { HeroMapScreen } from "../app/screens";

/** Период, за который аватар обходит среднее кольцо и проходит «Школу». */
const RUN = 12;
/** Первый проход через «Школу» — через 6 с после загрузки. */
const RUN_START = -6;

type Item = { key: string; a: number; body: ReactNode; delay: number; bob: number; desktop?: boolean };

const css = (v: Record<string, string | number>) => v as CSSProperties;

function Ring({
  d,
  t,
  dir,
  px,
  layer,
  label,
  labelAngle,
  items,
  fixed,
  text,
  fill,
}: {
  d: string;
  t: number;
  dir: "normal" | "reverse";
  px: number;
  layer: "inner" | "middle" | "outer";
  label: string;
  labelAngle: number;
  items: Item[];
  fixed?: ReactNode;
  text?: string;
  fill?: boolean;
}) {
  const counter = dir === "normal" ? "reverse" : "normal";
  return (
    <div className={`orbit-layer orbit-layer--${layer}`} style={css({ "--px": `${px}px` })} aria-hidden="true">
      <div className="orbit" style={css({ "--d": d })}>
        <div className="orbit__spin" style={css({ "--t": `${t}s`, "--dir": dir })}>
          <svg className="orbit__ring" viewBox="0 0 200 200" aria-hidden="true">
            <circle
              cx="100"
              cy="100"
              r="99.5"
              fill={fill ? "var(--color-zone)" : "none"}
              stroke="var(--color-blue)"
              strokeOpacity="0.45"
              strokeWidth="0.6"
              strokeDasharray="2.4 2.2"
              vectorEffect="non-scaling-stroke"
            />
            {text && (
              <>
                <defs>
                  <path id="orbit-text-path" d="M100 100m-93 0a93 93 0 1 1 186 0a93 93 0 1 1-186 0" />
                </defs>
                <text className="orbit-text">
                  <textPath href="#orbit-text-path" textLength="575" lengthAdjust="spacing">
                    {text.repeat(3)}
                  </textPath>
                </text>
              </>
            )}
          </svg>
          {items.map((it) => (
            <span
              key={it.key}
              className={`orbit__item ${it.desktop ? "orbit-desktop" : ""}`}
              style={css({ "--a": `${it.a}deg` })}
            >
              <span className="orbit__upright" style={css({ "--t": `${t}s`, "--counter": counter })}>
                <span className="orbit__pop" style={css({ "--delay": `${it.delay}ms` })}>
                  <span className="orbit__bob" style={css({ "--bob": `${it.bob}s`, "--bob-delay": `${-it.bob / 3}s` })}>
                    {it.body}
                  </span>
                </span>
              </span>
            </span>
          ))}
        </div>
        {fixed}
        <span className="orbit__item orbit-desktop" style={css({ "--a": `${labelAngle}deg` })}>
          <span className="orbit-radius">{label}</span>
        </span>
      </div>
    </div>
  );
}

function Device({ kind }: { kind: FormatKind }) {
  return (
    <span className="orbit-device">
      <FormatArt kind={kind} className="size-10" />
    </span>
  );
}

/**
 * Сцена первого экрана: телефон с живой картой в центре «орбиты геозон».
 * Кольца медленно вращаются в разные стороны, объекты на них остаются ровными.
 * Когда аватар на среднем кольце проходит «Школу», экран переключается на
 * «В школе» и сверху выезжает уведомление. JS пишет только --mx/--my и статус.
 */
export function HeroOrbit() {
  const stage = useRef<HTMLDivElement>(null);
  const runner = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"way" | "school">("way");
  const [toast, setToast] = useState(false);
  const [paused, setPaused] = useState(false);

  // аватар прошёл «Школу»: статус и уведомление на телефоне
  useEffect(() => {
    const el = runner.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStatus("school");
      setToast(true);
      return;
    }
    const timers: number[] = [];
    const arrive = (e: AnimationEvent) => {
      if (e.target !== el) return;
      timers.forEach(clearTimeout);
      setStatus("school");
      setToast(true);
      timers.push(window.setTimeout(() => setToast(false), 4200));
      timers.push(window.setTimeout(() => setStatus("way"), 7000));
    };
    el.addEventListener("animationiteration", arrive);
    return () => {
      el.removeEventListener("animationiteration", arrive);
      timers.forEach(clearTimeout);
    };
  }, []);

  // наклон телефона и параллакс колец за курсором (только мышь, без reduced motion)
  useEffect(() => {
    const el = stage.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 640px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };
    const move = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      x = 0;
      y = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const o = hero.orbit;
  const chip = (icon: ReactNode, text: string) => (
    <span className="orbit-chip">
      <span className="orbit-chip__icon">{icon}</span>
      {text}
    </span>
  );
  const place = (icon: ReactNode, text: string) => (
    <span className="orbit-place">
      <span className="orbit-place__icon">{icon}</span>
      {text}
    </span>
  );

  return (
    <div ref={stage} className="stage" data-paused={paused ? "" : undefined}>
      <span className="orbit-pulse" aria-hidden="true" />
      <span className="orbit-pulse orbit-pulse--late" aria-hidden="true" />

      <Ring
        layer="outer"
        d="100%"
        t={70}
        dir="normal"
        px={20}
        label={o.radii[2]}
        labelAngle={148}
        text={o.ring}
        items={[
          { key: "clip", a: 214, delay: 1250, bob: 4.6, body: <Device kind="clip" /> },
          { key: "zone", a: 38, delay: 1150, bob: 5.2, body: chip(<Radar className="size-4" strokeWidth={2} />, o.inZone) },
        ]}
      />
      <Ring
        layer="middle"
        d="80%"
        t={60}
        dir="reverse"
        px={12}
        label={o.radii[1]}
        labelAngle={-28}
        items={[
          { key: "battery", a: 120, delay: 1050, bob: 4.2, desktop: true, body: chip(<BatteryMedium className="size-4" strokeWidth={2} />, o.battery) },
          { key: "bracelet", a: 292, delay: 1350, bob: 3.8, desktop: true, body: <Device kind="bracelet" /> },
          { key: "live", a: 236, delay: 950, bob: 3.6, body: <span className="orbit-chip orbit-chip--live">{o.live}</span> },
        ]}
        fixed={
          <>
            <span className="orbit__item orbit__item--above" style={css({ "--a": "0deg" })}>
              {place(<School className="size-[1.125rem]" strokeWidth={2} />, sample.school)}
            </span>
            <span className="orbit__item orbit__item--above" style={css({ "--a": "180deg" })}>
              {place(<House className="size-[1.125rem]" strokeWidth={2} />, sample.home)}
            </span>
            {/* аватар обходит кольцо за 12 с; конец круга — у «Школы» */}
            <div
              ref={runner}
              className="orbit__spin"
              style={css({ "--t": `${RUN}s`, "--dir": "normal", "--start": `${RUN_START}s` })}
            >
              <span className="orbit__item" style={css({ "--a": "0deg" })}>
                <span className="orbit__upright" style={css({ "--t": `${RUN}s`, "--counter": "reverse", "--start": `${RUN_START}s` })}>
                  <span className="orbit-avatar">
                    <svg viewBox="0 0 100 100" className="size-9" aria-hidden="true">
                      <AvatarArt x={50} y={50} size={100} />
                    </svg>
                  </span>
                </span>
              </span>
            </div>
          </>
        }
      />
      <Ring
        layer="inner"
        d="60%"
        t={44}
        dir="normal"
        px={6}
        fill
        label={o.radii[0]}
        labelAngle={160}
        items={[{ key: "pendant", a: 24, delay: 1450, bob: 4.4, body: <Device kind="pendant" /> }]}
      />

      <div className="stage__phone phone-enter">
        <div className="phone-float">
          <div className="phone-tilt">
            <Phone label={hero.phoneLabel}>
              <HeroMapScreen status={status} />
            </Phone>
          </div>
        </div>
        {/* главная карточка выпрыгивает из экрана: крупно и с тенью */}
        <div className={`pop-card hero-pop ${toast ? "is-on" : ""}`} aria-hidden="true">
          <span className="icon-tile bg-mint text-green">
            <School className="size-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{hero.status.notifTitle}</span>
            <span className="block text-[0.9375rem] text-ink-soft">Геозона «{sample.school}»</span>
          </span>
          <span className="num self-start text-[0.9375rem] font-semibold text-ink-soft">{hero.status.notifTime}</span>
        </div>
      </div>

      <button
        type="button"
        className="stage__pause absolute top-2 right-0 z-10 sm:top-auto sm:bottom-2 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-[var(--shadow-float)] transition-colors hover:text-blue-600 sm:right-4"
        aria-label={paused ? hero.play : hero.pause}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? <Play className="size-5" strokeWidth={2} aria-hidden="true" /> : <Pause className="size-5" strokeWidth={2} aria-hidden="true" />}
      </button>
    </div>
  );
}
