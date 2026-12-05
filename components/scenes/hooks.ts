"use client";

import { useEffect, useRef, type RefObject } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Один раз вызывает onEnter, когда элемент заходит в окно.
 * onMount получает, виден ли элемент уже при загрузке и включено ли сниженное движение:
 * так сцена решает, начинать ли с пустого состояния или сразу показать финал.
 */
export function useSceneStart(
  ref: RefObject<HTMLElement | null>,
  { onMount, onEnter, threshold = 0.35 }: { onMount?: (reduce: boolean) => void; onEnter: () => void; threshold?: number },
) {
  const enter = useRef(onEnter);
  const mount = useRef(onMount);
  useEffect(() => {
    enter.current = onEnter;
    mount.current = onMount;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    mount.current?.(reduce);
    if (reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          enter.current();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

/**
 * Прогресс прокрутки элемента 0…1: от момента, когда его верх у низа окна,
 * до момента, когда он прошёл примерно две трети. Только растёт: каждая
 * часть сцены анимируется один раз. При сниженном движении сразу 1.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      cb.current(1);
      return;
    }
    let max = 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (r.height * 0.75 + vh * 0.25)));
      if (p > max) {
        max = p;
        cb.current(max);
      }
      if (max >= 1) stop();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    cb.current(0);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      stop();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}
