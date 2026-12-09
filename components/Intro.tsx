import Image from "next/image";
import { intro } from "@/content/site";

/* foto de fundo com o texto por cima, no mesmo formato do carrossel "Unindo bom gosto e afeto" */
export function Intro() {
  return (
    <section
      aria-labelledby="intro-titulo"
      className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-musgo-950 md:min-h-[100svh]"
    >
      <Image
        src={intro.foto.src}
        alt={intro.foto.alt}
        fill
        sizes="(max-width: 767px) 260vw, 100vw"
        placeholder="blur"
        className="-z-20 object-cover"
        style={{ objectPosition: intro.foto.position }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_22_14/0.94)_0%,rgb(18_22_14/0.74)_38%,rgb(18_22_14/0)_72%)]"
      />

      <div className="mx-auto w-full max-w-[90rem] px-5 pb-10 text-perola md:px-[5vw] md:pb-16">
        <h2
          id="intro-titulo"
          className="max-w-[18ch] font-display text-[clamp(2.1rem,8.6vw,4.5rem)] leading-[1.02] tracking-[-0.015em]"
        >
          Cada flor conta uma história, <em className="text-salvia-claro">cada evento eterniza um momento.</em>
        </h2>
        <a
          href="#servicos"
          className="linha mt-6 inline-flex min-h-11 items-center text-[0.78rem] uppercase tracking-[0.2em] text-perola/90"
        >
          Ver o que eu faço
        </a>
      </div>
    </section>
  );
}
