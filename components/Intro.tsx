import Image from "next/image";
import { intro } from "@/content/site";

export function Intro() {
  return (
    <section aria-labelledby="intro-titulo" className="trilho bg-perola py-16 md:py-28">
      <div className="mx-auto grid max-w-[90rem] gap-10 pr-5 pl-10 md:grid-cols-12 md:items-center md:gap-12 md:pr-[5vw] md:pl-[calc(5vw+3.5rem)]">
        <div className="md:col-span-5">
          {/* top automático: o alfinete fica na altura do título, preso no trilho da seção */}
          <span className="alfinete perola mt-3 md:mt-5" aria-hidden />
          <h2
            id="intro-titulo"
            className="font-display text-[clamp(2.1rem,8.6vw,4rem)] leading-[1.02] tracking-[-0.015em] text-musgo-900"
          >
            O seu grande dia merece uma decoração <em className="text-salvia">à altura</em> da sua história.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[1.02rem] text-tinta-suave">
            Decorações personalizadas para casamentos em Januária e no Norte de Minas, unindo bom gosto e afeto. Do
            arco à mesa do bolo, cada detalhe do seu grande dia é cuidado por aqui.
          </p>
          <a
            href="#servicos"
            className="linha mt-6 inline-flex min-h-11 items-center text-[0.78rem] uppercase tracking-[0.2em] text-musgo-700"
          >
            Ver o que eu faço
          </a>
        </div>

        <div className="relative md:col-span-7">
          <div className="veu aspect-[4/5] w-[84%] md:w-[78%]">
            <Image
              src={intro.fotoPrincipal.src}
              alt={intro.fotoPrincipal.alt}
              fill
              sizes="(min-width: 768px) 40vw, 80vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: intro.fotoPrincipal.position }}
            />
          </div>
          <div className="veu absolute right-0 bottom-[-1.5rem] aspect-[4/3] w-[58%] border-[6px] border-perola shadow-[0_18px_40px_-18px_rgb(18_22_14/0.6)] md:bottom-[-2.5rem] md:w-[50%] md:border-8">
            <Image
              src={intro.fotoDetalhe.src}
              alt={intro.fotoDetalhe.alt}
              fill
              sizes="(min-width: 768px) 28vw, 55vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
