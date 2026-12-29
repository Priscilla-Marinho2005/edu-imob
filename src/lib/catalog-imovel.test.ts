import { describe, expect, it } from "vitest";

import type { CatalogCard } from "./catalog";
import { cardParaImovel } from "./catalog-imovel";

const cardBase: CatalogCard = {
  kind: "empreendimento",
  id: "1",
  slug: "oceana-piedade",
  nome: "Oceana Piedade",
  cidade: "Jaboatão dos Guararapes",
  endereco: null,
  localidade: "Piedade",
  tipo: "Venda",
  status: "Lançamento",
  badge: "Lançamento",
  quartos: 2,
  banheiros: 1,
  suites: 1,
  vagas: 1,
  areaM2: 50,
  valor: 300000,
  imagens: [],
  categoriaSlug: "investimento",
  categoriaNome: "Investimento",
};

describe("cardParaImovel", () => {
  it("usa a categoria do CRM no anúncio e na ficha", () => {
    const imovel = cardParaImovel(cardBase, "/fallback.webp");

    expect(imovel.categoriaSlug).toBe("investimento");
    expect(imovel.categoriaNome).toBe("Investimento");
    expect(imovel.tipo).toBe("investimento");
    expect(imovel.ficha.find((item) => item.rotulo === "Categoria")?.valor).toBe(
      "Investimento",
    );
  });

  it("não troca a categoria do CRM por Minha Casa Minha Vida", () => {
    const imovel = cardParaImovel(
      {
        ...cardBase,
        categoriaSlug: "imoveis-de-leilao",
        categoriaNome: "Imóveis de Leilão",
      },
      "/fallback.webp",
    );

    expect(imovel.categoriaNome).toBe("Imóveis de Leilão");
    expect(imovel.tipo).toBe("leilao");
  });
});
