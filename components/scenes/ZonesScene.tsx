"use client";

import { useRef, useState } from "react";
import { Bell } from "lucide-react";
import { zones } from "@/content";
import { Accent } from "../Accent";
import { Phone } from "../app/kit";
import { EditZoneScreen, ZonesScreen } from "../app/screens";
import { useScrollProgress } from "./hooks";

/**
 * Геозоны: при прокрутке круг на карте растёт 100 → 200 → 500 м синхронно
 * с сегментами на экране. Радиус можно выбрать и самому — тогда прокрутка
 * его больше не трогает.
 */
export function ZonesScene() {
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [radius, setRadius] = useState(zones.steps[zones.steps.length - 1]);

  useScrollProgress(ref, (p) => {
    if (touched.current) return;
    const s = zones.steps;
    setRadius(p >= 0.7 ? s[2] : p >= 0.42 ? s[1] : s[0]);
  });

  const pick = (r: number) => {
    touched.current = true;
    setRadius(r);
  };

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
      <div className="max-w-xl">
        <h2 id={`${zones.id}-title`} className="h2" data-reveal>
          <Accent text={zones.title} word={zones.accent} />
        </h2>
        <p className="lead mt-5" data-reveal>
          {zones.lead}
        </p>

        {/* большой момент: радиус из фактов */}
        <p className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-1" data-reveal>
          <span className="giant giant--wide whitespace-nowrap text-blue-600">{zones.big.value}</span>
          <span className="pb-2 text-lg font-semibold">{zones.big.label}</span>
        </p>

        <p id="zone-radius" className="mt-8 font-semibold">
          Радиус на карте
        </p>
        <div role="group" aria-labelledby="zone-radius" className="segments mt-3">
          {zones.steps.map((r) => (
            <button
              key={r}
              type="button"
              className="segments__item num"
              aria-pressed={radius === r}
              onClick={() => pick(r)}
            >
              {r} м
            </button>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-3">
          {[zones.arrive, zones.leave].map((t) => (
            <li key={t} className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-white px-4 py-2.5 shadow-[var(--shadow-card)]">
              <Bell className="size-[1.125rem] text-blue-600" strokeWidth={2} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative order-first mx-auto flex items-end justify-center lg:order-none">
        <div className="absolute top-10 right-[58%] hidden w-[14.5rem] -rotate-6 sm:block" aria-hidden="true">
          <Phone label="" hidden>
            <ZonesScreen />
          </Phone>
        </div>
        <div className="relative w-[16rem] sm:w-[17rem] sm:translate-x-[30%] lg:translate-x-[22%]">
          <Phone label={`${zones.phoneLabel} Сейчас выбран радиус ${radius} м.`}>
            <EditZoneScreen radius={radius} />
          </Phone>
        </div>
      </div>
    </div>
  );
}
