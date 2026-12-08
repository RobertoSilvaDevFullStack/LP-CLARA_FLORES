import Image from "next/image";
import { eternizacao, whats } from "@/content/site";
import { IconeWhatsapp } from "./icones";

export function Eternizacao() {
  const { antes, depois, passos } = eternizacao;
  return (
    <section id="eternizacao" aria-labelledby="eter-titulo" className="bg-blush py-16 md:py-28">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:grid-cols-12 md:items-center md:gap-12 md:px-[5vw]">
        <div className="grid grid-cols-2 gap-3 md:col-span-6 md:gap-5">
          <figure>
            <div className="veu aspect-[3/4]">
              <Image src={antes.src} alt={antes.alt} fill sizes="(min-width: 768px) 25vw, 46vw" placeholder="blur" className="object-cover" />
            </div>
            <figcaption className="mt-2.5 font-display text-[1.05rem] italic text-musgo-800">No dia</figcaption>
          </figure>
          <figure className="mt-12 md:mt-20">
            <div className="veu aspect-[3/4]">
              <Image src={depois.src} alt={depois.alt} fill sizes="(min-width: 768px) 25vw, 46vw" placeholder="blur" className="object-cover" />
            </div>
            <figcaption className="mt-2.5 font-display text-[1.05rem] italic text-musgo-800">Para sempre</figcaption>
          </figure>
        </div>

        <div className="md:col-span-6 md:pl-6">
          <h2
            id="eter-titulo"
            className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em] text-musgo-900"
          >
            O buquê não precisa acabar com a festa.
          </h2>
          <p className="mt-5 max-w-[46ch] text-tinta-suave">
            A eternização retira toda a água das flores e as deixa secas, preservando a cor e a forma. Depois, elas
            são guardadas em um quadro floral: o seu buquê vira uma joia, elegante e atemporal.
          </p>

          <ol className="mt-8 border-t border-musgo-900/15">
            {passos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[2.25rem_1fr] gap-x-2 border-b border-musgo-900/15 py-4">
                <span className="font-display text-[1.6rem] leading-none text-musgo-700 italic">{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.3rem] leading-tight text-musgo-900">{p.titulo}</h3>
                  <p className="mt-1 text-[0.95rem] text-tinta-suave">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>

          <a
            href={whats("Olá, Clara! Quero eternizar o meu buquê de noiva.")}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-musgo-900 px-6 text-[0.75rem] uppercase tracking-[0.16em] text-perola transition-colors hover:bg-musgo-700"
          >
            <IconeWhatsapp className="size-4 text-champanhe-claro" />
            Quero eternizar o meu buquê
          </a>
        </div>
      </div>
    </section>
  );
}
