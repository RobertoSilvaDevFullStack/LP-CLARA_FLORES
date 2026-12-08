"use client";

import { useEffect, useState } from "react";
import { whats } from "@/content/site";
import { IconeWhatsapp } from "./icones";

/** Celular: WhatsApp sempre a um toque depois do hero; some quando o rodapé (com o CTA grande) aparece. */
export function WhatsFlutuante() {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const rodape = document.getElementById("contato");
    let rodapeVisivel = false;
    const atualizar = () => setMostrar(window.scrollY > window.innerHeight * 0.85 && !rodapeVisivel);
    const io = rodape
      ? new IntersectionObserver(([e]) => {
          rodapeVisivel = e.isIntersecting;
          atualizar();
        })
      : null;
    if (rodape) io!.observe(rodape);
    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();
    return () => {
      window.removeEventListener("scroll", atualizar);
      io?.disconnect();
    };
  }, []);

  return (
    <a
      href={whats()}
      target="_blank"
      rel="noopener"
      aria-label="Pedir orçamento no WhatsApp"
      tabIndex={mostrar ? 0 : -1}
      aria-hidden={!mostrar}
      className={`fita fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full transition-[opacity,translate] duration-500 ease-(--ease-fita) md:hidden ${
        mostrar ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <IconeWhatsapp className="size-6 text-champanhe-claro" />
    </a>
  );
}
