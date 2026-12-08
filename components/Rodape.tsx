import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import logo from "@/assets/fotos/logo-clara-perola.png";
import { contato, whats } from "@/content/site";
import { IconeInstagram, IconeWhatsapp } from "./icones";

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer id="contato" className="cetim">
      <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 md:px-[5vw] md:pt-28">
        <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,10vw,5.25rem)] leading-[0.98] tracking-[-0.02em]">
          Vamos conversar sobre <em className="text-champanhe-claro">o seu casamento?</em>
        </h2>
        <p className="mt-5 max-w-[42ch] text-perola/75">
          Conte a data, a cidade e o espaço — e receba um orçamento sob medida pelo WhatsApp.
        </p>
        <a
          href={whats()}
          target="_blank"
          rel="noopener"
          className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-perola px-8 text-[0.82rem] uppercase tracking-[0.18em] text-musgo-900 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.8)] transition-colors hover:bg-champanhe-claro sm:inline-flex sm:w-auto"
        >
          <IconeWhatsapp className="size-5" />
          Falar com a Clara
        </a>

        <div className="mt-16 grid gap-10 border-t border-perola/15 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image src={logo} alt="Clara Flores do Campo — Designer floral e decoração" className="h-auto w-48 md:w-60" sizes="240px" />
          </div>
          <div className="md:col-span-4">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] text-perola/55">Contato</h3>
            <ul className="mt-3 space-y-1">
              <li>
                <a href={whats()} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-3 hover:text-champanhe-claro">
                  <IconeWhatsapp className="size-4 text-salvia-claro" /> {contato.whatsappVisivel}
                </a>
              </li>
              <li>
                <a href={`https://instagram.com/${contato.instagram}`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-3 hover:text-champanhe-claro">
                  <IconeInstagram className="size-4 text-salvia-claro" /> @{contato.instagram}
                </a>
              </li>
              <li>
                <a href={`mailto:${contato.email}`} className="inline-flex min-h-11 items-center gap-3 break-all hover:text-champanhe-claro">
                  <Mail className="size-4 shrink-0 text-salvia-claro" strokeWidth={1.5} /> {contato.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-[0.7rem] uppercase tracking-[0.2em] text-perola/55">Onde me achar</h3>
            <p className="mt-3 text-perola/85">
              Januária · MG
              <br />
              Norte de Minas
              <br />
              <span className="text-perola/60">{contato.horario}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-perola/10 pt-6 text-[0.7rem] uppercase tracking-[0.14em] text-perola/55 md:flex-row md:items-center md:justify-between">
          <span>© {ano} Clara Flores do Campo · Aqui tudo são flores.</span>
          <span className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/privacidade" className="linha inline-flex min-h-11 items-center">
              Privacidade
            </Link>
            <span>
              Site por{" "}
              <a href="https://saveforge.com.br" target="_blank" rel="noopener" className="linha inline-flex min-h-11 items-center text-perola/80">
                Roberto Silva
              </a>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
