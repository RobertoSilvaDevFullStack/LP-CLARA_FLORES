"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { destaque } from "@/content/site";

export function Destaque() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visivel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % destaque.length), 6000);
    return () => clearInterval(t);
  }, [visivel, i]);

  return (
    <section
      ref={ref}
      aria-labelledby="destaque-titulo"
      aria-roledescription="carrossel"
      className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-musgo-950 md:min-h-[100svh]"
    >
      <div className="absolute inset-0 -z-20">
      {destaque.map((f, k) => (
        <div key={f.alt} className="troca absolute inset-0" data-ativa={k === i} aria-hidden={k !== i}>
          <Image
            src={f.src}
            alt={f.alt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover"
            style={{ objectPosition: f.position ?? "50% 55%" }}
          />
        </div>
      ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_22_14/0.9)_0%,rgb(18_22_14/0.45)_40%,rgb(18_22_14/0)_70%)]"
      />

      <div className="mx-auto w-full max-w-[90rem] px-5 pb-10 text-perola md:px-[5vw] md:pb-16">
        <h2
          id="destaque-titulo"
          className="font-display text-[clamp(2.6rem,11vw,6rem)] leading-[0.95] tracking-[-0.02em] italic"
        >
          Unindo bom gosto e afeto.
        </h2>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-[40ch] text-perola/80">
            Casamentos à noite, sob lanternas e varais de luz, em Januária e região. Cada detalhe cuidado por aqui.
          </p>
          <div className="-mx-3 flex" role="group" aria-label="Escolher foto">
            {destaque.map((f, k) => (
              <button
                key={f.alt}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Foto ${k + 1} de ${destaque.length}`}
                aria-current={k === i}
                className="inline-flex size-11 items-center justify-center"
              >
                <span className="perola [--p:0.7rem]" data-ativa={k === i} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
