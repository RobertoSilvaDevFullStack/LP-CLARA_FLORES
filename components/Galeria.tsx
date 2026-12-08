import Image from "next/image";
import { contato, galeria } from "@/content/site";
import { IconeInstagram } from "./icones";

/* mosaico: no celular, grande / duas lado a lado / grande; no desktop, 12 colunas */
const forma = [
  "col-span-2 aspect-[3/2] md:col-span-7 md:row-span-2 md:aspect-auto",
  "aspect-[3/4] md:col-span-5 md:aspect-[16/10]",
  "aspect-[3/4] md:col-span-5 md:aspect-[16/10]",
  "col-span-2 aspect-[3/2] md:col-span-12 md:aspect-[21/8]",
];

export function Galeria() {
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-perola pt-14 pb-2 md:pt-24">
      <div className="mx-auto max-w-[90rem] px-5 md:px-[5vw]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2
            id="galeria-titulo"
            className="font-script text-[clamp(3.2rem,14vw,7rem)] leading-[0.95] text-musgo-800"
          >
            Aqui tudo são flores!
          </h2>
          <a
            href={`https://instagram.com/${contato.instagram}`}
            target="_blank"
            rel="noopener"
            className="linha mb-2 inline-flex min-h-11 items-center gap-2 text-[0.78rem] uppercase tracking-[0.18em] text-musgo-700"
          >
            <IconeInstagram className="size-4" />
            Mais no @{contato.instagram}
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-1.5 px-1.5 md:mt-10 md:grid-cols-12 md:gap-2 md:px-2">
        {galeria.map((f, i) => (
          <div key={f.alt} className={`veu ${forma[i]}`}>
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes={i === 0 || i === 3 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 40vw, 50vw"}
              placeholder="blur"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
