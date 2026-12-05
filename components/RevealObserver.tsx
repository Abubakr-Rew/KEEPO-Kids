"use client";

import { useEffect } from "react";

/**
 * Появление при скролле: элементам с data-reveal один раз добавляется .is-in,
 * когда их верх поднимается выше 92% высоты окна. Проверка идёт по прокрутке
 * (раз в кадр), поэтому блоки, проскоченные якорной ссылкой или быстрым
 * скроллом, тоже появляются. Заодно включает «прожектор» на карточках .kk-spot:
 * свет идёт за курсором (только мышь, на тач-устройствах не нужен).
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
      if (!pending.length) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    sweep();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e: PointerEvent) => {
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>(".kk-spot") : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    if (fine) document.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", move);
    };
  }, []);

  return null;
}
