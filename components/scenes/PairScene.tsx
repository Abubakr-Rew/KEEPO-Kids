"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { formats } from "@/content";
import { Phone } from "../app/kit";
import { PairScreen, TrackersScreen } from "../app/screens";
import { prefersReducedMotion, useSceneStart } from "./hooks";

const CODE = formats.code;

/**
 * «Привязка трекера»: цифры кода появляются по одной, затем «Трекер подключён»,
 * и приложение открывает экран «GPS-трекеры» с новым устройством.
 */
export function PairScene() {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [digits, setDigits] = useState(CODE.length);
  const [connected, setConnected] = useState(true);
  const [listed, setListed] = useState(false);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = () => {
    clear();
    setDigits(0);
    setConnected(false);
    setListed(false);
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    for (let i = 1; i <= CODE.length; i++) at(400 + i * 320, () => setDigits(i));
    at(400 + CODE.length * 320 + 500, () => setConnected(true));
    at(400 + CODE.length * 320 + 2000, () => setListed(true));
  };

  useSceneStart(ref, {
    onMount: (reduce) => {
      if (!reduce) {
        setDigits(0);
        setConnected(false);
      }
    },
    onEnter: play,
    threshold: 0.45,
  });

  useEffect(() => clear, []);

  const label = listed
    ? `${formats.phoneLabel} Сейчас открыт экран «GPS-трекеры».`
    : `${formats.phoneLabel} Введено цифр: ${digits} из ${CODE.length}.`;

  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      <div className="w-[16rem] sm:w-[17rem]">
        <Phone label={label}>
          <PairScreen digits={digits} connected={connected} code={CODE} />
          <TrackersScreen className={`scr--push ${listed ? "" : "is-hidden"}`} />
        </Phone>
      </div>
      <button
        type="button"
        onClick={() => (prefersReducedMotion() ? setListed((v) => !v) : play())}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-3 font-semibold text-blue-600 transition-colors hover:text-blue-700"
      >
        <RotateCcw className="size-4" strokeWidth={2} aria-hidden="true" />
        Показать ещё раз
      </button>
    </div>
  );
}
