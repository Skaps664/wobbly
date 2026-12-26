"use client";
import { useEffect } from "react";

/** Points every character's eyes at the mouse. One listener for the whole page. */
export function Look() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0, x = 0, y = 0;
    const aim = () => {
      frame = 0;
      const seen = [...document.querySelectorAll<SVGElement>("svg[data-look]")].map((el) => ({ el, box: el.getBoundingClientRect() }));
      for (const { el, box } of seen) {
        if (box.bottom < 0 || box.top > innerHeight) continue;
        const dx = x - (box.left + box.width / 2), dy = y - (box.top + box.height * 0.55);
        const far = Math.max(Math.hypot(dx, dy), box.width * 0.5, 1);
        el.style.setProperty("--gx", (dx / far).toFixed(2));
        el.style.setProperty("--gy", (dy / far).toFixed(2));
      }
    };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; frame ||= requestAnimationFrame(aim); };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);
  return null;
}
