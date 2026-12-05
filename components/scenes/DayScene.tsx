"use client";

import { useRef, useState, type CSSProperties } from "react";
import { BellOff, BellRing } from "lucide-react";
import { day, sample } from "@/content";
import { MapBase, MapTag, at } from "../BrandMap";
import { HomeArt, SchoolArt } from "../Illustrations";
import { PinChild } from "../brand/Motifs";
import { useScrollProgress, useSceneStart } from "./hooks";

/** Пунктир «Дом → Школа» в координатах карты 600×440: от двери дома к двери школы. */
const ROUTE = "M96 398C170 398 196 366 206 324S252 250 322 246S428 236 456 168";

/**
 * «День Айданы»: слева крупная карта утра (пунктир прорисовывается при прокрутке,
 * отметки времени появляются по очереди), справа шкала дня. Обычные события
 * тихие, одно нетипичное подсвечено и выпрыгивает тревогой.
 */
export function DayScene() {
  const mapRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const [stamps, setStamps] = useState(3);
  const [alertWaiting, setAlertWaiting] = useState(false);

  useScrollProgress(mapRef, (p) => {
    mapRef.current?.style.setProperty("--draw", Math.min(1, p * 1.5).toFixed(3));
    setStamps(p >= 0.62 ? 3 : p >= 0.4 ? 2 : p >= 0.18 ? 1 : 0);
  });

  useSceneStart(scaleRef, {
    onMount: (reduce) => setAlertWaiting(!reduce),
    onEnter: () => window.setTimeout(() => setAlertWaiting(false), 900),
  });

  const on = (n: number) => `scr-swap ${stamps >= n ? "" : "is-hidden"}`;
  const [t1, t2, t3] = day.stamps;

  return (
    <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-0">
      {/* карта утра */}
      <figure className="min-w-0">
        <div
          ref={mapRef}
          role="img"
          aria-label={day.mapLabel}
          className="relative aspect-[600/440] overflow-hidden rounded-[var(--radius-block)] shadow-[var(--shadow-card)]"
        >
          <MapBase className="absolute inset-0 h-full w-full">
            <defs>
              <mask id="day-route" maskUnits="userSpaceOnUse">
                <path d={ROUTE} pathLength={1} fill="none" stroke="var(--color-white)" strokeWidth="16" className="route-draw" />
              </mask>
            </defs>
            <path d={ROUTE} fill="none" stroke="var(--color-blue)" strokeWidth="5" strokeDasharray="10 9" strokeLinecap="round" mask="url(#day-route)" />
          </MapBase>
          <div className="absolute w-[24%]" style={at(14, 290)}>
            <HomeArt className="h-auto w-full" />
          </div>
          <div className="absolute w-[27%]" style={at(375, 18)}>
            <SchoolArt className="h-auto w-full" />
          </div>
          <MapTag x={178} y={372} className={on(1)}>
            {t1}
          </MapTag>
          <MapTag x={300} y={218} className={on(2)}>
            {t2}
          </MapTag>
          <MapTag x={470} y={214} tone="green" className={on(3)}>
            {t3} {sample.school}
          </MapTag>
          <div className={`absolute w-[8%] -translate-x-1/2 -translate-y-full ${on(3)}`} style={at(456, 172)}>
            <PinChild className="h-auto w-full drop-shadow-sm" />
          </div>
          <p className="absolute top-4 left-5 sm:top-6 sm:left-7">
            <span className="font-display block text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-bold tracking-[-0.02em]">{day.mapTitle}</span>
            <span className="block text-xs text-ink-soft">{sample.mapNote}</span>
          </p>
        </div>
        <figcaption className="mt-3">
          <span className="badge badge--plan whitespace-normal">{day.historyPlan}</span>
        </figcaption>
      </figure>

      {/* шкала дня: карточка заходит на карту */}
      <div ref={scaleRef} className="relative min-w-0 rounded-[var(--radius-block)] bg-white p-6 shadow-[var(--shadow-pop)] sm:p-8 lg:-ml-10">
        <h3 className="text-[length:var(--text-title)] font-bold tracking-[-0.02em]">{day.timelineTitle}</h3>
        <ol className="mt-5 grid gap-1">
          {day.events.map((e, i) => (
            <li
              key={e.time}
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className={`grid grid-cols-[4.25rem_minmax(0,1fr)] items-baseline gap-3 rounded-[var(--radius-control)] px-3 py-2 ${e.alert ? "bg-red-wash" : ""}`}
            >
              <span className={`num font-display text-xl font-bold tracking-[-0.02em] ${e.alert ? "text-red" : "text-navy"}`}>{e.time}</span>
              <span className={`text-[1.0625rem] leading-snug ${e.alert ? "font-semibold text-red" : "text-ink-soft"}`}>{e.text}</span>
            </li>
          ))}
        </ol>

        <p className={`day-alert pop-card mt-5 lg:-ml-20 ${alertWaiting ? "is-waiting" : ""}`}>
          <span className="icon-tile bg-red-wash text-red">
            <BellRing className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block font-semibold text-red">{day.alertTitle}</span>
            <span className="block text-ink-soft">{day.alertText}</span>
          </span>
        </p>
        <p className="mt-4 flex items-center gap-3 px-1 text-ink-soft">
          <BellOff className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          {day.quietNote}
        </p>
      </div>
    </div>
  );
}
