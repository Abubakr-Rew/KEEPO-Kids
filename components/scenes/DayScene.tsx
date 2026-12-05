"use client";

import { useRef, useState, type CSSProperties } from "react";
import { BellOff, BellRing } from "lucide-react";
import { day } from "@/content";
import { Phone } from "../app/kit";
import { HistoryScreen } from "../app/screens";
import { useScrollProgress, useSceneStart } from "./hooks";

/** Фазы дня занимают колонки шкалы: «Кружок» — два события. */
const PHASE_SPAN = [1, 1, 2, 1];

/**
 * История маршрута и шкала дня. При прокрутке пунктир «Дом → Школа»
 * прорисовывается, отметки времени появляются по очереди. На шкале обычные
 * события серые и тихие, одно нетипичное подсвечено и вызывает тревогу.
 */
export function DayScene() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const [stamps, setStamps] = useState(3);
  const [alertWaiting, setAlertWaiting] = useState(false);

  useScrollProgress(phoneRef, (p) => {
    phoneRef.current?.style.setProperty("--draw", Math.min(1, p * 1.5).toFixed(3));
    setStamps(p >= 0.62 ? 3 : p >= 0.4 ? 2 : p >= 0.18 ? 1 : 0);
  });

  useSceneStart(scaleRef, {
    onMount: (reduce) => setAlertWaiting(!reduce),
    onEnter: () => window.setTimeout(() => setAlertWaiting(false), 900),
  });

  return (
    <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-16 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div className="flex flex-col items-center gap-4">
        <div ref={phoneRef} className="w-[16rem] sm:w-[17rem]">
          <Phone label={day.phoneLabel}>
            <HistoryScreen stamps={stamps} />
          </Phone>
        </div>
        <span className="badge badge--plan text-center whitespace-normal">{day.historyPlan}</span>
      </div>

      <div ref={scaleRef} className="min-w-0">
        <h3 className="text-[length:var(--text-title)] font-semibold">{day.timelineTitle}</h3>

        {/* фазы дня (на широком экране — над шкалой) */}
        <div className="mt-6 hidden grid-cols-5 gap-2 lg:grid" aria-hidden="true">
          {day.phases.map((ph, i) => (
            <span
              key={ph}
              className="rounded-[var(--radius-sm)] bg-white px-3 py-1.5 text-center text-sm text-muted"
              style={{ gridColumn: `span ${PHASE_SPAN[i]}` }}
            >
              {ph}
            </span>
          ))}
        </div>

        <ol className="relative mt-6 grid gap-5 border-l-2 border-line pl-6 lg:mt-5 lg:grid-cols-5 lg:gap-2 lg:border-t-2 lg:border-l-0 lg:pt-6 lg:pl-0">
          {day.events.map((e, i) => (
            <li
              key={e.time}
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className="relative min-w-0 lg:pr-2"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[1.95rem] size-3.5 rounded-full border-[3px] lg:top-[-2.05rem] lg:left-0 ${
                  e.alert ? "border-red bg-red-wash" : "border-toggle-off bg-bg"
                }`}
              />
              <span className={`num block font-semibold ${e.alert ? "text-red" : "text-muted"}`}>{e.time}</span>
              <span className={`mt-1 block text-[0.9375rem] leading-snug ${e.alert ? "font-semibold text-red" : "text-muted"}`}>
                {e.text}
              </span>
              {e.alert && <span className="badge badge--red mt-2">{day.alertTitle}</span>}
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-start">
          <p className={`day-alert flex items-start gap-3 rounded-[var(--radius-card)] bg-red-wash p-4 text-red ${alertWaiting ? "is-waiting" : ""}`}>
            <span className="icon-tile bg-white text-red">
              <BellRing className="size-5" strokeWidth={2} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold">{day.alertTitle}</span>
              <span className="block text-[0.9375rem] leading-snug">{day.alertText}</span>
            </span>
          </p>
          <p className="flex items-center gap-3 p-4 text-[0.9375rem] text-muted">
            <BellOff className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            {day.quietNote}
          </p>
        </div>
      </div>
    </div>
  );
}
