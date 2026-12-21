import { useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";

import {
  FAIXAS_METRAGEM,
  isFaixaMetragem,
  isQuartosFiltro,
  rotuloLocalidade,
  rotuloQuartos,
  type FaixaMetragem,
  type QuartosFiltro,
} from "../lib/imoveis";

const QUARTOS_PADRAO = [0, 1, 2, 3, 4] as const;

export function HeroFiltro({ localidades }: { localidades: string[] }) {
  const navigate = useNavigate();
  const [localidade, setLocalidade] = useState("");
  const [quartos, setQuartos] = useState("");
  const [metragem, setMetragem] = useState("");
  const opcoesDeQuartos = QUARTOS_PADRAO;

  function verImoveis(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const quartosNumero = quartos === "" ? undefined : Number(quartos);

    navigate({
      to: "/imoveis",
      search: {
        ...(localidade ? { localidade } : {}),
        ...(isQuartosFiltro(quartosNumero) ? { quartos: quartosNumero as QuartosFiltro } : {}),
        ...(isFaixaMetragem(metragem) ? { metragem: metragem as FaixaMetragem } : {}),
      },
    });
  }

  return (
    <form
      onSubmit={verImoveis}
      className="mt-10 w-full max-w-4xl rounded-3xl border border-border bg-card/95 p-3 shadow-(--shadow-soft) backdrop-blur-md sm:p-4"
      aria-label="Filtrar imóveis"
    >
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-end">
        <CampoHero id="hero-localidade" label="Localidade">
          <select
            id="hero-localidade"
            value={localidade}
            onChange={(event) => setLocalidade(event.target.value)}
            className="h-12 w-full cursor-pointer rounded-2xl border border-border bg-background px-3 text-sm font-medium text-foreground outline-none focus:border-primary"
          >
            <option value="">Todas</option>
            {localidades.map((item) => (
              <option key={item} value={item}>
                {rotuloLocalidade(item)}
              </option>
            ))}
          </select>
        </CampoHero>

        <CampoHero id="hero-quartos" label="Quartos">
          <select
            id="hero-quartos"
            value={quartos}
            onChange={(event) => setQuartos(event.target.value)}
            className="h-12 w-full cursor-pointer rounded-2xl border border-border bg-background px-3 text-sm font-medium text-foreground outline-none focus:border-primary"
          >
            <option value="">Todos</option>
            {opcoesDeQuartos.map((item) => (
              <option key={item} value={String(item)}>
                {rotuloQuartos(item)}
              </option>
            ))}
          </select>
        </CampoHero>

        <CampoHero id="hero-metragem" label="Metragem">
          <select
            id="hero-metragem"
            value={metragem}
            onChange={(event) => setMetragem(event.target.value)}
            className="h-12 w-full cursor-pointer rounded-2xl border border-border bg-background px-3 text-sm font-medium text-foreground outline-none focus:border-primary"
          >
            <option value="">Todas</option>
            {FAIXAS_METRAGEM.map((faixa) => (
              <option key={faixa.id} value={faixa.id}>
                {faixa.label}
              </option>
            ))}
          </select>
        </CampoHero>

        <button
          type="submit"
          className="h-12 rounded-2xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-(--shadow-soft) transition hover:-translate-y-0.5 lg:min-w-36 cursor-pointer"
        >
          Ver imóveis
        </button>
      </div>
    </form>
  );
}

function CampoHero({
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
        className="mb-1.5 block cursor-pointer text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
