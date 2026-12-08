"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import monograma from "@/assets/fotos/monograma-cf-perola.png";
import { whats } from "@/content/site";
import { IconeWhatsapp } from "./icones";

const links = [
  { href: "#servicos", rotulo: "Serviços" },
  { href: "#eternizacao", rotulo: "Eternização" },
  { href: "#galeria", rotulo: "Galeria" },
  { href: "#sobre", rotulo: "Sobre" },
];

export function Nav() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <header className="cetim fixed inset-x-0 top-0 z-50 border-b border-champanhe/25">
      <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-3 px-4 md:h-16 md:px-[5vw]">
        <a href="#topo" className="flex min-h-11 items-center gap-2.5" aria-label="Clara Flores do Campo, início">
          <Image src={monograma} alt="" className="h-8 w-auto md:h-9" loading="eager" sizes="40px" />
          <span className="whitespace-nowrap font-display text-[1.2rem] leading-none tracking-[0.01em] md:text-[1.35rem]">
            Clara Flores
            <span className="ml-1.5 hidden font-sans text-[0.62rem] uppercase tracking-[0.22em] text-salvia-claro sm:inline">
              do Campo
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.72rem] uppercase tracking-[0.2em] text-perola/80 transition-colors hover:text-champanhe-claro"
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whats()}
          target="_blank"
          rel="noopener"
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-champanhe/60 px-4 text-[0.72rem] uppercase tracking-[0.16em] text-perola transition-colors hover:bg-champanhe hover:text-musgo-950 lg:ml-8"
        >
          <IconeWhatsapp className="size-4" />
          <span className="hidden min-[400px]:inline">Orçamento</span>
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X className="size-6" strokeWidth={1.25} /> : <Menu className="size-6" strokeWidth={1.25} />}
        </button>
      </div>

      <nav
        id="menu-movel"
        aria-label="Principal (celular)"
        className={`cetim overflow-hidden border-t border-champanhe/20 transition-[max-height,visibility] duration-500 ease-(--ease-fita) lg:hidden ${
          aberto ? "visible max-h-96" : "invisible max-h-0"
        }`}
      >
        <ul className="px-4 pb-4 md:px-[5vw]">
          {links.map((l) => (
            <li key={l.href} className="border-b border-perola/10 last:border-0">
              <a
                href={l.href}
                onClick={() => setAberto(false)}
                className="flex min-h-13 items-center gap-3 font-display text-2xl"
              >
                <span className="perola [--p:0.55rem]" aria-hidden />
                {l.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
