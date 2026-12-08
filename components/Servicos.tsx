"use client";

import Image from "next/image";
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
          <div className="md:col-span-6">
            <h2
              id="servicos-titulo"
              className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em]"
            >
              Do arco à mesa, <em className="text-salvia-claro">do buquê ao quadro.</em>
            </h2>
            <p className="mt-5 max-w-[42ch] text-perola/75">
              Cinco formas de ter flores no seu casamento — e algumas que continuam com você depois dele.
            </p>

            <ul className="mt-10 border-t border-perola/15">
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
                          <span className="mt-0.5 block text-[0.72rem] uppercase tracking-[0.18em] text-perola/55">
                            {s.resumo}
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
                          <div className="relative mb-5 aspect-[4/5] max-h-[62svh] w-full overflow-hidden md:hidden">
                            <Image
                              src={s.foto.src}
                              alt={s.foto.alt}
                              fill
                              sizes="90vw"
                              placeholder="blur"
                              className="object-cover"
                              style={{ objectPosition: s.foto.position }}
                            />
                          </div>
                          <p className="max-w-[46ch] text-perola/80">{s.texto}</p>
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

          {/* palco: no desktop a foto acompanha o serviço aberto */}
          <div className="hidden md:col-span-6 md:block">
            <div className="sticky top-24 aspect-[4/5] max-h-[calc(100svh-8rem)] w-full overflow-hidden shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
              {servicos.map((s) => (
                <div key={s.id} className="troca absolute inset-0" data-ativa={s.id === ativo}>
                  <Image
                    src={s.foto.src}
                    alt={s.id === ativo ? s.foto.alt : ""}
                    fill
                    sizes="45vw"
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: s.foto.position }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
