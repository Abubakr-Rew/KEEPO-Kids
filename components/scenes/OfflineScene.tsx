"use client";

import { useRef, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { offline } from "@/content";
import { Phone } from "../app/kit";
import { HomeScreen, LastKnownScreen } from "../app/screens";
import { useSceneStart } from "./hooks";

/**
 * «Нет связи»: статус на экране меняется с Live на «Последнее известное».
 * Сцена сама переключается один раз, когда попадает в окно; дальше режим
 * выбирает посетитель.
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

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-20">
      <div className="order-2 mx-auto w-[16rem] sm:w-[17rem] lg:order-1">
        <Phone label={lost ? offline.phoneLabelOffline : offline.phoneLabelOnline}>
          <HomeScreen className={lost ? "is-hidden" : ""} />
          <LastKnownScreen className={lost ? "" : "is-hidden"} />
        </Phone>
      </div>

      <div className="order-1 max-w-xl lg:order-2">
        <h2 id={`${offline.id}-title`} className="h2" data-reveal>
          {offline.title}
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
