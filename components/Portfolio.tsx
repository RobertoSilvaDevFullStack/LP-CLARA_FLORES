import Image from "next/image";
import { contato, portfolio } from "@/content/site";
import { IconeInstagram } from "./icones";

/* portfólio: todos os trabalhos misturados, cada foto na proporção original (colunas tipo mural) */
export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-titulo" className="bg-musgo-950 pt-16 pb-2 text-perola md:pt-28">
      <div className="mx-auto max-w-[90rem] px-5 md:px-[5vw]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2
            id="portfolio-titulo"
            className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em]"
          >
            Conheça o meu <em className="text-salvia-claro">portfólio</em>
          </h2>
          <a
            href={`https://instagram.com/${contato.instagram}`}
            target="_blank"
            rel="noopener"
            className="linha mb-2 inline-flex min-h-11 items-center gap-2 text-[0.78rem] uppercase tracking-[0.18em] text-perola/80"
          >
            <IconeInstagram className="size-4" />
            Mais no @{contato.instagram}
          </a>
        </div>
      </div>

      <div className="mt-8 columns-2 gap-1.5 px-1.5 md:mt-12 md:columns-3 md:gap-2 md:px-2">
        {portfolio.map((f) => (
          <div key={f.alt} className="veu mb-1.5 break-inside-avoid md:mb-2">
            <Image
              src={f.src}
              alt={f.alt}
              sizes="(min-width: 768px) 33vw, 50vw"
              placeholder="blur"
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
