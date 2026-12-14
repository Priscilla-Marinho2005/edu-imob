import type { ReactNode } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BedDouble,
  CarFront,
  ChevronLeft,
  MapPin,
  Ruler,
} from "lucide-react";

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
import {
  FAIXAS_METRAGEM,
  filtrarImoveis,
  isFaixaMetragem,
  isQuartosFiltro,
  isRegiao,
  isTipoImovel,
  opcoesQuartos,
  REGIOES,
  rotuloQuartos,
  tipoDescricao,
  tipoLabel,
  TIPOS_IMOVEL,
  type FaixaMetragem,
  type FiltroImoveis,
  type QuartosFiltro,
  type Regiao,
  type TipoImovel,
} from "../lib/imoveis";

type ImoveisSearch = FiltroImoveis;

function lerQuartos(value: unknown): QuartosFiltro | undefined {
  if (!isQuartosFiltro(value)) return undefined;
  return Number(value) as QuartosFiltro;
}

export const Route = createFileRoute("/imoveis")({
  validateSearch: (search: Record<string, unknown>): ImoveisSearch => {
    const filtros: ImoveisSearch = {};
    const tipo = search["tipo"];
    const regiao = search["regiao"];
    const metragem = search["metragem"];
    const quartos = lerQuartos(search["quartos"]);

    if (isTipoImovel(tipo)) filtros.tipo = tipo;
    if (isRegiao(regiao)) filtros.regiao = regiao;
    if (isFaixaMetragem(metragem)) filtros.metragem = metragem;
    if (quartos !== undefined) filtros.quartos = quartos;

    return filtros;
  },
  head: ({ match }) => {
    const tipo = match.search.tipo;
    const titulo = tipo
      ? `${tipoLabel[tipo]} | Edu Imob`
      : "Imóveis | Edu Imob";
    const descricao = tipo
      ? tipoDescricao[tipo]
      : "Imóveis Minha Casa Minha Vida, studios e litorais em Recife e região.";

    return {
      meta: [
        { title: titulo },
        { name: "description", content: descricao },
        { property: "og:title", content: titulo },
        { property: "og:description", content: descricao },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ImoveisPage,
});

function ImoveisPage() {
  const filtros = Route.useSearch();
  const navigate = useNavigate({ from: "/imoveis" });
  const { tipo } = filtros;
  const lista = filtrarImoveis(filtros);
  const temFiltro =
    Boolean(filtros.tipo) ||
    Boolean(filtros.regiao) ||
    filtros.quartos !== undefined ||
    Boolean(filtros.metragem);
  const titulo = tipo ? tipoLabel[tipo] : "Todos os imóveis";
  const descricao = tipo
    ? tipoDescricao[tipo]
    : "Minha Casa Minha Vida, studios e imóveis no litoral. Escolha uma categoria ou veja tudo junto.";

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-32">
        <Link
          to="/"
          hash="imoveis"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition hover:text-primary"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Voltar
        </Link>

        <FiltrosCard
          filtros={filtros}
          temFiltro={temFiltro}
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

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-brand-orange">
          Imóveis
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl">
          {titulo}
          <span className="text-brand-orange">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">{descricao}</p>

        <p className="mt-6 text-sm text-muted-foreground">
          {lista.length === 1
            ? "1 imóvel"
            : `${lista.length} imóveis`}
          {" · "}
          Imagens ilustrativas. Confirme disponibilidade com um consultor.
        </p>

        {lista.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            Nenhum imóvel com esses filtros. Tente outra combinação ou limpe a busca.
          </p>
        ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lista.map((imovel) => (
            <li key={imovel.id}>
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
                  <h2 className="font-display text-2xl font-bold leading-tight">
                    {imovel.nome}
                  </h2>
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
                      <BedDouble
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      {rotuloQuartos(imovel.quartos)}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <Ruler className="h-4 w-4 text-primary" aria-hidden="true" />
                      {imovel.area} m²
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <CarFront
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      {imovel.vagas === 0
                        ? "Sem vaga"
                        : imovel.vagas === 1
                          ? "1 vaga"
                          : `${imovel.vagas} vagas`}
                    </li>
                  </ul>

                  <span className="mt-6 inline-flex items-center justify-between gap-3 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                    Ver detalhes
                    <ArrowUpRight
                      className="h-4 w-4 text-brand-orange"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        )}
      </main>

      <WhatsAppFloat />
    </div>
  );
}

function aplicarFiltro(
  anterior: ImoveisSearch,
  parcial: {
    tipo?: TipoImovel | "";
    regiao?: Regiao | "";
    quartos?: QuartosFiltro | "";
    metragem?: FaixaMetragem | "";
  },
): ImoveisSearch {
  const proximo: ImoveisSearch = { ...anterior };

  if ("tipo" in parcial) {
    if (parcial.tipo) proximo.tipo = parcial.tipo;
    else delete proximo.tipo;
  }
  if ("regiao" in parcial) {
    if (parcial.regiao) proximo.regiao = parcial.regiao;
    else delete proximo.regiao;
  }
  if ("quartos" in parcial) {
    if (parcial.quartos === "") delete proximo.quartos;
    else proximo.quartos = parcial.quartos;
  }
  if ("metragem" in parcial) {
    if (parcial.metragem) proximo.metragem = parcial.metragem;
    else delete proximo.metragem;
  }

  return proximo;
}

function FiltrosCard({
  filtros,
  temFiltro,
  onChange,
  onLimpar,
}: {
  filtros: ImoveisSearch;
  temFiltro: boolean;
  onChange: (parcial: {
    tipo?: TipoImovel | "";
    regiao?: Regiao | "";
    quartos?: QuartosFiltro | "";
    metragem?: FaixaMetragem | "";
  }) => void;
  onLimpar: () => void;
}) {
  return (
    <section className="mt-8 rounded-2xl border border-border bg-card p-5 md:p-6">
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
