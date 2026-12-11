"use client";

import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (prefersReduced || !("IntersectionObserver" in window)) {
      for (const el of reveals) el.classList.add("is-in");
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );
      for (const el of reveals) io.observe(el);

      // Cursor spotlight on .spot cards + subtle magnetic pull on [data-magnetic]
      const onMove = (e: MouseEvent) => {
        const target = (e.target as HTMLElement | null)?.closest?.(".spot") as HTMLElement | null;
        if (target) {
          const rect = target.getBoundingClientRect();
          target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          target.style.setProperty("--my", `${e.clientY - rect.top}px`);
        }
      };

      const magnetics = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
      const magHandlers: Array<{ el: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }> = [];
      if (window.matchMedia("(hover: hover)").matches) {
        for (const el of magnetics) {
          const move = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          };
          const leave = () => {
            el.style.transform = "translate3d(0, 0, 0)";
          };
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          magHandlers.push({ el, move, leave });
        }
      }

      document.addEventListener("mousemove", onMove, { passive: true });
      return () => {
        io.disconnect();
        document.removeEventListener("mousemove", onMove);
        for (const h of magHandlers) {
          h.el.removeEventListener("mousemove", h.move);
          h.el.removeEventListener("mouseleave", h.leave);
        }
      };
    }
  }, []);

  return null;
}
