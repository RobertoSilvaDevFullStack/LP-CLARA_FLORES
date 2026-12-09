import { contato, servicos, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const corpo = `# Clara Flores do Campo

> Designer floral e decoração de eventos em Januária (MG), desde 2023. Clara Flores do Campo é a marca de Clarice, designer floral e engenheira agrônoma.

## Serviços
${servicos.map((s) => `- ${s.nome}: ${s.texto.join(" ")}`).join("\n")}

## Atendimento
- Base: Januária, MG. Atende o Norte de Minas (Montes Claros, Janaúba, Jaíba e região) e outras cidades sob consulta.
- Orçamento pelo WhatsApp: ${contato.whatsappVisivel} (https://wa.me/${contato.whatsappNumero})
- Instagram: https://instagram.com/${contato.instagram}
- E-mail: ${contato.email}
- ${contato.horario}

## Páginas
- [Início](${siteUrl}/)
- [Política de privacidade](${siteUrl}/privacidade)
`;
  return new Response(corpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
