import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk, Pinyon_Script } from "next/font/google";
import { Ambiente } from "@/components/Ambiente";
import { contato, siteUrl } from "@/content/site";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});
const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

const titulo = "Clara Flores do Campo — Decoração de casamento e buquê de noiva em Januária, MG";
const descricao =
  "Designer floral para casamentos em Januária e no Norte de Minas: decoração do casamento, buquês de noiva, floricultura ao vivo, arranjos desidratados e eternização do buquê.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Clara Flores do Campo",
    title: "Clara Flores do Campo — Designer floral para casamentos",
    description: "Decoração de casamento, buquês e eternização de buquês em Januária e no Norte de Minas.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1c2117",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: "Clara Flores do Campo",
  description: descricao,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  telephone: `+${contato.whatsappNumero}`,
  email: contato.email,
  sameAs: [`https://instagram.com/${contato.instagram}`],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Januária",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  areaServed: ["Januária", "São João da Ponte", "Montes Claros", "Norte de Minas"],
  founder: { "@type": "Person", name: "Clara", jobTitle: "Designer floral e engenheira agrônoma" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script abaixo adiciona a classe "js" ao <html> antes da
    // hidratação, de propósito. Vale só para os atributos deste elemento.
    <html
      lang="pt-BR"
      className={`${bodoni.variable} ${hanken.variable} ${pinyon.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* marca que o JS existe antes da pintura: o véu só cobre as fotos quando pode subir */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Ambiente />
        {/* corta o que passa da largura (fita girada do hero, fotos em zoom) num contêiner
            comum: no <body> o overflow vai para a janela, e celular com toque ainda deixa arrastar */}
        <div className="overflow-x-clip">{children}</div>
      </body>
    </html>
  );
}
