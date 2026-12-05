"use client";

import { useEffect, useRef, useState } from "react";
import { BellOff, BellRing, Bell } from "lucide-react";
import { ai } from "@/content";
import { Icon } from "../Icon";
import { PhoneFrame } from "../PhoneFrame";

const story = ai.story;
type Step = (typeof story.steps)[number];

/** Что приходит родителю: тревога, тишина или уведомление по распорядку. */
function Verdict({ step, compact = false }: { step: Step; compact?: boolean }) {
  if (step.alarm === "yes") {
    return (
      <p className={`on-light kk-alert-pop flex items-start gap-3 rounded-2xl bg-alert-wash text-alert ${compact ? "p-3" : "p-4"}`}>
        <BellRing className="mt-0.5 size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>
          <span className="block font-display font-extrabold">{story.alarmTitle}</span>
          <span className="block text-[0.9375rem] font-semibold text-ink">{step.parentSees}</span>
        </span>
      </p>
    );
  }
  if (step.alarm === "routine") {
    return (
      <p className={`on-light kk-screen-swap flex items-start gap-3 rounded-2xl bg-sky text-ink ${compact ? "p-3" : "p-4"}`}>
        <Bell className="mt-0.5 size-5 shrink-0 text-gold-ink" strokeWidth={2} aria-hidden="true" />
        <span className="text-[0.9375rem] leading-snug font-semibold">{story.routineNote}</span>
      </p>
    );
  }
  return (
    <p className={`on-light kk-screen-swap flex items-center gap-3 rounded-2xl bg-mist text-ink-soft ${compact ? "p-3" : "p-4"}`}>
      <BellOff className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="font-semibold">{story.calm}</span>
    </p>
  );
}

/** Экран приложения родителя для текущего шага. */
function StoryScreen({ step, index }: { step: Step; index: number }) {
  const alarm = step.alarm === "yes";
  return (
    <div className="flex min-h-[28rem] flex-col bg-paper px-4 pt-12 pb-5">
      <p className="font-display text-sm font-extrabold text-ink-soft">{story.screenTitle}</p>

      {/* мини-карта с пульсом ребёнка */}
      <div className="relative mt-3 h-44 overflow-hidden rounded-2xl bg-map-land">
        <svg viewBox="0 0 260 176" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
          <rect x="0" y="0" width="260" height="176" fill="var(--color-map-land)" />
          <rect x="18" y="16" width="86" height="58" rx="8" fill="var(--color-map-block)" />
          <rect x="150" y="18" width="92" height="64" rx="8" fill="var(--color-map-park)" />
          <rect x="22" y="108" width="74" height="52" rx="8" fill="var(--color-map-block)" />
          <rect x="156" y="112" width="84" height="48" rx="8" fill="var(--color-map-building)" />
          <path d="M0 92 H260 M126 0 V176" stroke="var(--color-map-road-edge)" strokeWidth="16" />
          <path d="M0 92 H260 M126 0 V176" stroke="var(--color-map-road)" strokeWidth="12" />
          <circle
            className="kk-pulse"
            cx="126"
            cy="92"
            r="14"
            fill={alarm ? "var(--color-alert)" : "var(--color-gold)"}
          />
          <circle cx="126" cy="92" r="9" fill={alarm ? "var(--color-alert)" : "var(--color-gold)"} stroke="var(--color-navy)" strokeWidth="2.5" />
        </svg>
      </div>

      {/* статус: меняется вместе с шагом */}
      <div key={index} className="mt-4 grid gap-3">
        <p
          className={`kk-screen-swap flex items-center gap-2 rounded-xl px-3 py-2.5 font-semibold ${
            alarm ? "bg-alert-wash text-alert" : "bg-sky text-navy"
          }`}
        >
          <Icon name={step.icon} className="size-5 shrink-0" />
          {step.parentSees}
        </p>
        <Verdict step={step} />
      </div>
    </div>
  );
}

/**
 * Скролл-история «Как работает AI»: шаги слева, телефон родителя справа
 * закреплён (sticky). Текущий шаг выбирает IntersectionObserver, линия
 * прогресса заполняется по прокрутке. На мобильных это обычный список,
 * а результат показан карточкой внутри шага.
 */
export function AiStory() {
  const [cur, setCur] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCur(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((s) => io.observe(s));

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.5 - r.top) / r.height));
      fillRef.current?.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = story.steps[cur];
  const phoneLabel = `${story.screenTitle}: ${step.parentSees}. ${
    step.alarm === "yes" ? story.alarmTitle : step.alarm === "routine" ? story.routineNote : story.calm
  }`;

  return (
    <div className="mt-20 border-t border-line pt-12 lg:mt-28 lg:pt-16">
      <div className="max-w-2xl" data-reveal>
        <h3 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.125rem)] leading-tight font-extrabold">{ai.statesTitle}</h3>
        <p className="mt-4 text-ink-soft">{story.lead}</p>
      </div>

      <div className="mt-10 grid gap-10 lg:mt-4 lg:grid-cols-12 lg:gap-8">
        {/* шаги */}
        <ol ref={listRef} className="relative lg:col-span-7">
          <span className="kk-story__progress" aria-hidden="true">
            <span ref={fillRef} className="kk-story__fill" />
          </span>
          {story.steps.map((s, i) => (
            <li
              key={s.label}
              data-step={i}
              className={`kk-step relative flex gap-5 pb-10 last:pb-0 lg:min-h-[54vh] lg:items-center lg:pb-0 ${
                i === cur ? "is-current" : ""
              }`}
            >
              <div className="flex gap-5" data-reveal>
                <span
                  className={`kk-step__dot relative grid size-14 shrink-0 place-items-center rounded-full ${
                    i === cur ? "bg-sky text-navy" : "border-[1.5px] border-line-strong bg-paper text-sky"
                  }`}
                >
                  <Icon name={s.icon} className="size-6" />
                </span>
                <div className="kk-step__body min-w-0 pt-2">
                  <h4 className="font-display text-[length:var(--text-title)] leading-tight font-extrabold">{s.label}</h4>
                  <p className="mt-2 max-w-md text-ink-soft">{s.text}</p>
                  {/* мобильная версия: результат прямо в шаге */}
                  <div className="mt-4 max-w-sm lg:hidden">
                    <Verdict step={s} compact />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* телефон родителя, закреплён на десктопе */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[calc(50vh-19rem)]">
            <PhoneFrame label={phoneLabel} slot="app-story-screen">
              <StoryScreen step={step} index={cur} />
            </PhoneFrame>
            <div
              role="img"
              aria-label={`${story.dotsLabel} ${cur + 1} / ${story.steps.length}`}
              className="mt-6 flex justify-center gap-3"
            >
              {story.steps.map((s, i) => (
                <span key={s.label} className={`kk-dot ${i === cur ? "is-current" : ""}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
