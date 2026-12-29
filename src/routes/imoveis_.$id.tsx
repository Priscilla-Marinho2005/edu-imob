import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  CarFront,
  MapPin,
  Ruler,
} from "lucide-react";

import imovelFallback from "../assets/imovel-pina.webp";
import { PlantaBaixa } from "../components/PlantaBaixa";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { fetchEmpreendimento, fetchImovel, imovelIdFromSlug } from "../lib/catalog";
import { cardParaImovel } from "../lib/catalog-imovel";
import {
  formatarPreco,
  linkWhatsAppImovel,
  rotuloCategoria,
  rotuloQuartos,
  type Imovel,
} from "../lib/imoveis";
import { cabecalho } from "../lib/seo";

export const Route = createFileRoute("/imoveis_/$id")({
  head: ({ params, match }) =>
    cabecalho({
      titulo: "Imóvel | Edu Imob",
      descricao: "Detalhes do imóvel na Edu Imob, em Recife.",
      caminho: `/imoveis/${params.id}`,
      origem: match.context.origem,
    }),
  component: ImovelPage,
});

function ImovelNaoEncontrado() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-center">
        <h1 className="font-display text-4xl font-bold">Imóvel não encontrado</h1>
        <p className="mt-3 text-muted-foreground">
          Esse anúncio não está mais na lista ou o endereço está incorreto.
        </p>
        <Link
          to="/imoveis"
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Ver todos os imóveis
        </Link>
      </main>
    </div>
  );
}

function ImovelPage() {
  const { id } = Route.useParams();
  const [imovel, setImovel] = useState<Imovel | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [fotoAtual, setFotoAtual] = useState(0);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setImovel(null);
    const imovelId = imovelIdFromSlug(id);
    const pedido = imovelId
      ? fetchImovel(imovelId).then((card) => cardParaImovel(card, imovelFallback))
      : fetchEmpreendimento(id).then((card) => cardParaImovel(card, imovelFallback, card));

    pedido
      .then((item) => {
        if (ativo) setImovel(item);
      })
      .catch(() => {
        if (ativo) setImovel(null);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  useEffect(() => {
    setFotoAtual(0);
  }, [imovel?.id]);

  if (carregando) {
    return (
      <div className="min-h-screen bg-background font-sans text-foreground">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-center text-muted-foreground">
          Carregando empreendimento…
        </main>
      </div>
    );
  }

  if (!imovel) return <ImovelNaoEncontrado />;

  const foto = imovel.fotos[fotoAtual] ?? imovel.fotos[0];
  if (!foto) return <ImovelNaoEncontrado />;

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-32">
        <nav aria-label="Trilha" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="transition hover:text-primary">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/imoveis" className="transition hover:text-primary">
                Imóveis
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              {imovel.categoriaSlug ? (
                <Link
                  to="/imoveis"
                  search={{ categoria: imovel.categoriaSlug }}
                  className="transition hover:text-primary"
                >
                  {rotuloCategoria(imovel) || "Categoria"}
                </Link>
              ) : (
                <span>{rotuloCategoria(imovel) || "Imóvel"}</span>
              )}
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground">{imovel.nome}</li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-3 lg:grid-cols-[1.6fr_0.8fr]">
          <img
            src={foto.src}
            alt={foto.alt}
            className="h-72 w-full rounded-2xl object-cover md:h-112"
          />
          <ul className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {imovel.fotos.map((item, index) => (
              <li key={item.alt}>
                <button
                  type="button"
                  onClick={() => setFotoAtual(index)}
                  aria-label={`Ver foto ${index + 1}: ${item.alt}`}
                  aria-current={index === fotoAtual ? "true" : undefined}
                  className={`h-24 w-full overflow-hidden rounded-xl border-2 lg:h-full ${
                    index === fotoAtual ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img
                    src={item.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Fotos ilustrativas. A planta e o acabamento podem variar.
        </p>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
              {rotuloCategoria(imovel) || "Imóvel"}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              {imovel.nome}
              <span className="text-brand-orange">.</span>
            </h1>
            <p className="mt-3 flex items-start gap-1.5 text-muted-foreground">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange"
                aria-hidden="true"
              />
              {imovel.endereco}
            </p>
          </div>
          <p>
            <span className="text-sm text-muted-foreground">A partir de</span>
            <span className="mt-1 block font-display text-3xl font-bold text-primary">
              {formatarPreco(imovel.precoApartir)}
            </span>
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            [BedDouble, rotuloQuartos(imovel.quartos)],
            [Ruler, `${imovel.area} m²`],
            [Bath, imovel.banheiros === 1 ? "1 banheiro" : `${imovel.banheiros} banheiros`],
            [
              CarFront,
              imovel.vagas === 0
                ? "Sem vaga"
                : imovel.vagas === 1
                  ? "1 vaga"
                  : `${imovel.vagas} vagas`,
            ],
          ].map(([Icon, texto]) => {
            const ItemIcon = Icon as typeof BedDouble;
            return (
              <li
                key={String(texto)}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4"
              >
                <ItemIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-sm font-semibold">{String(texto)}</span>
              </li>
            );
          })}
        </ul>

        <section className="mt-10 max-w-3xl">
          <h2 className="font-display text-2xl font-bold">Sobre o imóvel</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{imovel.descricao}</p>
          <a
            href={linkWhatsAppImovel(imovel.nome)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5"
          >
            Quero este imóvel
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">Ficha técnica</h2>
          <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card">
            {imovel.ficha.map((item) => (
              <div
                key={item.rotulo}
                className="border-b border-border px-4 py-3 odd:border-r sm:px-5 sm:py-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {item.rotulo}
                </dt>
                <dd className="mt-1 font-medium">{item.valor}</dd>
              </div>
            ))}
          </dl>
        </section>

        {imovel.plantas.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">Plantas baixas</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Desenhos ilustrativos, sem escala. Confirme as medidas com um consultor.
          </p>
          <ul className="mt-5 grid gap-6 lg:grid-cols-2">
            {imovel.plantas.map((planta) => (
              <li
                key={planta.nome}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="border-b border-border px-5 py-4">
                  <h3 className="font-display text-xl font-semibold">{planta.nome}</h3>
                  <p className="text-sm text-muted-foreground">{planta.metragem}</p>
                </div>
                <div className="p-4 text-navy">
                  <PlantaBaixa tipo={planta.tipo} />
                </div>
              </li>
            ))}
          </ul>
        </section>
        ) : null}
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
