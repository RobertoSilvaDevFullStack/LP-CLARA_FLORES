import Image from "next/image";
import { sobre } from "@/content/site";

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="trilho bg-perola py-16 md:py-28">
      <div className="mx-auto grid max-w-[90rem] gap-12 pr-5 pl-10 lg:grid-cols-12 lg:gap-14 md:pr-[5vw] md:pl-[calc(5vw+3.5rem)]">
        <div className="lg:col-span-7">
          <span className="alfinete perola mt-3 md:mt-5" aria-hidden />
          <h2
            id="sobre-titulo"
            className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em] text-musgo-900"
          >
            Engenheira agrônoma. <em className="text-salvia">Designer floral.</em>
          </h2>

          {/* mesma distribuição da versão anterior: retrato redondo com o texto contornando */}
          <div className="mt-8 text-tinta-suave after:clear-both after:table after:content-['']">
            <div className="retrato mr-5 mb-2 w-[42vw] max-w-[13.5rem] md:mr-8 md:w-[17rem] md:max-w-none">
              <div className="veu aspect-square overflow-hidden rounded-full ring-1 ring-musgo-900/10 ring-offset-4 ring-offset-perola">
                <Image
                  src={sobre.retrato.src}
                  alt={sobre.retrato.alt}
                  fill
                  sizes="(min-width: 768px) 272px, 42vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            </div>
            {sobre.paragrafos.map((p) => (
              <p key={p.slice(0, 20)} className="mb-4 last:mb-0">
                {p}
              </p>
            ))}
          </div>
          <p className="mt-6 font-script text-[2.4rem] leading-none text-musgo-800">Clara</p>
        </div>

        <aside aria-labelledby="atendo-titulo" className="md:max-w-[36rem] lg:col-span-5 lg:max-w-none lg:pt-4">
          <h3 id="atendo-titulo" className="font-display text-[1.6rem] text-musgo-900">
            Onde atendo
          </h3>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 border-t border-musgo-900/15">
            {sobre.locais.map((l) => (
              <div key={l.rotulo} className="border-b border-musgo-900/15 py-3">
                <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-tinta-suave">{l.rotulo}</dt>
                <dd className="font-display text-[1.15rem] text-musgo-900">{l.valor}</dd>
              </div>
            ))}
          </dl>
          <figure className="mt-6">
            <Image
              src={sobre.mapa.src}
              alt={sobre.mapa.alt}
              sizes="(min-width: 768px) 36vw, 90vw"
              className="h-auto w-full mix-blend-multiply"
            />
            <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.72rem] uppercase tracking-[0.14em] text-tinta-suave">
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-musgo-700" aria-hidden /> Januária, onde estou
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#b6804b]" aria-hidden /> Cidades da região
              </span>
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}
