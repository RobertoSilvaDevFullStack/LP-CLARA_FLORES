import type { StaticImageData } from "next/image";

import claraNoiva from "@/assets/fotos/clara-noiva.jpg";
import featured from "@/assets/fotos/featured.jpg";
import featured2 from "@/assets/fotos/featured-2.jpg";
import featured3 from "@/assets/fotos/featured-3.jpg";
import featured4 from "@/assets/fotos/featured-4.jpg";
import car01 from "@/assets/fotos/car-01.jpg";
import car02 from "@/assets/fotos/car-02.jpg";
import car03 from "@/assets/fotos/car-03.jpg";
import car04 from "@/assets/fotos/car-04.jpg";
import diptychA from "@/assets/fotos/diptych-a.jpg";
import diptychB from "@/assets/fotos/diptych-b.jpg";
import workBuques from "@/assets/fotos/work-buques.jpg";
import workDecoracoes from "@/assets/fotos/work-decoracoes.jpg";
import workDesidratados from "@/assets/fotos/work-desidratados.jpg";
import workEternizacao from "@/assets/fotos/work-eternizacao.jpg";
import workFloricultura from "@/assets/fotos/work-floricultura.jpg";
import retrato from "@/assets/fotos/portrait-circle.jpg";

/** Domínio final: defina NEXT_PUBLIC_SITE_URL no Coolify (ex.: https://seudominio.com.br). */
export const siteUrl = normalizarUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

/** Aceita "claraflores.com.br", "https://claraflores.com.br/" etc. e devolve "https://claraflores.com.br". */
export function normalizarUrl(valor: string) {
  const v = valor.trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export type Foto ={ src: StaticImageData; alt: string; position?: string };

export const contato = {
  whatsappNumero: "5538999925865",
  whatsappVisivel: "(38) 99992-5865",
  instagram: "clarafloresdc",
  email: "clarecomercial75@yahoo.com",
  horario: "Atendimento de segunda a sábado",
};

/** Link do WhatsApp com mensagem já escrita (a noiva só toca em enviar). */
export function whats(mensagem = "Olá, Clarice! Vim pelo site e quero um orçamento.") {
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

/** Provisória: a Clarice vai mandar uma versão em resolução maior. Basta trocar o arquivo. */
export const heroFoto: Foto = {
  src: claraNoiva,
  alt: "Clarice no dia do próprio casamento, de vestido de renda branca, sorrindo entre arranjos de callas brancas.",
  position: "50% 30%",
};

export const intro = {
  fotoPrincipal: {
    src: workDecoracoes,
    alt: "Mesa de casamento ao ar livre à noite, com arranjo alto de callas, taças e varais de luz.",
    position: "50% 60%",
  } satisfies Foto,
  fotoDetalhe: {
    src: featured4,
    alt: "Mesa redonda com jarra de callas brancas sobre a grama, à luz das lanternas.",
  } satisfies Foto,
};

export type Servico = {
  id: string;
  nome: string;
  /** Frase de destaque, escrita pela Clarice. */
  frase?: string;
  /** Texto explicativo, nas palavras dela (só revisão de digitação). */
  texto: string[];
  cta: string;
  mensagem: string;
};

/** Ordem e textos enviados pela Clarice em 09/12/2026. */
export const servicos: Servico[] = [
  {
    id: "decoracao",
    nome: "Decoração para eventos",
    frase: "O seu grande dia merece uma decoração à altura da sua história.",
    texto: [
      "Aqui na Clara Flores do Campo, cuidamos de cada detalhe do seu grande dia. Atuamos no mercado desde 2023 com decorações personalizadas para casamentos, aniversários e eventos corporativos, unindo bom gosto e elegância.",
      "Quer transformar o seu evento em uma experiência única? Clique no botão abaixo e solicite o seu orçamento. Será um prazer te atender!",
    ],
    cta: "Quero essa decoração",
    mensagem: "Olá, Clarice! Quero um orçamento de decoração para o meu evento.",
  },
  {
    id: "floricultura",
    nome: "Floricultura ao vivo",
    frase: "Mais do que flores, oferecemos amor, delicadeza e momentos especiais em cada criação.",
    texto: [
      "A floricultura ao vivo é uma forma de reaproveitar as flores do seu próprio evento para montar buquês e entregar aos seus convidados. Assim, as flores não são jogadas fora e viram uma lembrança afetiva.",
      "Montamos os buquês na hora do seu evento, e o seu convidado pode acompanhar de pertinho como tudo é feito.",
    ],
    cta: "Quero na minha festa",
    mensagem: "Olá, Clarice! Quero saber sobre a floricultura ao vivo para o meu evento.",
  },
  {
    id: "buques",
    nome: "Buquês para noiva",
    frase: "Cada buquê que sai daqui carrega uma história, e o próximo pode ser o seu.",
    texto: ["Buquês amarrados um a um, feitos para a noiva."],
    cta: "Quero o meu buquê",
    mensagem: "Olá, Clarice! Quero saber sobre o buquê de noiva para o meu casamento.",
  },
  {
    id: "desidratados",
    nome: "Arranjos naturais desidratados",
    texto: [
      "As flores naturais desidratadas, ou flores secas, são flores naturais que não têm água em sua composição. Seguindo as recomendações que passo, o seu arranjo pode ter durabilidade mínima de dois anos.",
      "Fala se não é uma ideia legal? Além de naturais, elas deixam o seu ambiente ainda mais harmônico, e por muitos anos.",
    ],
    cta: "Quero um arranjo",
    mensagem: "Olá, Clarice! Quero saber sobre os arranjos desidratados.",
  },
  {
    id: "eternizacao",
    nome: "Eternização de buquês",
    frase: "Um pedacinho do seu grande dia pode virar memória, e você poderá guardá-lo para sempre.",
    texto: [
      "A eternização do seu buquê é uma técnica que consiste em retirar toda a água presente nas flores e deixá-las sequinhas, preservando sua cor e formato.",
      "Após todo o processo, elas são guardadas em um quadro floral, transformando o seu buquê em uma joia, ainda mais elegante e atemporal.",
    ],
    cta: "Quero eternizar",
    mensagem: "Olá, Clarice! Quero eternizar o meu buquê de noiva.",
  },
];

/** Portfólio: fotos de todos os trabalhos, misturadas, sem destacar um serviço. Trocar pelas fotos que a Clarice enviar. */
export const portfolio: Foto[] = [
  { src: featured, alt: "Mesa de bolo com parede de folhagem, arranjo grande de flores brancas, coral e amarelo e fitas laranja até o chão." },
  { src: car02, alt: "Noiva segurando buquê de girassóis amarelos e rosas brancas." },
  { src: workEternizacao, alt: "Buquê eternizado em quadro de vidro, em bordô, amarelo e verde, com o medalhão da marca." },
  { src: workFloricultura, alt: "Duas floristas de avental montando buquês de callas na mesa durante o evento." },
  { src: car03, alt: "Três arranjos de flores desidratadas vistos de cima, em tons de rosa, amarelo e pêssego." },
  { src: workBuques, alt: "Noiva com buquê de rosas brancas ao lado do noivo, em frente a arranjos de callas." },
  { src: diptychA, alt: "Noiva de costas segurando o buquê, com fita de cetim e pingentes de pérola." },
  { src: workDesidratados, alt: "Arranjo de flores desidratadas em tons de laranja e creme, em vaso de cerâmica sobre bandeja dourada." },
  { src: car01, alt: "Buquê de rosas brancas apoiado em uma cadeira branca." },
  { src: diptychB, alt: "Quadro de vidro com buquê eternizado em tons de creme, com pérolas e o medalhão da marca." },
  { src: car04, alt: "Mão segurando arranjo de flores desidratadas em tons de rosa e lilás, em cachepô." },
];

export const destaque: Foto[] = [
  { src: featured2, alt: "Mesa de jantar à noite com lanternas de papel, cadeiras escuras e arranjos de flores." },
  { src: featured3, alt: "Área externa à noite com varal de lanternas acesas sobre o espaço do evento." },
];

/**
 * Depoimentos reais, transcritos dos prints que a Clarice enviou (dez/2026).
 * Pendente: confirmar com cada noiva a autorização para usar o primeiro nome.
 */
export type Depoimento = {
  /** Trecho literal da mensagem da noiva: só cortes (marcados com "…"), nenhuma palavra trocada. */
  texto: string;
  /** Primeiro nome, só com autorização da noiva. Sem autorização: "Noiva". */
  nome: string;
  /** O que a Clarice fez para ela. */
  servico: string;
  quando?: string;
};

/** Depoimento em destaque: fala do atendimento, o que a noiva mais teme. */
export const depoimentoDestaque: Depoimento = {
  texto:
    "Seu trabalho é impecável, mas o que me encantou mais ainda foi a forma com que você lida com seus clientes, uma doçura e calma que a gente precisa durante o processo da organização de um casamento.",
  nome: "Yara",
  servico: "Buquê e lapelas",
  quando: "julho de 2026",
};

export const depoimentos: Depoimento[] = [
  {
    texto:
      "A decoração ficou exatamente como eu sonhava: delicada, elegante e atemporal. E o meu buquê… ficou muito além do que eu esperava!",
    nome: "Maria Luiza e William",
    servico: "Decoração da igreja e buquê",
    quando: "julho de 2026",
  },
  {
    texto: "Confiamos 100% em você desde o início, e você conseguiu entregar muito mais do que imaginávamos.",
    nome: "Giovanna",
    servico: "Buquê",
    quando: "agosto de 2026",
  },
  {
    texto:
      "Você esteve presente em dois momentos tão importantes para mim, fazendo o meu buquê do civil e também o buquê do religioso… E ver você fazendo a floricultura ao vivo no dia do casamento foi simplesmente maravilhoso!",
    nome: "Laís",
    servico: "Buquê do civil e do religioso",
  },
  {
    texto: "Você superou todas as nossas expectativas. Amamos absolutamente tudo! Ficou ainda mais lindo do que sonhamos.",
    nome: "Tamires",
    servico: "Decoração",
    quando: "julho de 2026",
  },
  {
    texto:
      "O meu buquê estava simplesmente impecável, exatamente como eu sonhei, mas você foi muito além: preparou também os delicados buquês das minhas daminhas, as lapelas do noivo e dos padrinhos.",
    nome: "Noiva",
    servico: "Buquê, daminhas e lapelas",
  },
  {
    texto:
      "Nosso agradecimento especial pelo buquê e pelos bottons maravilhosos do casamento! Cada detalhe foi feito com tanto carinho e ficou simplesmente perfeito.",
    nome: "Rayane",
    servico: "Buquê e bottons",
  },
];

export const sobre = {
  retrato: { src: retrato, alt: "Clarice, de camisa branca, segurando um quadro com um buquê eternizado." } satisfies Foto,
  paragrafos: [
    "Sou Clarice, natural de São João da Ponte (MG) e engenheira agrônoma. Estou no mercado como designer floral desde 2023, mas a minha paixão por flores vem desde pequena, quando ficava até tarde da noite regando as roseiras de mamãe no jardim de casa.",
    "Sou apaixonada pelo que faço. Ser designer floral é um prazer — é aqui que me encontro todas as vezes que pego em uma flor. E é como sempre digo: aqui tudo são flores!",
  ],
};
