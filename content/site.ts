import type { StaticImageData } from "next/image";

import claraNoiva from "@/assets/fotos/clara-noiva.jpg";
import retrato from "@/assets/fotos/portrait-circle.jpg";
import decoracaoMesaBolo from "@/assets/fotos/decoracao-mesa-bolo.jpg";
import buqueCravosMesa from "@/assets/fotos/buque-cravos-mesa.jpg";
import mesaOndulada from "@/assets/fotos/mesa-ondulada-arvore.jpg";
import noiteMesasLanternas from "@/assets/fotos/noite-mesas-lanternas.jpg";
import altarCortinasCallas from "@/assets/fotos/altar-cortinas-callas.jpg";
import mesaDoces from "@/assets/fotos/mesa-doces-flores.jpg";
import quadroBuqueClaro from "@/assets/fotos/quadro-buque-claro.jpg";
import arranjoVaso from "@/assets/fotos/arranjo-desidratado-vaso.jpg";
import quadroBuqueEscuro from "@/assets/fotos/quadro-buque-escuro.jpg";
import arranjoMao from "@/assets/fotos/arranjo-desidratado-mao.jpg";
import noivaVestidoAzulado from "@/assets/fotos/noiva-vestido-azulado.jpg";
import noivaBuqueBranco from "@/assets/fotos/noiva-buque-branco.jpg";
import noivaCostasCallas from "@/assets/fotos/noiva-costas-callas.jpg";
import callasNoVaso from "@/assets/fotos/callas-no-vaso.jpg";
import igrejaCorredorCallas from "@/assets/fotos/igreja-corredor-callas.jpg";
import igrejaNoivaAltar from "@/assets/fotos/igreja-noiva-altar.jpg";
import noivaPretoEBranco from "@/assets/fotos/noiva-preto-e-branco.jpg";
import mesaRedondaCallas from "@/assets/fotos/mesa-redonda-callas.jpg";
import banquetePalco from "@/assets/fotos/banquete-palco-musica.jpg";
import casalBuqueNoite from "@/assets/fotos/casal-buque-noite.jpg";
import noivaPerfilBuqueAzul from "@/assets/fotos/noiva-perfil-buque-azul.jpg";
import noivaGirassois from "@/assets/fotos/noiva-girassois.jpg";
import arranjoRosaAmareloMao from "@/assets/fotos/arranjo-rosa-amarelo-mao.jpg";
import tresArranjos from "@/assets/fotos/tres-arranjos-desidratados.jpg";
import arranjoVasoRosa from "@/assets/fotos/arranjo-desidratado-vaso-rosa.jpg";
import quadroBuqueRosas from "@/assets/fotos/quadro-buque-rosas-brancas.jpg";
import floriculturaAventais from "@/assets/fotos/floricultura-aventais.jpg";
import avental from "@/assets/fotos/avental-logo-buque.jpg";
import velasIgreja from "@/assets/fotos/velas-corredor-igreja.jpg";
import casalBuqueAzul from "@/assets/fotos/casal-buque-azul.jpg";
import floresDetalhe from "@/assets/fotos/flores-coloridas-detalhe.jpg";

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
  email: "claricecorreia75@yahoo.com",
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
  foto: {
    src: mesaRedondaCallas,
    alt: "Mesa redonda com toalha clara, taças e vaso de callas brancas, em festa ao ar livre com varal de luzes.",
    position: "50% 60%",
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
      "Reaproveitamos as flores do seu próprio evento para montar mini buquês e entregar aos seus convidados na saída. Nada vai para o lixo: cada convidado leva para casa um pedacinho do seu dia, uma lembrança afetiva.",
      "Montamos os buquês na hora, durante o evento, e o seu convidado pode acompanhar de pertinho como tudo é feito.",
    ],
    cta: "Quero na minha festa",
    mensagem: "Olá, Clarice! Quero saber sobre a floricultura ao vivo para o meu evento.",
  },
  {
    id: "buques",
    nome: "Buquês para noiva",
    frase: "Cada buquê que sai daqui carrega uma história, e o próximo pode ser o seu.",
    texto: [
      "Do buquê da noiva ao das daminhas, passando pelas lapelas do noivo e dos padrinhos: cada peça é amarrada um a um, pensada para o seu dia.",
      "Quer um buquê para o civil e outro para o religioso? É só contar como você sonha o seu.",
    ],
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

/** Portfólio: fotos de todos os trabalhos, misturadas, sem destacar um serviço. */
export const portfolio: Foto[] = [
  { src: mesaDoces, alt: "Mesa de doces e salgados sobre madeira, cercada por flores laranja, amarelas e rosa." },
  { src: quadroBuqueClaro, alt: "Buquê eternizado em quadro com moldura de vidro, em tons de creme, com o medalhão da marca." },
  { src: casalBuqueNoite, alt: "Noiva de renda e véu com buquê de cravos brancos, ao lado do noivo, diante da mesa do bolo com callas." },
  { src: arranjoMao, alt: "Mão segurando arranjo de flores desidratadas em tons de laranja e azul, em cachepô." },
  { src: noivaCostasCallas, alt: "Noiva de costas, com véu longo, diante de uma mesa de vidro com callas brancas." },
  { src: tresArranjos, alt: "Três arranjos de flores desidratadas em vasos brancos, em tons de vermelho, amarelo, lilás e pêssego." },
  { src: igrejaCorredorCallas, alt: "Corredor de igreja com tapete branco e callas brancas nas laterais dos bancos." },
  { src: quadroBuqueEscuro, alt: "Buquê eternizado em quadro branco profundo, em bordô, amarelo e verde." },
  { src: noivaGirassois, alt: "Noiva de roupão de cetim segurando buquê de girassóis e rosas brancas." },
  { src: floriculturaAventais, alt: "Dois floristas de avental verde com a marca, mostrando buquês de callas embrulhados em papel, na floricultura ao vivo." },
  { src: arranjoVaso, alt: "Arranjo de flores desidratadas em tons de laranja em vaso de cerâmica, à luz do fim da tarde." },
  { src: noivaPerfilBuqueAzul, alt: "Noiva de perfil, de vestido branco, segurando buquê de flores desidratadas azuis e creme com terço." },
  { src: igrejaNoivaAltar, alt: "Noiva caminhando pelo corredor da igreja, decorada com arranjos de flores brancas." },
  { src: arranjoRosaAmareloMao, alt: "Mão segurando arranjo de flores desidratadas em rosa, amarelo e pink, em vaso branco." },
  { src: callasNoVaso, alt: "Callas brancas em vaso de vidro sobre a mesa." },
  { src: quadroBuqueRosas, alt: "Buquê de rosas e astromélias brancas eternizado em quadro com fundo de madeira clara." },
  { src: noivaBuqueBranco, alt: "Noiva de vestido branco segurando buquê de flores brancas." },
  { src: avental, alt: "Avental verde bordado com a logo Clara Flores do Campo e buquê de flores brancas embrulhado em papel." },
  { src: arranjoVasoRosa, alt: "Arranjo de flores desidratadas em rosa, creme e laranja, em vaso canelado sobre a mesa." },
  { src: noivaPretoEBranco, alt: "Noiva de véu e renda segurando o buquê, em preto e branco." },
  { src: noivaVestidoAzulado, alt: "Noiva de vestido branco, vista de lado, segurando buquê de flores brancas." },
  { src: floresDetalhe, alt: "Detalhe de arranjo com flores laranja, brancas, amarelas e lilás." },
  { src: casalBuqueAzul, alt: "Noiva segurando buquê de flores desidratadas azuis e creme, de braços dados com o noivo." },
  { src: velasIgreja, alt: "Velas em cilindros de vidro ao longo do corredor da igreja, à noite." },
  { src: buqueCravosMesa, alt: "Buquê redondo de cravos brancos sobre a mesa, com o terço da noiva ao lado." },
];

/** Carrossel "Unindo bom gosto e afeto". */
export const destaque: Foto[] = [
  { src: mesaOndulada, alt: "Mesa ondulada branca cheia de arranjos de flores brancas e doces, sob uma árvore iluminada à noite.", position: "50% 55%" },
  { src: decoracaoMesaBolo, alt: "Mesa de bolo de casamento sob lustres de palha, com parede de folhagem e arranjo grande de flores coloridas.", position: "50% 60%" },
  { src: altarCortinasCallas, alt: "Altar ao ar livre com cortinas claras, lustres e fileiras de callas brancas sobre a mesa do bolo.", position: "50% 55%" },
  { src: banquetePalco, alt: "Mesas longas com arranjos de flores e velas, com lanternas no alto e um músico no palco ao fundo.", position: "50% 62%" },
  { src: noiteMesasLanternas, alt: "Salão ao ar livre à noite, com mesas redondas, arranjos de flores e lanternas penduradas.", position: "50% 60%" },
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
    nome: "Vitória",
    servico: "Buquê, daminhas e lapelas",
    quando: "agosto de 2025",
  },
  {
    texto:
      "Nosso agradecimento especial pelo buquê e pelos bottons maravilhosos do casamento! Cada detalhe foi feito com tanto carinho e ficou simplesmente perfeito.",
    nome: "Rayane",
    servico: "Buquê e bottons",
    quando: "setembro de 2025",
  },
];

export const sobre = {
  retrato: { src: retrato, alt: "Clarice, de camisa branca, segurando um quadro com um buquê eternizado." } satisfies Foto,
  paragrafos: [
    "Sou Clarice, natural de São João da Ponte (MG) e engenheira agrônoma. Estou no mercado como designer floral desde 2023, mas a minha paixão por flores vem desde pequena, quando ficava até tarde da noite regando as roseiras de mamãe no jardim de casa.",
    "Sou apaixonada pelo que faço. Ser designer floral é um prazer — é aqui que me encontro todas as vezes que pego em uma flor. E é como sempre digo: aqui tudo são flores!",
  ],
};
