import { useEffect, useState, type ReactNode } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BedDouble,
  CarFront,
  ChevronDown,
  MapPin,
  Ruler,
} from "lucide-react";

import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";
import imovelPiedade from "../assets/imovel-piedade.webp";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "../components/ui/carousel";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { cn } from "../lib/utils";
import { fetchCatalog } from "../lib/catalog";
import { cardParaImovel } from "../lib/catalog-imovel";
import {
  FAIXAS_METRAGEM,
  FAIXAS_PRECO,
  filtrarImoveis,
  isFaixaMetragem,
  isFaixaPreco,
  isLocalidade,
  isQuartosFiltro,
  isRegiao,
  isSuitesFiltro,
  isTipoImovel,
  isVagasFiltro,
  isVarandaFiltro,
  opcoesLocalidade,
  opcoesQuartos,
  rotuloLocalidade,
  opcoesSuites,
  opcoesVagas,
  REGIOES,
  rotuloQuartos,
  rotuloSuites,
  rotuloVagas,
  tipoLabel,
  TIPOS_IMOVEL,
  type Imovel,
  type FaixaMetragem,
  type FaixaPreco,
  type FiltroImoveis,
  type QuartosFiltro,
  type Regiao,
  type SuitesFiltro,
  type TipoImovel,
  type VagasFiltro,
  type VarandaFiltro,
} from "../lib/imoveis";
import {
  cabecalho,
  caminhoCatalogo,
  descricaoCatalogo,
  grafoCatalogo,
  tituloCatalogo,
} from "../lib/seo";

type ImoveisSearch = FiltroImoveis;

/* Quantos imóveis aparecem no carrossel antes do botão "Ver mais" */
const LIMITE_CARROSSEL = 6;

const FOTOS_HERO = [
  {
    src: imovelPina,
    alt: "Sala ilustrativa de apartamento no Pina",
  },
  {
    src: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento com vista para o mar em Boa Viagem",
  },
  {
    src: imovelStudio,
    alt: "Interior ilustrativo de studio no Recife",
  },
  {
    src: imovelPiedade,
    alt: "Ambiente ilustrativo de apartamento litorâneo em Piedade",
  },
] as const;

function lerNumero<T extends number>(
  value: unknown,
  validar: (value: unknown) => value is T,
): T | undefined {
  if (!validar(value)) return undefined;
  return Number(value) as T;
}

export const Route = createFileRoute("/imoveis")({
  validateSearch: (search: Record<string, unknown>): ImoveisSearch => {
    const filtros: ImoveisSearch = {};
    const tipo = search["tipo"];
    const categoria = search["categoria"];
    const regiao = search["regiao"];
    const localidade = search["localidade"];
    const metragem = search["metragem"];
    const quartos = lerNumero(search["quartos"], isQuartosFiltro);
    const vagas = lerNumero(search["vagas"], isVagasFiltro);
    const suites = lerNumero(search["suites"], isSuitesFiltro);
    const varanda = search["varanda"];
    const preco = search["preco"];

    if (typeof categoria === "string" && categoria.trim()) filtros.categoria = categoria.trim();
    if (isTipoImovel(tipo)) filtros.tipo = tipo;
    if (isRegiao(regiao)) filtros.regiao = regiao;
    if (isLocalidade(localidade)) filtros.localidade = localidade.trim();
    if (isFaixaMetragem(metragem)) filtros.metragem = metragem;
    if (quartos !== undefined) filtros.quartos = quartos;
    if (vagas !== undefined) filtros.vagas = vagas;
    if (suites !== undefined) filtros.suites = suites;
    if (isVarandaFiltro(varanda)) filtros.varanda = varanda;
    if (isFaixaPreco(preco)) filtros.preco = preco;

    return filtros;
  },
  head: ({ match }) => {
    const { tipo, regiao, localidade, quartos, metragem, vagas, suites, varanda, preco } =
      match.search;
    const indexar =
      !regiao &&
      !localidade &&
      quartos === undefined &&
      !metragem &&
      vagas === undefined &&
      suites === undefined &&
      varanda === undefined &&
      !preco;

    return cabecalho({
      titulo: tituloCatalogo(tipo),
      descricao: descricaoCatalogo(tipo),
      caminho: caminhoCatalogo(tipo),
      origem: match.context.origem,
      indexar,
      jsonLd: indexar ? grafoCatalogo(match.context.origem, tipo) : undefined,
    });
  },
  component: ImoveisPage,
});

function ImoveisPage() {
  const filtros = Route.useSearch();
  const navigate = useNavigate({ from: "/imoveis" });
  const { tipo } = filtros;
  const [catalogo, setCatalogo] = useState<Imovel[]>([]);
  const [categorias, setCategorias] = useState<{ slug: string; nome: string }[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    fetchCatalog()
      .then((resposta) => {
        if (!ativo) return;
        const cards = [...resposta.empreendimentos, ...resposta.imoveis];
        setCategorias(
          (resposta.categorias ?? []).map((item) => ({
            slug: item.slug,
            nome: item.nome,
          })),
        );
        setCatalogo(cards.map((card) => cardParaImovel(card, imovelPina)));
      })
      .catch(() => {
        if (ativo) setErro("Não foi possível carregar os empreendimentos agora.");
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const lista = filtrarImoveis(filtros, catalogo);
  const destaques = lista.slice(0, LIMITE_CARROSSEL);
  const temFiltro = temAlgumFiltro(filtros);
  const titulo = tipo ? tipoLabel[tipo] : "Todos os imóveis";
  const descricao = descricaoCatalogo(tipo);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const filtroAtivo = JSON.stringify(filtros);

  useEffect(() => {
    const quadro = window.requestAnimationFrame(() => carouselApi?.reInit());
    return () => window.cancelAnimationFrame(quadro);
  }, [carouselApi, filtroAtivo]);

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <SiteHeader />

      <HeroCatalogo
        titulo={titulo}
        descricao={descricao}
        tipo={tipo}
        categorias={categorias}
        categoriaAtual={filtros.categoria}
      />

      <main className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 pb-20">
        <FiltrosCard
          filtros={filtros}
          temFiltro={temFiltro}
          localidades={opcoesLocalidade(catalogo)}
          onChange={(parcial) => {
            navigate({
              search: (anterior) => aplicarFiltro(anterior, parcial),
              resetScroll: false,
            });
          }}
          onLimpar={() => {
            navigate({ search: {}, resetScroll: false });
          }}
        />

        {carregando ? (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            Carregando empreendimentos…
          </p>
        ) : erro ? (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            {erro}
          </p>
        ) : lista.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            Nenhum imóvel com esses filtros. Tente outra combinação ou limpe a busca.
          </p>
        ) : (
          <>
            <section className="mt-10" aria-labelledby="destaques-titulo">
              <h2
                id="destaques-titulo"
                className="font-display text-2xl font-bold md:text-3xl"
              >
                Destaques:
              </h2>
              <Carousel
                key={filtroAtivo}
                setApi={setCarouselApi}
                opts={{ align: "start" }}
                className="mt-6 sm:px-16"
                aria-label="Destaques"
              >
                <CarouselContent>
                  {destaques.map((imovel) => (
                    <CarouselItem
                      key={imovel.id}
                      className="basis-full sm:basis-1/2 lg:basis-1/3"
                    >
                      <CartaoImovel imovel={imovel} />
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <div className="mt-5 flex justify-center gap-3 sm:pointer-events-none sm:absolute sm:inset-0 sm:mt-0 sm:block">
                  <CarouselPrevious
                    aria-label="Destaque anterior"
                    className="pointer-events-auto static top-auto left-auto z-10 h-11 w-11 translate-none border-border bg-card shadow-md sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2"
                  />
                  <CarouselNext
                    aria-label="Próximo destaque"
                    className="pointer-events-auto static top-auto right-auto z-10 h-11 w-11 translate-none border-border bg-card shadow-md sm:absolute sm:top-1/2 sm:right-0 sm:-translate-y-1/2"
                  />
                </div>
              </Carousel>
            </section>

            <section className="mt-16" aria-labelledby="lista-titulo">
              <h2
                id="lista-titulo"
                className="font-display text-2xl font-bold md:text-3xl"
              >
                Lista completa
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {lista.length === 1 ? "1 imóvel" : `${lista.length} imóveis`}
              </p>
              <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lista.map((imovel) => (
                  <li key={imovel.id}>
                    <CartaoImovel imovel={imovel} />
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}

const TAGS_HERO: { tipo: TipoImovel; label: string }[] = [
  { tipo: "mcmv", label: "Minha Casa Minha Vida" },
  { tipo: "investimento", label: "Investimentos" },
  { tipo: "leilao", label: "Leilões" },
];

function HeroCatalogo({
  titulo,
  descricao,
  tipo,
  categorias,
  categoriaAtual,
}: {
  titulo: string;
  descricao: string;
  tipo?: TipoImovel | undefined;
  categorias: { slug: string; nome: string }[];
  categoriaAtual?: string | undefined;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary/35 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 bottom-0 h-56 w-56 rounded-full bg-brand-orange/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-28 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-32 lg:pb-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
            {titulo}
          </p>
          <h1 className="mt-3 max-w-xl font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            Encontre onde você vai morar
            <span className="text-brand-orange">.</span>
          </h1>
          {tipo ? (
            <p className="mt-5 max-w-lg text-base text-navy-foreground/75 md:text-lg">
              {descricao}
            </p>
          ) : (
            <p className="mt-5 max-w-lg text-base text-navy-foreground/75 md:text-lg">
              Apartamentos à venda em Recife e Jaboatão dos Guararapes.
            </p>
          )}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categorias">
            {(categorias.length > 0
              ? categorias.map((tag) => ({
                  id: tag.slug,
                  label: tag.nome,
                  categoria: tag.slug,
                  tipo: undefined as TipoImovel | undefined,
                }))
              : TAGS_HERO.map((tag) => ({
                  id: tag.tipo,
                  label: tag.label,
                  categoria: undefined as string | undefined,
                  tipo: tag.tipo,
                }))
            ).map((tag) => (
              <li key={tag.id}>
                <Link
                  to="/imoveis"
                  search={tag.categoria ? { categoria: tag.categoria } : { tipo: tag.tipo }}
                  aria-current={
                    (tag.categoria && categoriaAtual === tag.categoria) ||
                    (!tag.categoria && tipo === tag.tipo)
                      ? "page"
                      : undefined
                  }
                  className={cn(
                    "inline-flex rounded-full border px-4 py-1.5 text-sm font-semibold transition",
                    (tag.categoria ? categoriaAtual === tag.categoria : tipo === tag.tipo)
                      ? "border-brand-orange bg-brand-orange text-primary-foreground"
                      : "border-navy-foreground/25 bg-navy-foreground/10 text-navy-foreground hover:border-brand-orange",
                  )}
                >
                  {tag.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {FOTOS_HERO.map((foto, indice) => (
            <img
              key={foto.src}
              src={foto.src}
              alt={foto.alt}
              width={640}
              height={480}
              fetchPriority={indice === 0 ? "high" : "low"}
              className={cn(
                "h-36 w-full rounded-2xl object-cover shadow-(--shadow-soft) sm:h-44 lg:h-52",
                indice % 2 === 1 && "mt-6 sm:mt-8",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CartaoImovel({ imovel }: { imovel: Imovel }) {
  return (
    <Link
      to="/imoveis/$id"
      params={{ id: imovel.id }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-500 hover:-translate-y-1 hover:shadow-(--shadow-soft)"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={imovel.image}
          alt={imovel.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-md">
          {tipoLabel[imovel.tipo]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold leading-tight">
          {imovel.nome}
        </h3>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
            aria-hidden="true"
          />
          {imovel.bairro}, {imovel.cidade}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {imovel.resumo}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
          <li className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-primary" aria-hidden="true" />
            {rotuloQuartos(imovel.quartos)}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-primary" aria-hidden="true" />
            {imovel.area} m²
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CarFront className="h-4 w-4 text-primary" aria-hidden="true" />
            {rotuloVagas(imovel.vagas)}
          </li>
        </ul>

        <span className="mt-6 inline-flex items-center justify-between gap-3 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
          Ver detalhes
          <ArrowUpRight className="h-4 w-4 text-brand-orange" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

type ParcialFiltro = {
  tipo?: TipoImovel | "";
  regiao?: Regiao | "";
  localidade?: string;
  quartos?: QuartosFiltro | "";
  metragem?: FaixaMetragem | "";
  vagas?: VagasFiltro | "";
  suites?: SuitesFiltro | "";
  varanda?: VarandaFiltro | "";
  preco?: FaixaPreco | "";
};

function aplicarFiltro(anterior: ImoveisSearch, parcial: ParcialFiltro): ImoveisSearch {
  const proximo: ImoveisSearch = { ...anterior };

  if ("tipo" in parcial) {
    if (parcial.tipo) proximo.tipo = parcial.tipo;
    else delete proximo.tipo;
  }
  if ("regiao" in parcial) {
    if (parcial.regiao) proximo.regiao = parcial.regiao;
    else delete proximo.regiao;
  }
  if ("localidade" in parcial) {
    if (parcial.localidade) proximo.localidade = parcial.localidade;
    else delete proximo.localidade;
  }
  if ("quartos" in parcial) {
    if (parcial.quartos === "") delete proximo.quartos;
    else proximo.quartos = parcial.quartos;
  }
  if ("metragem" in parcial) {
    if (parcial.metragem) proximo.metragem = parcial.metragem;
    else delete proximo.metragem;
  }
  if ("vagas" in parcial) {
    if (parcial.vagas === "") delete proximo.vagas;
    else proximo.vagas = parcial.vagas;
  }
  if ("suites" in parcial) {
    if (parcial.suites === "") delete proximo.suites;
    else proximo.suites = parcial.suites;
  }
  if ("varanda" in parcial) {
    if (parcial.varanda) proximo.varanda = parcial.varanda;
    else delete proximo.varanda;
  }
  if ("preco" in parcial) {
    if (parcial.preco) proximo.preco = parcial.preco;
    else delete proximo.preco;
  }

  return proximo;
}

function temAlgumFiltro(filtros: ImoveisSearch) {
  return (
    Boolean(filtros.tipo) ||
    Boolean(filtros.regiao) ||
    Boolean(filtros.localidade) ||
    filtros.quartos !== undefined ||
    Boolean(filtros.metragem) ||
    filtros.vagas !== undefined ||
    filtros.suites !== undefined ||
    Boolean(filtros.varanda) ||
    Boolean(filtros.preco)
  );
}

function quantidadeMaisFiltros(filtros: ImoveisSearch) {
  return [
    filtros.vagas !== undefined,
    filtros.suites !== undefined,
    Boolean(filtros.varanda),
    Boolean(filtros.preco),
  ].filter(Boolean).length;
}

function FiltrosCard({
  filtros,
  temFiltro,
  localidades,
  onChange,
  onLimpar,
}: {
  filtros: ImoveisSearch;
  temFiltro: boolean;
  localidades: string[];
  onChange: (parcial: ParcialFiltro) => void;
  onLimpar: () => void;
}) {
  const [maisFiltrosAberto, setMaisFiltrosAberto] = useState(
    () => quantidadeMaisFiltros(filtros) > 0,
  );
  const maisFiltros = quantidadeMaisFiltros(filtros);

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-(--shadow-soft) md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold">Filtrar imóveis</h2>
        {temFiltro ? (
          <button
            type="button"
            onClick={onLimpar}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline cursor-pointer"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CampoFiltro id="filtro-localidade" label="Localidade">
          <OpcoesFiltro
            id="filtro-localidade"
            value={filtros.localidade ?? "todas"}
            onValueChange={(valor) =>
              onChange({ localidade: valor === "todas" ? "" : valor })
            }
            opcoes={[
              { value: "todas", label: "Todas" },
              ...[...new Set([...(filtros.localidade ? [filtros.localidade] : []), ...localidades])].map(
                (localidade) => ({
                  value: localidade,
                  label: rotuloLocalidade(localidade),
                }),
              ),
            ]}
          />
        </CampoFiltro>

        <CampoFiltro id="filtro-categoria" label="Categoria">
          <OpcoesFiltro
            id="filtro-categoria"
            value={filtros.tipo ?? "todas"}
            onValueChange={(valor) =>
              onChange({ tipo: valor === "todas" ? "" : (valor as TipoImovel) })
            }
            opcoes={[
              { value: "todas", label: "Todas" },
              ...TIPOS_IMOVEL.map((id) => ({ value: id, label: tipoLabel[id] })),
            ]}
          />
        </CampoFiltro>

        <CampoFiltro id="filtro-regiao" label="Região">
          <OpcoesFiltro
            id="filtro-regiao"
            value={filtros.regiao ?? "todas"}
            onValueChange={(valor) =>
              onChange({
                regiao: valor === "todas" ? "" : (valor as Regiao),
              })
            }
            opcoes={[
              { value: "todas", label: "Todas" },
              ...REGIOES.map((regiao) => ({
                value: regiao.id,
                label: regiao.label,
              })),
            ]}
          />
        </CampoFiltro>

        <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:gap-4 lg:contents">
          <CampoFiltro id="filtro-quartos" label="Quartos">
            <OpcoesFiltro
              id="filtro-quartos"
              compacto
              value={
                filtros.quartos === undefined ? "todos" : String(filtros.quartos)
              }
              onValueChange={(valor) =>
                onChange({
                  quartos: valor === "todos" ? "" : (Number(valor) as QuartosFiltro),
                })
              }
              opcoes={[
                { value: "todos", label: "Todos" },
                ...opcoesQuartos().map((quartos) => ({
                  value: String(quartos),
                  label: rotuloQuartos(quartos),
                })),
              ]}
            />
          </CampoFiltro>

          <CampoFiltro id="filtro-metragem" label="Metragem">
            <OpcoesFiltro
              id="filtro-metragem"
              compacto
              value={filtros.metragem ?? "todas"}
              onValueChange={(valor) =>
                onChange({
                  metragem: valor === "todas" ? "" : (valor as FaixaMetragem),
                })
              }
              opcoes={[
                { value: "todas", label: "Todas" },
                ...FAIXAS_METRAGEM.map((faixa) => ({
                  value: faixa.id,
                  label: faixa.label,
                })),
              ]}
            />
          </CampoFiltro>
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <button
          type="button"
          aria-expanded={maisFiltrosAberto}
          aria-controls="mais-filtros"
          onClick={() => setMaisFiltrosAberto((aberto) => !aberto)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary"
        >
          Mais filtros
          {maisFiltros > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
              {maisFiltros}
            </span>
          ) : null}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition",
              maisFiltrosAberto && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {maisFiltrosAberto ? (
          <div id="mais-filtros" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <CampoFiltro id="filtro-vagas" label="Vagas de garagem">
              <OpcoesFiltro
                id="filtro-vagas"
                value={filtros.vagas === undefined ? "todas" : String(filtros.vagas)}
                onValueChange={(valor) =>
                  onChange({
                    vagas: valor === "todas" ? "" : (Number(valor) as VagasFiltro),
                  })
                }
                opcoes={[
                  { value: "todas", label: "Todas" },
                  ...opcoesVagas().map((vagas) => ({
                    value: String(vagas),
                    label: rotuloVagas(vagas),
                  })),
                ]}
              />
            </CampoFiltro>

            <CampoFiltro id="filtro-suites" label="Suítes">
              <OpcoesFiltro
                id="filtro-suites"
                value={
                  filtros.suites === undefined ? "todas" : String(filtros.suites)
                }
                onValueChange={(valor) =>
                  onChange({
                    suites: valor === "todas" ? "" : (Number(valor) as SuitesFiltro),
                  })
                }
                opcoes={[
                  { value: "todas", label: "Todas" },
                  ...opcoesSuites().map((suites) => ({
                    value: String(suites),
                    label: rotuloSuites(suites),
                  })),
                ]}
              />
            </CampoFiltro>

            <CampoFiltro id="filtro-varanda" label="Varanda">
              <OpcoesFiltro
                id="filtro-varanda"
                value={filtros.varanda ?? "todas"}
                onValueChange={(valor) =>
                  onChange({
                    varanda: valor === "todas" ? "" : (valor as VarandaFiltro),
                  })
                }
                opcoes={[
                  { value: "todas", label: "Todas" },
                  { value: "sim", label: "Com varanda" },
                  { value: "nao", label: "Sem varanda" },
                ]}
              />
            </CampoFiltro>

            <CampoFiltro id="filtro-preco" label="Faixa de preço">
              <OpcoesFiltro
                id="filtro-preco"
                value={filtros.preco ?? "todas"}
                onValueChange={(valor) =>
                  onChange({
                    preco: valor === "todas" ? "" : (valor as FaixaPreco),
                  })
                }
                opcoes={[
                  { value: "todas", label: "Todas" },
                  ...FAIXAS_PRECO.map((faixa) => ({
                    value: faixa.id,
                    label: faixa.label,
                  })),
                ]}
              />
            </CampoFiltro>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function OpcoesFiltro({
  id,
  value,
  onValueChange,
  opcoes,
  compacto = false,
}: {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  opcoes: { value: string; label: string }[];
  compacto?: boolean;
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        id={id}
        className={cn(
          "mt-2 h-auto w-full rounded-xl border-border bg-background px-3 py-3 text-sm font-medium shadow-none focus:border-primary focus:ring-0",
          compacto && "max-sm:px-2.5 max-sm:text-[13px]",
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {opcoes.map((opcao) => (
          <SelectItem key={opcao.value} value={opcao.value} className="cursor-pointer">
            {opcao.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function CampoFiltro({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block cursor-pointer text-xs font-semibold uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}