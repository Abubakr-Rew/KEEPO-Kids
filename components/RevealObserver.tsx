"use client";

import { useEffect } from "react";

/**
 * Появление при скролле: элементам с data-reveal один раз добавляется .is-in,
 * когда их верх поднимается выше 92% высоты окна. Проверка идёт по прокрутке
 * (раз в кадр), поэтому блоки, проскоченные якорной ссылкой или быстрым
 * скроллом, тоже появляются. Без JS и при reduced motion всё видно сразу (motion.css).
 */
export function RevealObserver() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const line = window.innerHeight * 0.92;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.classList.add("is-in");
          return false;
        }
        return true;
      });
      if (!pending.length) stop();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    sweep();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      stop();
    };
  }, []);

  return null;
}
