import { depoimentoDestaque, depoimentos, type Depoimento } from "@/content/site";

function Assinatura({ d }: { d: Depoimento }) {
  return (
    <figcaption className="mt-5 text-[0.78rem] uppercase tracking-[0.18em] text-perola/75">
      {d.nome}
      {d.quando && <span className="text-perola/50"> · {d.quando}</span>}
    </figcaption>
  );
}

export function Depoimentos() {
  const d = depoimentoDestaque;

  return (
    <section aria-labelledby="depo-titulo" className="cetim py-16 md:py-28">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 md:px-[5vw] lg:grid-cols-12 lg:items-end lg:gap-16">
        <h2
          id="depo-titulo"
          className="max-w-[22ch] font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em] lg:col-span-5"
        >
          Depoimentos <em className="text-salvia-claro">de quem contratou o nosso trabalho</em>
        </h2>

        <figure className="border-l border-champanhe/60 pl-5 md:pl-8 lg:col-span-7">
          <p className="text-[0.72rem] uppercase tracking-[0.2em] text-champanhe-claro">{d.servico}</p>
          <blockquote className="mt-4 font-display text-[clamp(1.5rem,5.6vw,2.4rem)] leading-[1.2] italic text-perola">
            “{d.texto}”
          </blockquote>
          <Assinatura d={d} />
        </figure>
      </div>

      <ul
        className="trilho-x mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-auto md:mt-20 md:grid md:max-w-[90rem] md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:overflow-visible md:px-[5vw] lg:grid-cols-3"
        aria-label="Mais depoimentos"
      >
        {depoimentos.map((dep) => (
          <li key={dep.texto} className="w-[84%] shrink-0 snap-start md:w-auto">
            <figure className="flex h-full flex-col border-t border-champanhe/40 pt-6">
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-champanhe-claro">{dep.servico}</p>
              <blockquote className="mt-3 font-display text-[1.3rem] leading-snug italic text-perola">
                “{dep.texto}”
              </blockquote>
              <Assinatura d={dep} />
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-4 px-5 text-[0.72rem] uppercase tracking-[0.18em] text-perola/55 md:hidden" aria-hidden>
        Deslize para ler mais →
      </p>
    </section>
  );
}
