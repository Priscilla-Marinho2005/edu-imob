import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";
import logo from "../assets/logo-edu-imob-transparente.webp.asset.json";
import heroCasa from "../assets/hero-casal-imovel.png.asset.json";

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
      <img src={logo.url} alt="Edu Imob" className="absolute max-w-none" style={{ width: "131.5%", left: "-15.8%", top: 0, marginTop: "-31%" }} />
    </div>
  );
}

const reviews = [
  { name: "Mariana S.", text: "Atendimento excelente do início ao fim! Consegui meu apartamento pelo Minha Casa Minha Vida sem dor de cabeça." },
  { name: "Carlos A.", text: "Me explicaram tudo sobre o financiamento com muita paciência. Recomendo demais a Edu Imob." },
  { name: "Juliana F.", text: "Equipe atenciosa e transparente. Realizei o sonho da casa própria aqui em Recife." },
  { name: "Roberto L.", text: "Processo rápido e seguro. Cuidaram de toda a documentação com a Caixa para mim." },
  { name: "Patrícia M.", text: "Fui muito bem recebida no escritório do Pina. Profissionais de confiança!" },
  { name: "Anderson P.", text: "Simulei, aprovei e já estou com a chave na mão. Obrigado, Edu Imob!" },
];

function Stars() {
  return <div className="text-brand-orange tracking-widest">★★★★★</div>;
}

function Index() {
  return (
    <div className="font-sans text-foreground overflow-x-clip">
      {/* Cabeçalho */}
      <header className="fixed inset-x-0 top-0 z-50 bg-navy/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
          <a href="#inicio"><Logo className="w-36" /></a>
          <nav className="hidden gap-8 text-sm text-navy-foreground/80 md:flex">
            <a href="#programas" className="hover:text-navy-foreground">Programas</a>
            <a href="#como" className="hover:text-navy-foreground">Como funciona</a>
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
        <img src={heroCasa.url} alt="Casal feliz com as chaves do apartamento, na frente do prédio onde vai morar" className="absolute inset-0 hidden h-full w-full object-cover object-center lg:block lg:object-right" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background via-background/90 to-background/25 lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-background to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-background/70 via-background/25 to-transparent lg:block" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl animate-drift" />
        <div className="relative mx-auto w-full max-w-6xl px-5">
          <Reveal className="max-w-xl">
            <span className="inline-block rounded-full border border-primary/20 bg-card px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Recife · PE</span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
              Sua casa própria <span className="text-primary">começa</span> aqui<span className="text-brand-orange">.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Especialistas em imóveis Minha Casa Minha Vida e financiamento. Cuidamos de cada etapa para você realizar o sonho com segurança.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={WHATS} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5">Simular financiamento</a>
              <a href="#programas" className="rounded-full border border-border bg-card px-7 py-4 font-semibold transition hover:border-primary">Conhecer programas</a>
            </div>
            <div className="mt-12 h-60 overflow-hidden rounded-3xl border border-border shadow-(--shadow-soft) lg:hidden">
              <img src={heroCasa.url} alt="Casal feliz com as chaves do apartamento, na frente do prédio onde vai morar" className="h-full w-full object-cover object-center" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Números */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
          {[["MCMV", "Especialistas no programa"], ["100%", "Acompanhamento do processo"], ["Caixa", "Financiamento facilitado"], ["Pina", "Atendimento em Recife"]].map(([n, l], i) => (
            <Reveal key={n} delay={i * 100} className="text-center">
              <div className="font-display text-3xl font-bold text-primary md:text-4xl">{n}</div>
              <div className="mt-1 text-sm text-muted-foreground">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Programas */}
      <section id="programas" className="relative overflow-hidden py-28">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(var(--border)_1.5px,transparent_1.5px)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">O que fazemos</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl font-bold md:text-5xl">Caminhos simples para a sua chave.</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { t: "Minha Casa Minha Vida", d: "Encontre imóveis enquadrados no programa, com subsídio do governo, juros reduzidos e parcelas que cabem no seu bolso.", tag: "Subsídio + juros baixos" },
              { t: "Financiamento", d: "Simulamos as melhores condições, organizamos sua documentação e acompanhamos a aprovação junto ao banco.", tag: "Do cadastro à assinatura" },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 150}>
                <div className="group h-full rounded-3xl border border-border bg-card p-10 transition duration-500 hover:-translate-y-1 hover:shadow-(--shadow-soft)">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 font-display text-xl font-bold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">0{i + 1}</div>
                  <h3 className="mt-8 font-display text-2xl font-bold">{c.t}</h3>
                  <p className="mt-3 text-muted-foreground">{c.d}</p>
                  <span className="mt-6 inline-block text-sm font-semibold text-brand-orange">{c.tag} →</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona (escura) */}
      <section id="como" className="relative overflow-hidden bg-navy py-28 text-navy-foreground">
        <svg className="pointer-events-none absolute -bottom-10 left-1/2 w-[70rem] -translate-x-1/2 text-primary/40" viewBox="0 0 200 60" fill="none" stroke="currentColor" strokeWidth="0.3">
          <path d="M0 60 L100 5 L200 60" /><path d="M20 60 L100 18 L180 60" />
        </svg>
        <div className="pointer-events-none absolute right-10 top-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl animate-drift" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Como funciona</p>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Quatro passos até a mudança.</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-4">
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
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 120}>
                <figure className="h-full rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-(--shadow-soft)">
                  <Stars />
                  <blockquote className="mt-4 text-foreground/80">“{r.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{r.name[0]}</span>
                    <span className="text-sm font-semibold">{r.name}<span className="block text-xs font-normal text-muted-foreground">via Google</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <a href={MAPS} target="_blank" rel="noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">Ver todas as avaliações no Google →</a>
          </Reveal>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="relative overflow-hidden py-28">
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full border-[40px] border-brand-orange/10 animate-float" />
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

      <footer className="bg-navy py-12 text-navy-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
          <Logo className="w-36" />
          <p className="text-sm">© {new Date().getFullYear()} Imobiliária Edu Imob · Recife - PE</p>
        </div>
      </footer>
    </div>
  );
}
