import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Building2, ChevronLeft, ChevronRight, Home, Waves } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { VideoGallery } from "../components/VideoGallery";
import logo from "../assets/LOGO-EDU-IMOB-SEM-FUNDO.png";
import heroCasa from "../assets/hero-casal-imovel.png";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";
import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";

const WHATS = "https://wa.me/5581987360578?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20im%C3%B3veis.";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE,+51110-131";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Edu Imob | Minha Casa Minha Vida e Financiamento em Recife" },
      { name: "description", content: "Imobiliária Edu Imob no Pina, Recife - PE. Imóveis Minha Casa Minha Vida e financiamento com atendimento próximo." },
      { property: "og:title", content: "Edu Imob | Imobiliária em Recife" },
      { property: "og:description", content: "Imóveis Minha Casa Minha Vida e financiamento em Recife - PE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Shows the logo file unchanged, only framing the area around the mark. */
function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[1.7] overflow-hidden ${className}`}>
      <img src={logo} alt="Edu Imob" className="absolute max-w-none" style={{ width: "131.5%", left: "-15.8%", top: 0, marginTop: "-31%" }} />
    </div>
  );
}

const reviews = [
  { name: "Valdelucia Ferreira", text: "Atendimento excelente, muito paciente, atencioso,  educado, todas as dúvidas sempre eram respondidas rápido. Buscava sempre a melhor opção para mim como cliente.", url: "https://share.google/SbGPpB4RdwqRAlyA2" },
  { name: "Andre alves Andre", text: "gostei muito do atendimento foram pacientes comigo me apresentaram as opções disponiveis e fizeram uma comparação entre os imõveis que eu havia escolhido isso me ajudou bastante a entender as diferenças e tomar uma decisão com mais segurança", url: "https://share.google/p94uS9t4NXXs2J4bM" },
  { name: "kelvin arruda", text: "Excelente corretor! Muito atencioso e explica todas as dúvidas com paciência. Ele oferece um ótimo leque de oportunidades, exatamente de acordo com o que a gente procura. O grande diferencial é o apoio incrível no pós-venda. Recomendo demais!", url: "https://share.google/RAB1ToEmandUlCjCN" },
  { name: "wilson de sá", text: "Atendimento atencioso, educado e profissional! O ponto mais positivo para a gente, foi a disposição para recalcular valores e propostas de diferentes imóveis, e até do mesmo imóvel, até acharmos o que seria tangível para nossa realidade financeira famíliar, e que, claro, atendesse nossas expectativas.", url: "https://share.google/gOaol6qgYgAz5OuMo" },
  { name: "Breenda Fradique", text: "Minha experiência foi excelente! Desde o primeiro contato, Eduardo se mostrou extremamente atencioso e disponível, sempre esclarecendo todas as nossas dúvidas com paciência e clareza. Além disso, teve um olhar muito apurado para o nosso perfil e objetivos, apresentando opções que realmente faziam sentido para nós. Recomendo de olhos fechados!", url: "https://share.google/DdDKwCj36h0eqvERO" },
  { name: "Crislene Vieira", text: "Minha experiência foi excelente! Fui muito bem atendida durante todo o processo de compra do meu apartamento. Os corretores foram atenciosos, transparentes e sempre dispostos a ajudar. Recomendo com toda certeza!", url: "https://share.google/fsjoX6pQcf2bOi5oh" },
  { name: "almeida", text: "Consegui comprar meu tão sonhado imóvel graças à Deus e a esse excelente profissional Eduardo. Só tenho gratidão 🙏🏽👏🏽", url: "https://share.google/HHoBYNwGd4F1JimSv" },
];

// Cada categoria vira um card. Quando as páginas existirem, troque `href`
// pela rota (ex.: "/imoveis/minha-casa-minha-vida") e use <Link> do TanStack Router.
const categoryWhats = (name: string) =>
  `https://wa.me/5581987360578?text=${encodeURIComponent(`Olá! Quero conhecer as opções de ${name}.`)}`;

const categories = [
  {
    name: "Minha Casa Minha Vida",
    description: "Apartamentos com subsídio do governo e financiamento facilitado pela Caixa.",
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
    description: "Imóveis perto do mar, com vista e qualidade de vida o ano todo.",
    icon: Waves,
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento com vista para o mar",
    href: categoryWhats("imóveis no litoral"),
  },
];

function Stars() {
  return <div className="text-brand-orange tracking-widest">★★★★★</div>;
}

function Index() {
  const [start, setStart] = useState(0);
  const [perPage, setPerPage] = useState(3);

  // 1 depoimento no mobile, 3 a partir de 768px (md)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setPerPage(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const maxStart = Math.max(reviews.length - perPage, 0);
  const current = Math.min(start, maxStart);
  const nextReviews = () => setStart(Math.min(current + perPage, maxStart));
  const prevReviews = () => setStart(Math.max(current - perPage, 0));
  const visibleReviews = reviews.slice(current, current + perPage);

  return (
    <div className="font-sans text-foreground overflow-x-clip">
      {/* Cabeçalho */}
      <header className="fixed inset-x-0 top-0 z-50 bg-navy/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
          <a href="#inicio">
            <img src={logo} alt="Edu Imob" className="w-22" />
          </a>
          <nav className="hidden gap-8 text-sm text-navy-foreground/80 md:flex">
            <a href="#imoveis" className="hover:text-navy-foreground">Imóveis</a>
            <a href="#como" className="hover:text-navy-foreground">Como funciona</a>
            <a href="#videos" className="hover:text-navy-foreground">Vídeos</a>
            <a href="#depoimentos" className="hover:text-navy-foreground">Depoimentos</a>
            <a href="#contato" className="hover:text-navy-foreground">Contato</a>
          </nav>
          <a href={WHATS} target="_blank" rel="noreferrer" className="rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
            Fale conosco
          </a>
        </div>
      </header>

      {/* Início */}
      <section id="inicio" className="relative flex min-h-screen items-start overflow-hidden pb-16 pt-28 lg:items-center lg:pb-0 lg:pt-24">
        <img
          src={heroCasa}
          alt="Casal feliz com as chaves do apartamento, na frente do prédio onde vai morar"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] lg:object-right"
        />

        {/* Mobile: véu para dar leitura ao texto, mais forte em cima e mais leve embaixo */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/90 via-background/70 to-background/20 lg:hidden" />

        {/* Desktop: gradientes originais */}
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-background via-background/90 to-background/25 lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-linear-to-t from-background to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-background/70 via-background/25 to-transparent lg:block" />

        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl animate-drift" />

        <div className="relative mx-auto w-full max-w-6xl px-5">
          <Reveal className="max-w-xl">
            <span className="inline-block rounded-full border border-primary/20 bg-card px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Recife · PE</span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
              Sua casa própria <span className="text-primary">começa</span> aqui<span className="text-brand-orange">.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-foreground/80 lg:text-muted-foreground">
              Especialistas em imóveis Minha Casa Minha Vida e financiamento. Cuidamos de cada etapa para você realizar o sonho com segurança.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={WHATS} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5">Falar com um consultor</a>
              <a href="#imoveis" className="rounded-full border border-border bg-card px-7 py-4 font-semibold transition hover:border-primary">Ver imóveis</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Números */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
          {[["MCMV", "Especialistas no programa"], ["100%", "Acompanhamento do processo"], ["Caixa", "Financiamento facilitado"], ["Recife", "Atendimento em"]].map(([n, l], i) => (
            <Reveal key={n} delay={i * 100} className="text-center">
              <div className="font-display text-3xl font-bold text-primary md:text-4xl">{n}</div>
              <div className="mt-1 text-sm text-muted-foreground">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Imóveis (categorias) */}
      <section id="imoveis" className="relative overflow-hidden py-28">
        <div className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(var(--border)_1.5px,transparent_1.5px)][background-size:28px_28px]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Imóveis</p>
              <h2 className="mt-3 max-w-xl font-display text-4xl font-bold md:text-5xl">Encontre um lugar para chamar de seu.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Escolha uma categoria e veja as opções e condições disponíveis. Imagens ilustrativas.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {categories.map((category, i) => {
              const Icon = category.icon;
              return (
                <Reveal key={category.name} delay={i * 100} className="h-full">
                  <a
                    href={""}
                    // target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver imóveis: ${category.name}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-500 hover:-translate-y-1 hover:shadow-(--shadow-soft)"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img src={category.image} alt={category.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-card/90 text-primary backdrop-blur-md">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-2xl font-bold leading-tight">{category.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                      <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                        Ver imóveis
                        <ArrowUpRight className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como funciona (escura) */}
      <section id="como" className="relative overflow-hidden bg-navy py-28 text-navy-foreground">
        <svg className="pointer-events-none absolute -bottom-10 left-1/2 w-280 -translate-x-1/2 text-primary/40" viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="0.3">
          <path d="M0 60 L100 5 L200 60" /><path d="M20 60 L100 18 L180 60" />
        </svg>
        <div className="pointer-events-none absolute right-10 top-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl animate-drift" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Como funciona</p>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Quatro passos até a mudança.</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 grid-cols-2 md:grid-cols-4">
            {[["Conversa", "Entendemos seu perfil, renda e o imóvel ideal."], ["Simulação", "Calculamos subsídio, entrada e parcelas."], ["Documentação", "Organizamos tudo e enviamos ao banco."], ["Chaves", "Contrato assinado e casa nova!"]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="border-t border-navy-foreground/20 pt-6">
                  <span className="font-display text-5xl font-bold text-primary">{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-sm text-navy-foreground/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VideoGallery />

      {/* Depoimentos */}
      <section id="depoimentos" className="relative overflow-hidden bg-muted py-28">
        <div className="pointer-events-none absolute -left-20 top-20 font-display text-[22rem] leading-none text-primary/5 animate-float">“</div>
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Avaliações no Google</p>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Quem já tem a chave, recomenda.</h2>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-card px-5 py-3 shadow-sm">
              <span className="font-display text-2xl font-bold" aria-label="Google"><span className="text-primary">G</span></span>
              <div><Stars /><div className="text-xs text-muted-foreground">Avaliações de clientes</div></div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {visibleReviews.map((r) => (
              <figure key={r.url} className="h-full rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-(--shadow-soft)">
                <Stars />
                <blockquote className="mt-4 text-foreground/80">“{r.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{r.name[0]}</span>
                  <span className="text-sm font-semibold">
                    {r.name}
                    <a href={r.url} target="_blank" rel="noreferrer" className="block text-xs font-normal text-muted-foreground hover:text-primary">
                      via Google
                    </a>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevReviews}
              disabled={current === 0}
              aria-label="Avaliações anteriores"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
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
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <Reveal className="mt-10 text-center">
            <a href="https://share.google/tNKcR3ICSUwzIt1Pm" target="_blank" rel="noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">Ver todas as avaliações no Google →</a>
          </Reveal>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="relative overflow-hidden py-28">
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full border-40 border-brand-orange/10 animate-float" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Vamos encontrar o seu lar<span className="text-brand-orange">?</span></h2>
            <p className="mt-4 text-lg text-muted-foreground">Visite nosso escritório ou chame no WhatsApp. Respondemos rapidinho.</p>
            <div className="mt-10 space-y-6">
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Endereço</div><a href={MAPS} target="_blank" rel="noreferrer" className="mt-1 block text-lg font-medium hover:text-primary">Av. Herculano Bandeira, 383 - Pina, Recife - PE, 51110-131</a></div>
              <div><div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Telefone / WhatsApp</div><a href="tel:+5581987360578" className="mt-1 block text-lg font-medium hover:text-primary">(81) 98736-0578</a></div>
            </div>
            <a href={WHATS} target="_blank" rel="noreferrer" className="mt-10 inline-block rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5">Chamar no WhatsApp</a>
          </Reveal>
          <Reveal delay={150}>
            <iframe title="Mapa Edu Imob" loading="lazy" className="h-96 w-full rounded-3xl border border-border" src="https://www.google.com/maps?q=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE&output=embed" />
          </Reveal>
        </div>
      </section>

      <footer className="bg-navy py-5 text-navy-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
          <Logo className="w-22" />
          <p className="text-sm">© {new Date().getFullYear()} Imobiliária Edu Imob · Recife - PE</p>
        </div>
      </footer>
    </div>
  );
}