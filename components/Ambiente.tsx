"use client";

import { useEffect } from "react";

/**
 * Comportamentos globais, sem marcação:
 * 1. brilho do cetim (--sheen) acompanha a rolagem;
 * 2. o véu de tule sobe quando cada foto entra na tela.
 */
export function Ambiente() {
  useEffect(() => {
    const root = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    const brilho = () => {
      frame = 0;
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      // o brilho percorre o tecido algumas vezes ao longo da página
      const t = ((window.scrollY / max) * 3.2) % 1;
      root.style.setProperty("--sheen", (t * 140 - 20).toFixed(1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(brilho);
    };
    if (!reduzido) {
      brilho();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const veus = Array.from(document.querySelectorAll<HTMLElement>(".veu"));
    let io: IntersectionObserver | null = null;
    if (reduzido || !("IntersectionObserver" in window)) {
      veus.forEach((v) => v.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
      );
      veus.forEach((v) => io!.observe(v));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
    };
  }, []);

  return null;
}
