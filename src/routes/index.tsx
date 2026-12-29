import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gavel,
  Home,
  TrendingUp,
} from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "../components/ui/carousel";
import { HeroFiltro } from "../components/HeroFiltro";
import { Reveal } from "../components/Reveal";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { VideoGallery } from "../components/VideoGallery";
import { fetchCatalog, type CategoriaPublica } from "../lib/catalog";
import { categoriaDoTipo, imoveis, opcoesLocalidade } from "../lib/imoveis";
import {
  cabecalho,
  descricaoDaMarca,
  grafoInicio,
  IMAGEM_COMPARTILHAMENTO,
  perguntasFrequentes,
  textoDeAtuacao,
} from "../lib/seo";

import heroCasa640 from "../assets/capa-site-edu-imob-640.webp";
import heroCasa960 from "../assets/capa-site-edu-imob-960.webp";
import heroCasa1280 from "../assets/capa-site-edu-imob-1280.webp";
import heroCasa from "../assets/capa-site-edu-imob-1792.webp";
import logoEducar from "../assets/educar.png";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";
import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";

const WHATS =
  "https://wa.me/5581987360578?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20im%C3%B3veis.";

const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE,+51110-131";

const INSTAGRAM = "https://www.instagram.com/imobiliaria_eduimob/";

const heroSrcSet = `${heroCasa640} 640w, ${heroCasa960} 960w, ${heroCasa1280} 1280w, ${heroCasa} 1792w`;

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const tags = cabecalho({
      titulo: "Edu Imob | Minha Casa Minha Vida em Recife",
      descricao: descricaoDaMarca(),
      caminho: "/",
      origem: match.context.origem,
      imagem: IMAGEM_COMPARTILHAMENTO,
      jsonLd: grafoInicio(match.context.origem, IMAGEM_COMPARTILHAMENTO),
    });

    return {
      ...tags,
      links: [
        ...tags.links,
        {
          rel: "preload",
          as: "image",
          href: heroCasa1280,
          imageSrcSet: heroSrcSet,
          imageSizes: "100vw",
          type: "image/webp",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Index,
});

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
const FOTOS_CATEGORIA = [imovelPina, imovelStudio, imovelBoaViagem] as const;

type CategoriaHome = {
  name: string;
  description: string;
  icon: typeof Home;
  image: string;
  alt: string;
  slug: string;
};

function iconeDaCategoria(icone: string, slug: string) {
  const texto = `${icone} ${slug}`.toLowerCase();
  if (texto.includes("trend") || texto.includes("invest")) return TrendingUp;
  if (texto.includes("gavel") || texto.includes("leil")) return Gavel;
  return Home;
}

function categoriasDaHome(categorias: CategoriaPublica[]): CategoriaHome[] {
  return categorias.map((categoria, index) => ({
    name: categoria.nome,
    description: categoria.descricao,
    icon: iconeDaCategoria(categoria.icone, categoria.slug),
    image: categoria.capaUrl || FOTOS_CATEGORIA[index % FOTOS_CATEGORIA.length] || imovelPina,
    alt: categoria.nome,
    slug: categoria.slug,
  }));
}

function CartaoCategoria({ category }: { category: CategoriaHome }) {
  const Icon = category.icon;

  return (
    <Link
      to="/imoveis"
      search={{ categoria: category.slug }}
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
    </Link>
  );
}

const categories: CategoriaHome[] = [
  {
    name: "Minha Casa Minha Vida",
    description:
      "Primeira moradia com subsídio do governo e financiamento facilitado pela Caixa.",
    icon: Home,
    image: imovelPina,
    alt: "Sala ilustrativa de apartamento compacto e acolhedor do Minha Casa Minha Vida",
    slug: categoriaDoTipo.mcmv,
  },
  {
    name: "Investimento",
    description:
      "Imóveis com bom potencial de valorização e renda para quem quer investir.",
    icon: TrendingUp,
    image: imovelStudio,
    alt: "Interior ilustrativo de studio moderno, ideal para investimento",
    slug: categoriaDoTipo.investimento,
  },
  {
    name: "Imóveis de leilão",
    description:
      "Imóveis usados com valores abaixo do mercado, com todo o suporte na arrematação.",
    icon: Gavel,
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento usado à venda em leilão",
    slug: categoriaDoTipo.leilao,
  },
];

function Perguntas() {
  return (
    <section id="perguntas" className="border-t border-border pt-28">
      <div className="mx-auto max-w-3xl px-5">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
          Perguntas frequentes
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          A Edu Imob tira suas dúvidas.
        </h2>

        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card">
          {perguntasFrequentes().map((item) => (
            <details key={item.pergunta} className="group px-6 py-5">
              <summary className="cursor-pointer list-none font-display text-lg font-semibold marker:content-none">
                <span className="flex items-start justify-between gap-4">
                  {item.pergunta}
                  <span
                    aria-hidden="true"
                    className="text-brand-orange transition group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.resposta}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <div className="text-brand-orange tracking-widest">★★★★★</div>
  );
}

const passosEducar = [
  {
    numero: "01",
    titulo: "Entender você",
    texto: "Você chama no WhatsApp e conta o que procura. Sem compromisso.",
  },
  {
    numero: "02",
    titulo: "Descobrir seu cenário",
    texto: "Calculamos renda, FGTS, subsídio, entrada e parcela.",
  },
  {
    numero: "03",
    titulo: "Unir ao imóvel certo",
    texto:
      "Indicamos a opção que cabe na sua vida. Comissão nunca muda a recomendação.",
  },
  {
    numero: "04",
    titulo: "Avançar juntos",
    texto: "Cuidamos da papelada e seguimos com você até as chaves.",
  },
] as const;

function MetodoEducar() {
  return (
    <section
      id="metodo"
      className="relative overflow-hidden bg-navy py-28 text-navy-foreground"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-drift rounded-full bg-brand-orange/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Reveal>
            <div
              className="relative mx-auto w-full max-w-xl overflow-hidden"
              style={{ aspectRatio: "1638 / 509" }}
            >
              <img
                src={logoEducar}
                alt="Método EDUCAR"
                width={2000}
                height={2000}
                loading="lazy"
                className="absolute max-w-none"
                style={{
                  width: "122.1%",
                  left: "-11.05%",
                  top: "-147.54%",
                }}
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
              Método EDUCAR
            </p>

            <h2 className="mt-3 font-display text-4xl font-bold leading-tight">
              Não vendemos apenas imóveis. 
              <br />
              Ajudamos você a tomar a melhor
              decisão.
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
              Na Edu Imob, tudo começa pelo Método EDUCAR: primeiro entendemos
              você, depois indicamos o imóvel certo para a sua realidade.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Como funciona
          </p>
        </Reveal>

        <ol className="mt-10 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
          {passosEducar.map((passo, index) => (
            <li key={passo.numero} className="h-full">
              <Reveal delay={index * 100} className="h-full">
                <div className="h-full border-t border-navy-foreground/20 pt-6">
                  <span className="font-display text-sm font-semibold tracking-widest text-brand-orange">
                    {passo.numero}
                  </span>

                  <h3 className="mt-3 font-display text-xl font-semibold">
                    {passo.titulo}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70">
                    {passo.texto}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Index() {
  const [start, setStart] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [localidades, setLocalidades] = useState(() => opcoesLocalidade(imoveis));
  const [categorias, setCategorias] = useState(categories);
  const [carouselCategorias, setCarouselCategorias] = useState<CarouselApi>();
  const usarCarrosselCategorias = categorias.length > 3;

  useEffect(() => {
    let ativo = true;
    fetchCatalog()
      .then((resposta) => {
        if (!ativo) return;
        const opcoes = opcoesLocalidade([
          ...resposta.empreendimentos,
          ...resposta.imoveis,
        ]);
        if (opcoes.length > 0) setLocalidades(opcoes);
        if (resposta.categorias && resposta.categorias.length > 0) {
          setCategorias(categoriasDaHome(resposta.categorias));
        }
      })
      .catch(() => undefined);
    return () => {
      ativo = false;
    };
  }, []);

  useEffect(() => {
    const quadro = window.requestAnimationFrame(() => carouselCategorias?.reInit());
    return () => window.cancelAnimationFrame(quadro);
  }, [carouselCategorias, categorias.length, usarCarrosselCategorias]);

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

  return (
    <div className="overflow-x-clip font-sans text-foreground">
      <SiteHeader />

      {/* INÍCIO */}
      <section
        id="inicio"
        className="relative grid min-h-screen overflow-hidden bg-background pb-16 pt-20 lg:flex lg:flex-col lg:justify-center lg:bg-transparent lg:pb-0 lg:pt-24"
      >
        <div className="relative min-h-[100vw] lg:contents">
          <img
            src={heroCasa1280}
            srcSet={heroSrcSet}
            sizes="100vw"
            width={1792}
            height={1008}
            alt="Casal da Edu Imob sentado no sofá, sorrindo"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[center_28%] lg:inset-0"
          />

          {/* Véu mobile */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/72 via-background/38 to-background/10 lg:hidden" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-background/80 via-background/45 to-transparent lg:hidden" />

          {/* Gradientes desktop */}
          <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-background via-background/62 to-background/10 lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-48 bg-linear-to-t from-background to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-background/70 via-background/25 to-transparent lg:block" />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 pt-8 lg:pb-0 lg:pt-0">
            <Reveal>
              <div className="max-w-2xl">
                <span className="inline-block max-w-full rounded-full border border-primary/20 bg-card px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                  imobiliária em Recife · PE - CRESCI 23201J
                </span>

                <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
                Encontre o{" "}
                  <span className="text-primary">imóvel certo</span> para o seu momento
                  <span className="text-brand-orange">.</span>
                </h1>

                <p className="mt-4 max-w-xl text-lg text-foreground/80 lg:text-muted-foreground">
                Comprar, alugar ou investir: pesquise imóveis selecionados e conte com uma consultoria que entende você antes de indicar.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 animate-drift rounded-full bg-brand-orange/10 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 lg:pt-0">
          <Reveal>
            <HeroFiltro localidades={localidades} />

            <p className="mt-3 max-w-4xl text-sm text-foreground/70 lg:text-muted-foreground">
              Não sabe por onde começar? Fale com um consultor. A consultoria é gratuita.
            </p>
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

      <MetodoEducar />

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

            <Link
              to="/imoveis"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5"
            >
              Ver todos imóveis
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {usarCarrosselCategorias ? (
            <Reveal className="mt-14">
              <Carousel
                key={categorias.map((category) => category.slug).join("-")}
                setApi={setCarouselCategorias}
                opts={{ align: "start" }}
                className="sm:px-16"
                aria-label="Categorias de imóveis"
              >
                <CarouselContent>
                  {categorias.map((category) => (
                    <CarouselItem
                      key={category.slug}
                      className="basis-full sm:basis-1/2 lg:basis-1/3"
                    >
                      <CartaoCategoria category={category} />
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <div className="mt-5 flex justify-center gap-3 sm:pointer-events-none sm:absolute sm:inset-0 sm:mt-0 sm:block">
                  <CarouselPrevious
                    aria-label="Categoria anterior"
                    className="pointer-events-auto static top-auto left-auto z-10 h-11 w-11 translate-none border-border bg-card shadow-md sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2"
                  />
                  <CarouselNext
                    aria-label="Próxima categoria"
                    className="pointer-events-auto static top-auto right-auto z-10 h-11 w-11 translate-none border-border bg-card shadow-md sm:absolute sm:top-1/2 sm:right-0 sm:-translate-y-1/2"
                  />
                </div>
              </Carousel>
            </Reveal>
          ) : (
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {categorias.map((category, index) => (
                <Reveal
                  key={category.slug}
                  delay={index * 100}
                  className="h-full"
                >
                  <CartaoCategoria category={category} />
                </Reveal>
              ))}
            </div>
          )}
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
                Quem comprou com a gente, recomenda. Depoimentos reais.
              </p>

              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Avaliações reais de clientes no <br /> Google.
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
              <a
                key={review.url}
                href={review.url}
                target="_blank"
                rel="noreferrer"
                className="block h-full cursor-pointer rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-(--shadow-soft)"
              >
                <figure>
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
                      <span className="block text-xs font-normal text-muted-foreground">
                        via Google
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </a>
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

      <Perguntas />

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

            <address className="mt-10 space-y-6 not-italic">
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
            </address>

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

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}