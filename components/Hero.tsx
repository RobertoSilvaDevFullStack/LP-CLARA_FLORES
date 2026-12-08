import Image from "next/image";
import { heroFoto, whats } from "@/content/site";
import { IconeWhatsapp } from "./icones";

export function Hero() {
  return (
    <section
      id="topo"
      className="cetim relative isolate flex flex-col overflow-hidden pt-[5.5rem] md:pt-28 lg:min-h-[100svh] lg:justify-center lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-5 md:px-[5vw] lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-champanhe-claro">
            Januária · Norte de Minas
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.6rem,18vw,8rem)] leading-[0.86] font-normal tracking-[-0.025em]">
            Clara Flores
          </h1>
          <p className="mt-4 max-w-[18ch] font-display text-[clamp(1.6rem,6.6vw,3rem)] leading-[1.08] italic text-salvia-claro">
            Designer floral para casamentos
          </p>
          <p className="mt-6 max-w-[40ch] text-[1rem] leading-relaxed text-perola/80 md:text-[1.1rem]">
            Decoração, buquês e flores que ficam depois da festa. Januária e Norte de Minas.
          </p>
        </div>

        <figure className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-h-[40svh] w-full overflow-hidden shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)] md:max-h-[46svh] md:max-w-[30rem] md:outline md:outline-1 md:outline-offset-[12px] md:outline-champanhe/35 lg:aspect-[3/4] lg:max-h-[calc(100svh-11rem)] lg:max-w-none">
            <Image
              src={heroFoto.src}
              alt={heroFoto.alt}
              fill
              preload
              quality={80}
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 30rem, 100vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: heroFoto.position }}
            />
          </div>
        </figure>
      </div>

      {/* a fita de cetim cruza a base do hero e carrega o pedido de orçamento */}
      <div className="relative -mt-8 pb-10 md:-mt-10 lg:mt-0 lg:pb-0">
        <div className="fita relative -left-[8%] w-[116%] -rotate-[3.5deg] md:-rotate-[2.5deg]">
          <a
            href={whats()}
            target="_blank"
            rel="noopener"
            className="group mx-auto flex min-h-16 max-w-[90rem] items-center gap-3 px-[calc(8%+1.25rem)] md:min-h-[4.5rem] md:px-[calc(8%+5vw)]"
          >
            <span className="perola [--p:0.9rem]" data-ativa="true" aria-hidden />
            <IconeWhatsapp className="size-[1.1rem] text-champanhe-claro" />
            <span className="text-[0.8rem] uppercase tracking-[0.2em] md:text-[0.85rem]">
              Pedir orçamento <span className="hidden min-[380px]:inline">no WhatsApp</span>
            </span>
            <span
              aria-hidden
              className="ml-2 hidden h-px w-16 bg-champanhe/70 transition-[width] duration-500 ease-(--ease-fita) group-hover:w-28 sm:block"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
