import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Phone,
  Waves,
  Menu,
  X,
} from "lucide-react";

import { Reveal } from "../components/Reveal";
import { VideoGallery } from "../components/VideoGallery";

import logo from "../assets/LOGO-EDU-IMOB-SEM-FUNDO.png";
import heroCasa from "../assets/hero-casal-imovel.png";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";
import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";

const WHATS =
  "https://wa.me/5581987360578?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20im%C3%B3veis.";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE,+51110-131";

const INSTAGRAM = "https://www.instagram.com/imobiliaria_eduimob/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Edu Imob | Minha Casa Minha Vida e Financiamento em Recife",
      },
      {
        name: "description",
        content:
          "Imobiliária Edu Imob no Pina, Recife - PE. Imóveis Minha Casa Minha Vida e financiamento com atendimento próximo.",
      },
      {
        property: "og:title",
        content: "Edu Imob | Imobiliária em Recife",
      },
      {
        property: "og:description",
        content:
          "Imóveis Minha Casa Minha Vida e financiamento em Recife - PE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/* Logo */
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

/* Ícone WhatsApp */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* Ícone Instagram */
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

/* Depoimentos */
const reviews = [
  {
    name: "Valdelucia Ferreira",
    text: "Atendimento excelente, muito paciente, atencioso, educado, todas as dúvidas sempre eram respondidas rápido. Buscava sempre a melhor opção para mim como cliente.",
    url: "https://share.google/SbGPpB4RdwqRAlyA2",
  },
  {
    name: "Andre alves Andre",
    text: "gostei muito do atendimento foram pacientes comigo me apresentaram as opções disponiveis e fizeram uma comparação entre os imõveis que eu havia escolhido isso me ajudou bastante a entender as diferenças e tomar uma decisão com mais segurança",
    url: "https://share.google/p94uS9t4NXXs2J4bM",
  },
  {
    name: "kelvin arruda",
    text: "Excelente corretor! Muito atencioso e explica todas as dúvidas com paciência. Ele oferece um ótimo leque de oportunidades, exatamente de acordo com o que a gente procura. O grande diferencial é o apoio incrível no pós-venda. Recomendo demais!",
    url: "https://share.google/RAB1ToEmandUlCjCN",
  },
  {
    name: "wilson de sá",
    text: "Atendimento atencioso, educado e profissional! O ponto mais positivo para a gente, foi a disposição para recalcular valores e propostas de diferentes imóveis, e até do mesmo imóvel, até acharmos o que seria tangível para nossa realidade financeira famíliar, e que, claro, atendesse nossas expectativas.",
    url: "https://share.google/gOaol6qgYgAz5OuMo",
  },
  {
    name: "Breenda Fradique",
    text: "Minha experiência foi excelente! Desde o primeiro contato, Eduardo se mostrou extremamente atencioso e disponível, sempre esclarecendo todas as nossas dúvidas com paciência e clareza. Além disso, teve um olhar muito apurado para o nosso perfil e objetivos, apresentando opções que realmente faziam sentido para nós. Recomendo de olhos fechados!",
    url: "https://share.google/DdDKwCj36h0eqvERO",
  },
  {
    name: "Crislene Vieira",
    text: "Minha experiência foi excelente! Fui muito bem atendida durante todo o processo de compra do meu apartamento. Os corretores foram atenciosos, transparentes e sempre dispostos a ajudar. Recomendo com toda certeza!",
    url: "https://share.google/fsjoX6pQcf2bOi5oh",
  },
  {
    name: "almeida",
    text: "Consegui comprar meu tão sonhado imóvel graças à Deus e a esse excelente profissional Eduardo. Só tenho gratidão 🙏🏽👏🏽",
    url: "https://share.google/HHoBYNwGd4F1JimSv",
  },
];

/* Categorias */
const categoryWhats = (name: string) =>
  `https://wa.me/5581987360578?text=${encodeURIComponent(
    `Olá! Quero conhecer as opções de ${name}.`
  )}`;

const categories = [
  {
    name: "Minha Casa Minha Vida",
    description:
      "Apartamentos com subsídio do governo e financiamento facilitado pela Caixa.",
    icon: Home,
    image: imovelPina,
    alt: "Sala ilustrativa de apartamento compacto e acolhedor do Minha Casa Minha Vida",
    href: categoryWhats("Minha Casa Minha Vida"),
  },
  {
    name: "Studios",
    description: "Praticidade e localização para morar sozinho ou investir.",
    icon: Building2,
    image: imovelStudio,
    alt: "Interior ilustrativo de studio moderno no centro do Recife",
    href: categoryWhats("Studios"),
  },
  {
    name: "Litorais",
    description:
      "Imóveis perto do mar, com vista e qualidade de vida o ano todo.",
    icon: Waves,
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento com vista para o mar",
    href: categoryWhats("imóveis no litoral"),
  },
];

function Stars() {
  return (
    <div className="text-brand-orange tracking-widest">★★★★★</div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [start, setStart] = useState(0);
  const [perPage, setPerPage] = useState(3);

  /* Fecha o menu ao pressionar Escape ou redimensionar para desktop */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* 1 depoimento no mobile, 3 a partir de 768px */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setPerPage(mq.matches ? 3 : 1);

    update();
    mq.addEventListener("change", update);

    return () => mq.removeEventListener("change", update);
  }, []);

  const maxStart = Math.max(reviews.length - perPage, 0);
  const current = Math.min(start, maxStart);

  const nextReviews = () =>
    setStart(Math.min(current + perPage, maxStart));

  const prevReviews = () =>
    setStart(Math.max(current - perPage, 0));

  const visibleReviews = reviews.slice(current, current + perPage);

  const navigation = [
    ["01", "Início", "#inicio"],
    ["02", "Imóveis", "#imoveis"],
    ["03", "Como funciona", "#como"],
    ["04", "Vídeos", "#videos"],
    ["05", "Depoimentos", "#depoimentos"],
    ["06", "Contato", "#contato"],
  ];

  return (
    <div className="overflow-x-clip font-sans text-foreground">
      {/* CABEÇALHO */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-navy/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
          {/* Logo */}
          <a href="#inicio" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Edu Imob" className="w-22" />
          </a>

          {/* Navegação desktop */}
          <nav
            className="hidden items-center gap-8 text-sm text-navy-foreground/80 md:flex"
            aria-label="Navegação principal"
          >
            {navigation.slice(1).map(([number, label, href]) => (
              <a
                key={number}
                href={href}
                className="transition-colors duration-300 hover:text-brand-orange"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-3">
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 sm:inline-flex"
            >
              Fale conosco
            </a>

            {/* Botão hambúrguer */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-navy-foreground transition-all duration-300 hover:bg-white/10 md:hidden"
            >
              <Menu
                className={`absolute h-6 w-6 transition-all duration-300 ${
                  menuOpen
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />

              <X
                className={`absolute h-6 w-6 transition-all duration-300 ${
                  menuOpen
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* MENU MOBILE */}
        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full overflow-hidden border-b border-white/10 bg-navy/95 backdrop-blur-2xl transition-all duration-300 ease-in-out md:hidden ${
            menuOpen
              ? "visible max-h-112.5 opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <nav
            className="mx-auto max-w-6xl px-5 pb-6 pt-3"
            aria-label="Navegação mobile"
          >
            <div className="space-y-1">
              {navigation.map(([number, label, href]) => (
                <a
                  key={number}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-300 hover:bg-white/5"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-brand-orange">
                      {number}
                    </span>

                    <span className="text-base font-medium text-navy-foreground/90 transition-colors group-hover:text-white">
                      {label}
                    </span>
                  </div>

                  <ArrowUpRight className="h-4 w-4 text-navy-foreground/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-orange" />
                </a>
              ))}
            </div>

            {/* Botão WhatsApp */}
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-4 text-sm font-bold text-primary-foreground transition hover:brightness-110"
            >
              Fale conosco
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <p className="mt-5 text-center text-[11px] tracking-wider text-navy-foreground/40">
              EDU IMOB · REALIZANDO SONHOS
            </p>
          </nav>
        </div>
      </header>

      {/* INÍCIO */}
      <section
        id="inicio"
        className="relative flex min-h-screen items-start overflow-hidden pb-16 pt-28 lg:items-center lg:pb-0 lg:pt-24"
      >
        <img
          src={heroCasa}
          alt="Casal feliz com as chaves do apartamento, na frente do prédio onde vai morar"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] lg:object-right"
        />

        {/* Véu mobile */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/90 via-background/70 to-background/20 lg:hidden" />

        {/* Gradientes desktop */}
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-background via-background/90 to-background/25 lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-linear-to-t from-background to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-background/70 via-background/25 to-transparent lg:block" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 animate-drift rounded-full bg-brand-orange/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-6xl px-5">
          <Reveal className="max-w-xl">
            <span className="inline-block rounded-full border border-primary/20 bg-card px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Recife · PE
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
              Sua casa própria{" "}
              <span className="text-primary">começa</span> aqui
              <span className="text-brand-orange">.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-foreground/80 lg:text-muted-foreground">
              Especialistas em imóveis Minha Casa Minha Vida e financiamento.
              Cuidamos de cada etapa para você realizar o sonho com segurança.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WHATS}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5"
              >
                Falar com um consultor
              </a>

              <a
                href="#imoveis"
                className="rounded-full border border-border bg-card px-7 py-4 font-semibold transition hover:border-primary"
              >
                Ver imóveis
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
          {[
            ["MCMV", "Especialistas no programa"],
            ["100%", "Acompanhamento do processo"],
            ["Caixa", "Financiamento facilitado"],
            ["Recife", "Atendimento em"],
          ].map(([number, label], index) => (
            <Reveal
              key={number}
              delay={index * 100}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold text-primary md:text-4xl">
                {number}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* IMÓVEIS */}
      <section id="imoveis" className="relative overflow-hidden py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1.5px,transparent_1.5px)] bg-size-[28px_28px] opacity-50" />

        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
                Imóveis
              </p>

              <h2 className="mt-3 max-w-xl font-display text-4xl font-bold md:text-5xl">
                Encontre um lugar para chamar de seu.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Escolha uma categoria e veja as opções e condições disponíveis.
              Imagens ilustrativas.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <Reveal
                  key={category.name}
                  delay={index * 100}
                  className="h-full"
                >
                  <a
                    href={category.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver imóveis: ${category.name}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-500 hover:-translate-y-1 hover:shadow-(--shadow-soft)"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-card/90 text-primary backdrop-blur-md">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-2xl font-bold leading-tight">
                        {category.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {category.description}
                      </p>

                      <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                        Ver imóveis
                        <ArrowUpRight
                          className="h-4 w-4 text-brand-orange"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section
        id="como"
        className="relative overflow-hidden bg-navy py-28 text-navy-foreground"
      >
        <svg
          className="pointer-events-none absolute -bottom-10 left-1/2 w-280 -translate-x-1/2 text-primary/40"
          viewBox="0 0 200 60"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
        >
          <path d="M0 60 L100 5 L200 60" />
          <path d="M20 60 L100 18 L180 60" />
        </svg>

        <div className="pointer-events-none absolute right-10 top-10 h-64 w-64 animate-drift rounded-full bg-primary/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
              Como funciona
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Quatro passos até a mudança.
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4">
            {[
              [
                "Conversa",
                "Entendemos seu perfil, renda e o imóvel ideal.",
              ],
              [
                "Simulação",
                "Calculamos subsídio, entrada e parcelas.",
              ],
              [
                "Documentação",
                "Organizamos tudo e enviamos ao banco.",
              ],
              ["Chaves", "Contrato assinado e casa nova!"],
            ].map(([title, description], index) => (
              <Reveal key={title} delay={index * 120}>
                <div className="border-t border-navy-foreground/20 pt-6">
                  <span className="font-display text-5xl font-bold text-primary">
                    {index + 1}
                  </span>

                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm text-navy-foreground/70">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VÍDEOS */}
      <VideoGallery />

      {/* DEPOIMENTOS */}
      <section
        id="depoimentos"
        className="relative overflow-hidden bg-muted py-28"
      >
        <div className="pointer-events-none absolute -left-20 top-20 animate-float font-display text-[22rem] leading-none text-primary/5">
          “
        </div>

        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
                Avaliações no Google
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Quem já tem a chave, recomenda.
              </h2>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-card px-5 py-3 shadow-sm">
              <span className="font-display text-2xl font-bold" aria-label="Google">
                <span className="text-primary">G</span>
              </span>

              <div>
                <Stars />
                <div className="text-xs text-muted-foreground">
                  Avaliações de clientes
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {visibleReviews.map((review) => (
              <figure
                key={review.url}
                className="h-full rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-(--shadow-soft)"
              >
                <Stars />

                <blockquote className="mt-4 text-foreground/80">
                  “{review.text}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                    {review.name[0]}
                  </span>

                  <span className="text-sm font-semibold">
                    {review.name}

                    <a
                      href={review.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-xs font-normal text-muted-foreground hover:text-primary"
                    >
                      via Google
                    </a>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Controles dos depoimentos */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevReviews}
              disabled={current === 0}
              aria-label="Avaliações anteriores"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="text-sm text-muted-foreground">
              {perPage === 1
                ? `${current + 1} de ${reviews.length}`
                : `${current + 1}–${current + visibleReviews.length} de ${reviews.length}`}
            </span>

            <button
              type="button"
              onClick={nextReviews}
              disabled={current >= maxStart}
              aria-label="Próximas avaliações"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <Reveal className="mt-10 text-center">
            <a
              href="https://share.google/tNKcR3ICSUwzIt1Pm"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Ver todas as avaliações no Google →
            </a>
          </Reveal>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="relative overflow-hidden py-28"
      >
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 animate-float rounded-full border-40 border-brand-orange/10" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">
              Vamos encontrar o seu lar
              <span className="text-brand-orange">?</span>
            </h2>

            <p className="mt-4 text-lg text-muted-foreground">
              Visite nosso escritório ou chame no WhatsApp. Respondemos rapidinho.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Endereço
                </div>

                <a
                  href={MAPS}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-lg font-medium hover:text-primary"
                >
                  Av. Herculano Bandeira, 383 - Pina, Recife - PE, 51110-131
                </a>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Telefone / WhatsApp
                </div>

                <a
                  href="tel:+5581987360578"
                  className="mt-1 block text-lg font-medium hover:text-primary"
                >
                  (81) 98736-0578
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={WHATS}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chamar no WhatsApp
              </a>

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-8 py-4 font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <InstagramIcon className="h-5 w-5" />
                Instagram
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <iframe
              title="Mapa Edu Imob"
              loading="lazy"
              className="h-96 w-full rounded-3xl border border-border"
              src="https://www.google.com/maps?q=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE&output=embed"
            />
          </Reveal>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-navy text-navy-foreground/70">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          {/* Marca */}
          <div>
            <Logo className="w-36" />

            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Imobiliária especializada em Minha Casa Minha Vida e financiamento
              imobiliário, com atendimento próximo em Recife - PE.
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
            </div>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-navy-foreground">
              Navegação
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="#inicio" className="transition hover:text-navy-foreground">
                  Início
                </a>
              </li>
              <li>
                <a href="#imoveis" className="transition hover:text-navy-foreground">
                  Imóveis
                </a>
              </li>
              <li>
                <a href="#como" className="transition hover:text-navy-foreground">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#videos" className="transition hover:text-navy-foreground">
                  Vídeos
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="transition hover:text-navy-foreground">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#contato" className="transition hover:text-navy-foreground">
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-navy-foreground">
              Contato
            </h3>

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
                <Phone
                  className="h-4 w-4 shrink-0 text-brand-orange"
                  aria-hidden="true"
                />

                <a
                  href="tel:+5581987360578"
                  className="transition hover:text-navy-foreground"
                >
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
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="border-t border-navy-foreground/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs md:flex-row">
            <p>
              © {new Date().getFullYear()} Imobiliária Edu Imob. Todos os
              direitos reservados.
            </p>

            <p>Recife - PE</p>
          </div>
        </div>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}