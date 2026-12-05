"use client";

import { useRef } from "react";
import { marquee } from "@/content";
import { WaveDivider } from "../Wave";

/**
 * Наклонная лента под первым экраном. Две одинаковые копии списка,
 * дорожка уезжает на −50%, поэтому стык не виден. При наведении лента
 * замедляется. Слова повторяют факты со страницы, поэтому лента скрыта
 * от скринридеров.
 */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  const rate = (r: number) => {
    track.current?.getAnimations().forEach((a) => {
      a.playbackRate = r;
    });
  };

  const list = (copy: number) => (
    <ul className="kk-marquee__list" key={copy}>
      {marquee.map((m) => (
        <li key={m} className="kk-marquee__item">
          {m}
          <span className="kk-marquee__sep" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-x-clip pt-2 pb-10 sm:pb-14" aria-hidden="true">
      <WaveDivider side="top" className="text-paper" />
      <div className="kk-marquee" onPointerEnter={() => rate(0.3)} onPointerLeave={() => rate(1)}>
        <div ref={track} className="kk-marquee__track">
          {list(0)}
          {list(1)}
        </div>
      </div>
    </div>
  );
}
