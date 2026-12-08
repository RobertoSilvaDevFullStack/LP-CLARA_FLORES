import { contato, servicos, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const corpo = `# Clara Flores do Campo

> Designer floral e decoradora de casamentos em Januária (MG), atendendo o Norte de Minas desde 2023. Clara é engenheira agrônoma.

## Serviços
${servicos.map((s) => `- ${s.nome}: ${s.texto}`).join("\n")}

## Atendimento
- Base: Januária, MG. Também São João da Ponte e Norte de Minas; outras cidades sob consulta.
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
