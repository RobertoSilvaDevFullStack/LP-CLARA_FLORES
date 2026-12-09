"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { servicos, whats } from "@/content/site";
import { IconeWhatsapp } from "./icones";

export function Servicos() {
  const [ativo, setAtivo] = useState(servicos[0].id);

  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="cetim relative py-16 md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 md:px-[5vw]">
        <div className="md:grid md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2
              id="servicos-titulo"
              className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em] md:sticky md:top-28"
            >
              O que <em className="text-salvia-claro">eu faço</em>
            </h2>
          </div>

          <div className="md:col-span-8">
            <ul className="mt-10 border-t border-perola/15 md:mt-0">
              {servicos.map((s) => {
                const aberto = s.id === ativo;
                return (
                  <li key={s.id} className="border-b border-perola/15">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={aberto}
                        aria-controls={`painel-${s.id}`}
                        onClick={() => setAtivo(s.id)}
                        className="flex min-h-16 w-full items-center gap-4 py-4 text-left"
                      >
                        <span className="perola [--p:0.8rem]" data-ativa={aberto} aria-hidden />
                        <span className="flex-1">
                          <span
                            className={`block font-display text-[clamp(1.45rem,5.8vw,2.2rem)] leading-tight transition-colors duration-500 ${
                              aberto ? "text-champanhe-claro italic" : "text-perola"
                            }`}
                          >
                            {s.nome}
                          </span>
                        </span>
                        <Plus
                          aria-hidden
                          strokeWidth={1.25}
                          className={`size-5 shrink-0 text-perola/60 transition-transform duration-500 ${aberto ? "rotate-45" : ""}`}
                        />
                      </button>
                    </h3>
                    <div id={`painel-${s.id}`} className="painel" data-aberto={aberto} role="region" aria-label={s.nome}>
                      <div>
                        <div className="pb-7 pl-[2.05rem]">
                          {s.frase && (
                            <p className="mb-4 max-w-[34ch] font-display text-[clamp(1.2rem,4.6vw,1.6rem)] leading-snug italic text-champanhe-claro">
                              {s.frase}
                            </p>
                          )}
                          {s.texto.map((t) => (
                            <p key={t.slice(0, 24)} className="mb-3 max-w-[52ch] text-[0.97rem] text-perola/80 last:mb-0">
                              {t}
                            </p>
                          ))}
                          <a
                            href={whats(s.mensagem)}
                            target="_blank"
                            rel="noopener"
                            tabIndex={aberto ? 0 : -1}
                            className="mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-perola px-5 text-[0.75rem] uppercase tracking-[0.16em] text-musgo-900 transition-colors hover:bg-champanhe-claro"
                          >
                            <IconeWhatsapp className="size-4" />
                            {s.cta}
                          </a>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
