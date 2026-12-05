"use client";

import { useRef, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { offline, sample } from "@/content";
import { Accent } from "../Accent";
import { MapBase, at } from "../BrandMap";
import { SchoolArt } from "../Illustrations";
import { ChildPin } from "../app/kit";
import { useSceneStart } from "./hooks";

/**
 * «Нет связи»: крупная карта и статус, который выпрыгивает из неё. Live сменяется
 * янтарным «Последнее известное место». Сцена сама переключается один раз,
 * когда попадает в окно; дальше режим выбирает посетитель.
 */
export function OfflineScene() {
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [lost, setLost] = useState(true);

  useSceneStart(ref, {
    onMount: (reduce) => setLost(reduce),
    onEnter: () =>
      window.setTimeout(() => {
        if (!touched.current) setLost(true);
      }, 1400),
    threshold: 0.5,
  });

  const choose = (v: boolean) => {
    touched.current = true;
    setLost(v);
  };

  const swap = (show: boolean) => `scr-swap ${show ? "" : "is-hidden"}`;

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
      {/* карта со статусом */}
      <div className="relative pb-10">
        <div
          role="img"
          aria-label={lost ? offline.cardLabelOffline : offline.cardLabelOnline}
          className="relative aspect-[600/440] overflow-hidden rounded-[var(--radius-block)] shadow-[var(--shadow-card)]"
        >
          <MapBase className="absolute inset-0 h-full w-full">
            <circle cx="306" cy="214" r="118" fill="var(--color-zone)" stroke="var(--color-blue)" strokeOpacity="0.5" strokeWidth="2.5" strokeDasharray="8 8" />
            <g className={swap(!lost)} transform="translate(306 252) scale(1.6)">
              <ChildPin x={0} y={0} />
            </g>
            <g className={swap(lost)} transform="translate(306 252) scale(1.6)">
              <ChildPin x={0} y={0} offline />
            </g>
          </MapBase>
          <div className="absolute w-[25%] -translate-x-1/2" style={at(306, 42)}>
            <SchoolArt className="h-auto w-full" />
          </div>
          <p className="absolute top-3 right-4 text-xs text-ink-soft">{sample.mapNote}</p>
        </div>

        {/* статус выпрыгивает из карты */}
        <div className="absolute right-4 bottom-0 left-4 grid sm:right-auto sm:left-8 sm:w-[22rem]" aria-hidden="true">
          <div className={`pop-card col-start-1 row-start-1 ${swap(lost)}`}>
            <span className="icon-tile bg-amber-wash text-amber">
              <WifiOff className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-amber">{offline.lastKnown}</span>
              <span className="block text-ink-soft">{offline.lastKnownTime}</span>
            </span>
          </div>
          <div className={`pop-card col-start-1 row-start-1 ${swap(!lost)}`}>
            <span className="icon-tile bg-mint text-green">
              <Wifi className="size-5" strokeWidth={2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{offline.liveTitle}</span>
              <span className="block text-ink-soft">{offline.liveTime}</span>
            </span>
            <span className="badge badge--live">Live</span>
          </div>
        </div>
      </div>

      <div className="max-w-xl">
        <h2 id={`${offline.id}-title`} className="h2" data-reveal>
          <Accent text={offline.title} word={offline.accent} />
        </h2>
        <p className="lead mt-5" data-reveal>
          {offline.lead}
        </p>
        <div role="group" aria-label="Состояние трекера" className="segments mt-8">
          <button type="button" className="segments__item" aria-pressed={!lost} onClick={() => choose(false)}>
            <Wifi className="size-[1.125rem]" strokeWidth={2} aria-hidden="true" />
            {offline.online}
          </button>
          <button type="button" className="segments__item" aria-pressed={lost} onClick={() => choose(true)}>
            <WifiOff className="size-[1.125rem]" strokeWidth={2} aria-hidden="true" />
            {offline.offline}
          </button>
        </div>
        <p className="mt-5" aria-live="polite">
          {lost ? (
            <span className="badge badge--amber">Не в сети, обновлено 15 мин назад</span>
          ) : (
            <span className="badge badge--live">Live, обновлено 12 с назад</span>
          )}
        </p>
      </div>
    </div>
  );
}
