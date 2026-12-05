"use client";

import { useState } from "react";
import { Bell, BellRing, Cpu, School } from "lucide-react";
import { ai, sample as demo } from "@/content";
import { Icon } from "../Icon";

type StateKey = (typeof ai.states)[number]["key"];

/** Детерминированный «шум», чтобы график не менялся между рендерами. */
const noise = (i: number, seed: number) => {
  const s = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return s - Math.floor(s) - 0.5;
};

/** Форма сигнала акселерометра (−1…1) для состояния; t от 0 до 1. */
function sample(key: StateKey, t: number, i: number): number {
  const w = (f: number, a: number) => Math.sin(t * Math.PI * 2 * f) * a;
  switch (key) {
    case "standing":
      return noise(i, 1) * 0.08;
    case "walking":
      return w(6, 0.42) + noise(i, 2) * 0.08;
    case "running":
      return w(11, 0.82) + noise(i, 3) * 0.12;
    case "fall":
      if (t < 0.5) return w(6, 0.35) + noise(i, 4) * 0.06;
      if (t < 0.56) return t < 0.53 ? 1 : -0.92;
      if (t < 0.62) return w(30, 0.4) * (0.62 - t) * 10;
      return noise(i, 5) * 0.03;
    case "transport":
      return w(1.6, 0.22) + noise(i, 6) * 0.22;
    case "detached":
      if (t < 0.45) return w(6, 0.4) + noise(i, 7) * 0.08;
      if (t < 0.5) return t < 0.475 ? -1 : 0.9;
      return 0;
    default:
      return 0;
  }
}

function signalPath(key: StateKey, n: number) {
  const W = 600;
  const H = 160;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = H / 2 - sample(key, t, i) * (H / 2 - 12);
    d += `${i ? "L" : "M"}${(t * W).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/**
 * «Как работает AI»: родитель выбирает состояние, график акселерометра меняет
 * форму, модель на устройстве распознаёт состояние, а на телефоне появляется
 * уведомление: зелёное, если всё нормально, красное, если это тревога.
 */
export function AiScene() {
  const [key, setKey] = useState<StateKey>("walking");
  const state = ai.states.find((s) => s.key === key)!;
  const toneBadge = { ok: "badge--live", routine: "badge--plan", alert: "badge--red" }[state.tone];
  const toneWord = { ok: "Всё в порядке", routine: "По распорядку", alert: "Тревога" }[state.tone];

  return (
    <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
      <div className="min-w-0">
        <p id="ai-pick" className="font-semibold text-on-navy">
          {ai.pickLabel}
        </p>
        <div role="group" aria-labelledby="ai-pick" className="mt-3 grid grid-cols-1 gap-2 min-[26rem]:grid-cols-2 sm:grid-cols-3">
          {ai.states.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={s.key === key}
              onClick={() => setKey(s.key as StateKey)}
              className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border border-navy-line bg-navy-raised px-3.5 text-left text-[0.9375rem] whitespace-nowrap text-on-navy transition-colors duration-150 hover:border-on-navy-soft aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-navy"
            >
              <Icon name={s.icon} className="size-5 shrink-0" />
              {s.label}
            </button>
          ))}
        </div>

        {/* акселерометр → AI на устройстве */}
        <figure className="mt-6 rounded-[var(--radius-card)] border border-navy-line bg-navy-raised p-5">
          <figcaption className="flex items-center justify-between gap-3 text-sm text-on-navy-soft">
            <span className="font-semibold text-on-navy">{ai.pipeline[0]}</span>
            <span>иллюстрация сигнала</span>
          </figcaption>
          <svg viewBox="0 0 600 160" className="mt-3 h-auto w-full" aria-hidden="true" focusable="false">
            <path d="M0 80H600" stroke="var(--color-navy-line)" strokeWidth="1.5" strokeDasharray="4 6" />
            <path
              key={`d-${key}`}
              d={signalPath(key, 150)}
              pathLength={1}
              className="signal-draw hidden sm:block"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              key={`m-${key}`}
              d={signalPath(key, 48)}
              pathLength={1}
              className="signal-draw sm:hidden"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div key={`v-${key}`} className="verdict-in mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
            <span className="inline-flex items-center gap-2 font-semibold text-on-navy">
              <Cpu className="size-5 text-signal" strokeWidth={1.8} aria-hidden="true" />
              {ai.pipeline[1]}: {ai.recognized.toLowerCase()} «{state.label}»
            </span>
            <span className={`badge ${toneBadge}`}>{toneWord}</span>
          </div>
        </figure>
      </div>

      {/* уведомление родителю: крупная карточка вместо экрана телефона */}
      <div className="flex min-w-0 flex-col gap-3 lg:w-[25rem]">
        <p className="text-sm font-semibold text-on-navy-soft">{ai.pipeline[2]}</p>
        <div className="relative pt-6" role="img" aria-label={`${ai.phoneLabel} ${state.title}. ${state.text}`}>
          {/* прошлые уведомления уходят назад */}
          <div className="absolute inset-x-6 top-0 h-16 rounded-[var(--radius-card)] bg-navy-line" aria-hidden="true" />
          <div className="pop-card absolute inset-x-3 top-3 text-navy opacity-90" aria-hidden="true">
            <span className="icon-tile bg-mint text-green">
              <School className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1 truncate font-semibold">{demo.child} пришла в школу</span>
            <span className="num text-ink-soft">8:05</span>
          </div>
          <div key={state.key} className="pop-card note-pop relative items-start p-5 text-navy" aria-hidden="true">
            <span className={`icon-tile ${state.tone === "alert" ? "bg-red-wash text-red" : state.tone === "ok" ? "bg-mint text-green" : ""}`}>
              {state.tone === "alert" ? <BellRing className="size-5" strokeWidth={2} /> : <Bell className="size-5" strokeWidth={2} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-[1.125rem] font-semibold leading-snug ${state.tone === "alert" ? "text-red" : ""}`}>{state.title}</span>
              <span className="mt-1 block text-ink-soft">{state.text}</span>
            </span>
            <span className="text-[0.9375rem] text-ink-soft">сейчас</span>
          </div>
        </div>
      </div>
    </div>
  );
}
