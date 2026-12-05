"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { formats } from "@/content";
import { Phone } from "../app/kit";
import { PairCodeScreen } from "../app/screens";
import { useSceneStart } from "./hooks";

const CODE = formats.code;

/**
 * «Привязка трекера»: крупные цифры кода появляются по одной, затем из экрана
 * выпрыгивает карточка «Трекер подключён».
 */
export function PairScene() {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [digits, setDigits] = useState(CODE.length);
  const [connected, setConnected] = useState(true);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = () => {
    clear();
    setDigits(0);
    setConnected(false);
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    for (let i = 1; i <= CODE.length; i++) at(400 + i * 320, () => setDigits(i));
    at(400 + CODE.length * 320 + 500, () => setConnected(true));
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

  const label = connected
    ? `${formats.phoneLabel} ${formats.connected}.`
    : `${formats.phoneLabel} Введено цифр: ${digits} из ${CODE.length}.`;

  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      <div className="relative w-[15rem] sm:w-[16.5rem]">
        <Phone label={label}>
          <PairCodeScreen digits={digits} code={CODE} />
        </Phone>
        <div
          className={`pop-card absolute bottom-[14%] left-1/2 w-[18.5rem] -translate-x-1/2 transition-[opacity,transform] duration-500 sm:right-[62%] sm:left-auto sm:translate-x-0 ${
            connected ? "opacity-100" : "translate-y-3 opacity-0"
          }`}
          aria-hidden="true"
        >
          <span className="icon-tile bg-mint text-green">
            <Check className="size-5" strokeWidth={2.4} />
          </span>
          <span className="min-w-0">
            <span className="block font-semibold text-green">{formats.connected}</span>
            <span className="block text-ink-soft">{formats.connectedText}</span>
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={play}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-3 font-semibold text-blue-600 transition-colors hover:text-blue-700"
      >
        <RotateCcw className="size-4" strokeWidth={2} aria-hidden="true" />
        Показать ещё раз
      </button>
    </div>
  );
}
