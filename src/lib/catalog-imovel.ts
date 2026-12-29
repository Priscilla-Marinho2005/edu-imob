import type { CatalogCard, EmpreendimentoPublico } from "./catalog";
import type { Imovel, PlantaBaixa, Regiao, TipoImovel, TipoPlanta } from "./imoveis";
import { formatarPreco, regiaoLabel, rotuloQuartos, rotuloSuites, rotuloVagas } from "./imoveis";

function tipoDe(card: CatalogCard): TipoImovel {
  const daCategoria = `${card.categoriaSlug ?? ""} ${card.categoriaNome ?? ""}`.toLowerCase();
  if (daCategoria.includes("leil")) return "leilao";
  if (daCategoria.includes("invest")) return "investimento";
  if (daCategoria.includes("minha") || daCategoria.includes("mcmv")) return "mcmv";

  const texto = `${card.badge} ${card.tipo ?? ""} ${card.status ?? ""}`.toLowerCase();
  if (texto.includes("leil")) return "leilao";
  if (texto.includes("invest")) return "investimento";
  return "mcmv";
}

function regiaoDe(cidade: string, bairro: string): Regiao {
  const texto = `${cidade} ${bairro}`.toLowerCase();
  if (texto.includes("jaboat")) return "jaboatao";
  if (texto.includes("afogados") || texto.includes("oeste") || texto.includes("casa amarela")) {
    return "zona-oeste";
  }
  if (texto.includes("boa vista") || texto.includes("santo ant") || texto.includes("centro")) {
    return "centro";
  }
  return "zona-sul";
}

function plantaTipo(quartos: number | null): TipoPlanta {
  if (quartos == null || quartos <= 1) return "studio";
  if (quartos === 2) return "dois";
  if (quartos >= 4) return "tres-varanda";
  return "tres";
}

function plantasDe(detalhe?: EmpreendimentoPublico | null): PlantaBaixa[] {
  const tipologias = detalhe?.vitrine?.tipologias ?? [];
  return tipologias.map((item) => ({
    nome: item.nome,
    metragem: item.areaM2 != null ? `${item.areaM2} m²` : "Metragem a confirmar",
    tipo: plantaTipo(item.quartos),
  }));
}

export function cardParaImovel(
  card: CatalogCard,
  fallbackSrc: string,
  detalhe?: EmpreendimentoPublico | null,
): Imovel {
  const bairro = card.bairro || card.localidade || detalhe?.vitrine?.bairro || "Bairro a confirmar";
  const cidade = card.cidade || "Recife";
  const tipo = tipoDe(card);
  const quartos = card.quartos ?? 0;
  const area = card.areaM2 ?? 0;
  const vagas = card.vagas ?? 0;
  const banheiros = card.banheiros ?? 0;
  const suites = card.suites ?? detalhe?.vitrine?.suites ?? 0;
  const preco = card.valor ?? detalhe?.valorReferencia ?? 0;
  const endereco = card.endereco || `${bairro}, ${cidade}`;
  const fotosSrc = card.imagens.length > 0 ? card.imagens : [fallbackSrc];
  const descricao =
    detalhe?.vitrine?.descricao?.trim() ||
    detalhe?.vitrine?.headline?.trim() ||
    `${card.nome} em ${bairro}, ${cidade}.`;
  const varanda = (detalhe?.vitrine?.tipologias ?? []).some((item) =>
    item.nome.toLowerCase().includes("varanda"),
  );
  const base = {
    id: card.slug,
    categoriaSlug: card.categoriaSlug ?? null,
    categoriaNome: card.categoriaNome ?? null,
    nome: card.nome,
    tipo,
    regiao: regiaoDe(cidade, bairro),
    bairro,
    cidade,
    quartos,
    area,
    vagas,
    resumo: card.badge || descricao,
    image: fotosSrc[0] ?? fallbackSrc,
    alt: card.nome,
  };

  return {
    ...base,
    descricao,
    banheiros,
    suites,
    varanda,
    endereco,
    precoApartir: preco,
    fotos: fotosSrc.map((src, index) => ({
      src,
      alt: index === 0 ? card.nome : `${card.nome} — foto ${index + 1}`,
    })),
    plantas: plantasDe(detalhe),
    ficha: [
      { rotulo: "Empreendimento", valor: card.empreendimentoNome || card.nome },
      { rotulo: "A partir de", valor: preco > 0 ? formatarPreco(preco) : "Consulte" },
      { rotulo: "Endereço", valor: endereco },
      { rotulo: "Categoria", valor: card.categoriaNome?.trim() || "Sem categoria" },
      { rotulo: "Bairro", valor: bairro },
      { rotulo: "Cidade", valor: cidade },
      { rotulo: "Região", valor: regiaoLabel(base.regiao) },
      { rotulo: "Área privativa", valor: area > 0 ? `${area} m²` : "A confirmar" },
      { rotulo: "Quartos", valor: rotuloQuartos(quartos) },
      { rotulo: "Suítes", valor: rotuloSuites(suites) },
      { rotulo: "Banheiros", valor: String(banheiros) },
      { rotulo: "Vagas", valor: rotuloVagas(vagas) },
      { rotulo: "Estágio", valor: card.status || card.badge || "Publicado" },
    ],
  };
}
