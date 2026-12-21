import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

import logo from "../assets/LOGO-EDU-IMOB-SEM-FUNDO.png";
import logoZone from "../assets/logoZoneBranca.png";

const WHATS =
  "https://wa.me/5581987360578?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20im%C3%B3veis.";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE,+51110-131";

const INSTAGRAM = "https://www.instagram.com/imobiliaria_eduimob/";

const YOUTUBE = "https://www.youtube.com/@ImoveisEduImob";

const TIKTOK = "https://www.tiktok.com/@edu_imob";

const secoes = [
  { hash: "inicio", label: "Início" },
  { hash: "imoveis", label: "Imóveis" },
  { hash: "perguntas", label: "Perguntas" },
  { hash: "como", label: "Como funciona" },
  { hash: "videos", label: "Vídeos" },
  { hash: "depoimentos", label: "Depoimentos" },
  { hash: "contato", label: "Contato" },
] as const;

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[1.7] overflow-hidden ${className}`}>
      <img
        src={logo}
        alt="Edu Imob"
        className="absolute max-w-none"
        style={{
          width: "131.5%",
          left: "-15.8%",
          top: 0,
          marginTop: "-31%",
        }}
      />
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.77a8.2 8.2 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo className="w-36" />

          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Imobiliária especializada em Minha Casa Minha Vida, investimentos
            e imóveis de leilão, com atendimento em Recife - PE.
          </p>

          <p className="mt-3 text-xs font-medium tracking-[0.16em] text-navy-foreground/80">
            CRECI 23201J
          </p>

          <p className="mt-2 text-xs leading-relaxed text-navy-foreground/70">
            Edu Imóveis LTDA
            <br />
            CNPJ 60.588.421/0001-07
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp da Edu Imob"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/20 text-navy-foreground transition hover:border-brand-orange hover:bg-brand-orange hover:text-primary-foreground"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Edu Imob"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/20 text-navy-foreground transition hover:border-brand-orange hover:bg-brand-orange hover:text-primary-foreground"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>

            <a
              href={YOUTUBE}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube da Edu Imob"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/20 text-navy-foreground transition hover:border-brand-orange hover:bg-brand-orange hover:text-primary-foreground"
            >
              <YouTubeIcon className="h-5 w-5" />
            </a>

            <a
              href={TIKTOK}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok da Edu Imob"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-foreground/20 text-navy-foreground transition hover:border-brand-orange hover:bg-brand-orange hover:text-primary-foreground"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-navy-foreground">
            Navegação
          </h2>

          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/" hash="inicio" className="transition hover:text-navy-foreground">
                Início
              </Link>
            </li>
            <li>
              <Link to="/" hash="imoveis" className="transition hover:text-navy-foreground">
                Imóveis
              </Link>
            </li>
            <li>
              <Link to="/imoveis" className="transition hover:text-navy-foreground">
                Catálogo
              </Link>
            </li>
            {secoes.slice(2).map((secao) => (
              <li key={secao.hash}>
                <Link
                  to="/"
                  hash={secao.hash}
                  className="transition hover:text-navy-foreground"
                >
                  {secao.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-navy-foreground">
            Contato
          </h2>

          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                aria-hidden="true"
              />

              <a
                href={MAPS}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-navy-foreground"
              >
                Av. Herculano Bandeira, 383 - Pina
                <br />
                Recife - PE, 51110-131
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />

              <a href="tel:+5581987360578" className="transition hover:text-navy-foreground">
                (81) 98736-0578
              </a>
            </li>

            <li className="flex items-center gap-3">
              <InstagramIcon className="h-4 w-4 shrink-0 text-brand-orange" />

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-navy-foreground"
              >
                @imobiliaria_eduimob
              </a>
            </li>

            <li className="flex items-center gap-3">
              <YouTubeIcon className="h-4 w-4 shrink-0 text-brand-orange" />

              <a
                href={YOUTUBE}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-navy-foreground"
              >
                @ImoveisEduImob
              </a>
            </li>

            <li className="flex items-center gap-3">
              <TikTokIcon className="h-4 w-4 shrink-0 text-brand-orange" />

              <a
                href={TIKTOK}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-navy-foreground"
              >
                @edu_imob
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} Edu Imóveis LTDA. Todos os direitos
            reservados.
          </p>

          <a
            href="https://www.zoneconnection.com.br/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-navy-foreground"
          >
            Criado por
            <img
              src={logoZone}
              alt=""
              width={1064}
              height={1141}
              className="h-4 w-auto"
            />
            Zone Connection
          </a>
        </div>
      </div>
    </footer>
  );
}
