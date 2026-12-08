import type { Metadata } from "next";
import Link from "next/link";
import { contato } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de privacidade — Clara Flores do Campo",
  description: "Como o site da Clara Flores do Campo trata dados pessoais.",
  alternates: { canonical: "/privacidade" },
};

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-[44rem] px-5 py-16 md:py-24">
      <Link href="/" className="linha inline-flex min-h-11 items-center text-[0.78rem] uppercase tracking-[0.18em] text-musgo-700">
        Voltar ao site
      </Link>
      <h1 className="mt-6 font-display text-[clamp(2.2rem,8vw,3.5rem)] leading-tight text-musgo-900">
        Política de privacidade
      </h1>
      <div className="mt-8 space-y-5 text-tinta-suave [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[1.5rem] [&_h2]:text-musgo-900">
        <p>Última atualização: 8 de dezembro de 2026.</p>
        <h2>Quais dados este site coleta</h2>
        <p>
          Este site não tem formulários, não usa cookies de rastreamento e não instala ferramentas de análise ou
          publicidade. Ao tocar em &quot;WhatsApp&quot;, &quot;Instagram&quot; ou no e-mail, você é levado a esses
          serviços, que têm as próprias políticas de privacidade.
        </p>
        <h2>Conversas de orçamento</h2>
        <p>
          Os dados que você envia pelo WhatsApp ou e-mail (nome, data e local do evento) são usados apenas para
          responder ao seu pedido e preparar o orçamento, com base no seu interesse em contratar o serviço (LGPD,
          art. 7º, V).
        </p>
        <h2>Seus direitos e contato do encarregado</h2>
        <p>
          Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento. Encarregado (DPO):
          Clarice, da Clara Flores do Campo — e-mail{" "}
          <a href={`mailto:${contato.email}`} className="underline">
            {contato.email}
          </a>{" "}
          ou WhatsApp{" "}
          <a href={`https://wa.me/${contato.whatsappNumero}`} className="underline">
            {contato.whatsappVisivel}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
