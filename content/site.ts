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
import mapa from "@/assets/fotos/mapa-norte-minas.png";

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
export function whats(mensagem = "Olá, Clara! Vim pelo site e quero um orçamento para o meu casamento.") {
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

/** Provisória: a Clara vai mandar uma versão em resolução maior. Basta trocar o arquivo. */
export const heroFoto: Foto = {
  src: claraNoiva,
  alt: "Clara no dia do próprio casamento, de vestido de renda branca, sorrindo entre arranjos de callas brancas.",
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
  resumo: string;
  texto: string;
  foto: Foto;
  cta: string;
  mensagem: string;
};

export const servicos: Servico[] = [
  {
    id: "decoracao",
    nome: "Decoração do casamento",
    resumo: "Do arco à mesa, cada detalhe",
    texto:
      "Da entrada à coroação, do arco à mesa do bolo: decorações personalizadas para o seu casamento, unindo bom gosto e afeto. Também faço aniversários, formaturas e eventos corporativos.",
    foto: {
      src: featured,
      alt: "Mesa de bolo com parede de folhagem, arranjo grande de flores brancas, coral e amarelo e fitas laranja até o chão.",
      position: "50% 50%",
    },
    cta: "Quero essa decoração",
    mensagem: "Olá, Clara! Quero um orçamento de decoração para o meu casamento.",
  },
  {
    id: "buques",
    nome: "Buquês de noiva",
    resumo: "Noiva, madrinhas e mães",
    texto:
      "Amarrados um a um, para a noiva, as madrinhas e as mães. Cada buquê carrega uma história — e o próximo pode ser o seu.",
    foto: {
      src: workBuques,
      alt: "Noiva com buquê de rosas brancas ao lado do noivo, em frente a arranjos de callas.",
    },
    cta: "Quero o meu buquê",
    mensagem: "Olá, Clara! Quero saber sobre o buquê de noiva para o meu casamento.",
  },
  {
    id: "floricultura",
    nome: "Floricultura ao vivo",
    resumo: "As flores da festa viram lembrança",
    texto:
      "Durante a festa, monto buquês com as flores do seu próprio casamento para entregar aos convidados. Elas não vão para o lixo: viram lembrança afetiva.",
    foto: {
      src: workFloricultura,
      alt: "Duas floristas de avental montando buquês de callas na mesa durante o evento.",
      position: "50% 42%",
    },
    cta: "Quero na minha festa",
    mensagem: "Olá, Clara! Quero saber sobre a floricultura ao vivo para o meu casamento.",
  },
  {
    id: "desidratados",
    nome: "Arranjos desidratados",
    resumo: "Flores que duram anos",
    texto:
      "Flores naturais secas, sem água na composição, que duram no mínimo dois anos. Para decorar a casa nova ou presentear quem esteve com você.",
    foto: {
      src: workDesidratados,
      alt: "Arranjo de flores desidratadas em tons de laranja e creme, em vaso de cerâmica sobre bandeja dourada.",
      position: "50% 55%",
    },
    cta: "Quero um arranjo",
    mensagem: "Olá, Clara! Quero saber sobre os arranjos desidratados.",
  },
  {
    id: "eternizacao",
    nome: "Eternização do buquê",
    resumo: "O buquê vira uma joia",
    texto:
      "Secagem e quadro floral: o seu buquê guardado sob vidro, com a cor e a forma preservadas. Elegante e atemporal.",
    foto: {
      src: workEternizacao,
      alt: "Buquê eternizado em quadro de vidro, em bordô, amarelo e verde, com o medalhão da marca.",
    },
    cta: "Quero eternizar",
    mensagem: "Olá, Clara! Quero eternizar o meu buquê de noiva.",
  },
];

export const eternizacao = {
  antes: { src: diptychA, alt: "Noiva de costas segurando o buquê, com fita de cetim e pingentes de pérola." } satisfies Foto,
  depois: { src: diptychB, alt: "Quadro de vidro com buquê eternizado em tons de creme, com pérolas e o medalhão da marca." } satisfies Foto,
  passos: [
    { titulo: "Secagem", texto: "Retiro toda a água das flores, preservando a cor e a forma." },
    { titulo: "Composição", texto: "As flores são montadas num quadro floral, sob vidro." },
    { titulo: "Para sempre", texto: "O buquê vira uma joia na parede da sua casa." },
  ],
};

export const galeria: Foto[] = [
  { src: car02, alt: "Noiva segurando buquê de girassóis amarelos e rosas brancas." },
  { src: car01, alt: "Buquê de rosas brancas apoiado em uma cadeira branca." },
  { src: car03, alt: "Três arranjos de flores desidratadas vistos de cima, em tons de rosa, amarelo e pêssego." },
  { src: car04, alt: "Mão segurando arranjo de flores desidratadas em tons de rosa e lilás, em cachepô." },
];

export const destaque: Foto[] = [
  { src: featured2, alt: "Mesa de jantar à noite com lanternas de papel, cadeiras escuras e arranjos de flores." },
  { src: featured3, alt: "Área externa à noite com varal de lanternas acesas sobre o espaço do evento." },
];

/**
 * Depoimentos reais, transcritos dos prints que a Clara enviou (dez/2026).
 * Pendente: confirmar com cada noiva a autorização para usar o primeiro nome.
 */
export type Depoimento = {
  /** Trecho literal da mensagem da noiva: só cortes (marcados com "…"), nenhuma palavra trocada. */
  texto: string;
  /** Primeiro nome, só com autorização da noiva. Sem autorização: "Noiva". */
  nome: string;
  /** O que a Clara fez para ela. */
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
  retrato: { src: retrato, alt: "Clara, de camisa branca, segurando um quadro com um buquê eternizado." } satisfies Foto,
  mapa: {
    src: mapa,
    alt: "Mapa do Norte de Minas com Januária, São João da Ponte, Montes Claros, Curvelo, Manga, Capelinha, Almenara e São Francisco marcadas.",
  } satisfies Foto,
  paragrafos: [
    "Sou Clara, natural de São João da Ponte (MG) e engenheira agrônoma. Estou no mercado como designer floral desde 2023, mas a minha paixão por flores vem desde pequena, quando ficava até tarde reorganizando as roseiras da minha mãe no jardim de casa.",
    "Sou apaixonada pelo que faço. Ser designer floral é um prazer — é aqui que me encontro todas as vezes que pego em uma flor. E é como sempre digo: aqui tudo são flores.",
    "Hoje trabalho de casamentos a formaturas, de chás a confraternizações, em Januária e no Norte de Minas. E, para além do dia, ficam os arranjos desidratados e a eternização dos buquês — porque uma memória boa não precisa acabar com a festa.",
  ],
  locais: [
    { rotulo: "Base", valor: "Januária, MG" },
    { rotulo: "Origem", valor: "São João da Ponte, MG" },
    { rotulo: "Região", valor: "Norte de Minas" },
    { rotulo: "Outras cidades", valor: "Sob consulta" },
  ],
};
