"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { BatteryMedium, Radar } from "lucide-react";
import { hero } from "@/content";
import { FormatArt } from "../FormatArt";

type Sticker = {
  key: string;
  pos: string;
  depth: number;
  delay: number;
  bob: number;
  period: number;
  desktopOnly?: boolean;
  body: ReactNode;
};

const v = (s: Sticker) =>
  ({ "--depth": s.depth, "--d": `${s.delay}ms`, "--b": `${s.bob}s`, "--t": `${s.period}s` }) as CSSProperties;

/**
 * Сцена первого экрана: телефон въезжает, парит и наклоняется за курсором,
 * стикеры лежат на разной глубине параллакса. JS только пишет --mx/--my
 * (от −1 до 1); на тач-устройствах и при reduced motion наклона нет.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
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

  const s = hero.stickers;
  const stickers: Sticker[] = [
    {
      key: "zone",
      pos: "top-[10%] -right-1 sm:right-0",
      depth: 26,
      delay: 1000,
      bob: 0.4,
      period: 5,
      body: (
        <span className="kk-chip">
          <span className="kk-chip__icon">
            <Radar className="size-4" strokeWidth={2} />
          </span>
          {s.zone}
        </span>
      ),
    },
    {
      key: "battery",
      pos: "bottom-[14%] -left-1 sm:left-0",
      depth: 18,
      delay: 1150,
      bob: 1.2,
      period: 6,
      body: (
        <span className="kk-chip">
          <span className="kk-chip__icon">
            <BatteryMedium className="size-4" strokeWidth={2} />
          </span>
          <span className="num">{s.battery}</span>
        </span>
      ),
    },
    ...(["clip", "bracelet", "pendant"] as const).map((kind, i) => ({
      key: kind,
      pos: ["top-[6%] left-[6%]", "top-[44%] -right-2", "bottom-[4%] right-[12%]"][i],
      depth: [38, 30, 22][i],
      delay: 1250 + i * 130,
      bob: [0.8, 2, 1.5][i],
      period: [5.5, 6.5, 5][i],
      desktopOnly: true,
      body: (
        <span className="kk-format" title={s.formats[i]}>
          <FormatArt kind={kind} />
        </span>
      ),
    })),
  ];

  return (
    <div ref={ref} className="kk-stage mx-auto w-full max-w-[34rem]">
      <span className="kk-blob kk-blob--a" aria-hidden="true" />
      <span className="kk-blob kk-blob--b" aria-hidden="true" />

      {/* круговая надпись за телефоном, полный оборот за 40 с */}
      <svg className="kk-ring" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <defs>
          <path id="kk-ring-path" d="M200 200 m-176 0 a176 176 0 1 1 352 0 a176 176 0 1 1 -352 0" />
        </defs>
        <circle className="kk-ring__disc" cx="200" cy="200" r="150" />
        <text>
          <textPath href="#kk-ring-path" textLength="1100" lengthAdjust="spacing">
            {hero.ring.repeat(2)}
          </textPath>
        </text>
      </svg>

      <div className="kk-tilt relative z-[1] w-full">
        <div className="kk-float">
          <div className="kk-phone-in">{children}</div>
        </div>
      </div>

      {stickers.map((st) => (
        <span
          key={st.key}
          className={`kk-sticker ${st.pos} ${st.desktopOnly ? "hidden sm:block" : ""}`}
          style={v(st)}
          aria-hidden="true"
        >
          <span className="kk-sticker__pop">
            <span className="kk-sticker__bob">{st.body}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
