import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Servicos } from "@/components/Servicos";
import { Eternizacao } from "@/components/Eternizacao";
import { Galeria } from "@/components/Galeria";
import { Destaque } from "@/components/Destaque";
import { Depoimentos } from "@/components/Depoimentos";
import { Sobre } from "@/components/Sobre";
import { Rodape } from "@/components/Rodape";
import { WhatsFlutuante } from "@/components/WhatsFlutuante";

export default function Home() {
  return (
    <>
      <a
        href="#servicos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-perola focus:px-4 focus:py-3 focus:text-musgo-900"
      >
        Ir para os serviços
      </a>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Servicos />
        <Eternizacao />
        <Galeria />
        <Destaque />
        <Depoimentos />
        <Sobre />
      </main>
      <Rodape />
      <WhatsFlutuante />
    </>
  );
}
