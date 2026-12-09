import Image from "next/image";
import { sobre } from "@/content/site";

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="trilho bg-perola py-16 md:py-28">
      <div className="mx-auto max-w-[90rem] pr-5 pl-10 md:pr-[5vw] md:pl-[calc(5vw+3.5rem)]">
        <div className="max-w-[52rem]">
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
          <p className="mt-6 font-script text-[2.4rem] leading-none text-musgo-800">Clarice</p>
        </div>

      </div>
    </section>
  );
}
