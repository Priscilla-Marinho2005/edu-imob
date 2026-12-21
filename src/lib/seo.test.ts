import { describe, expect, it } from "vitest";

import { imoveis } from "./imoveis";
import {
  descricaoCatalogo,
  descricaoDaMarca,
  descricaoImovel,
  llmsTxt,
  perguntasFrequentes,
  robotsTxt,
  sitemapXml,
  tituloCatalogo,
  tituloImovel,
} from "./seo";

const ORIGEM = "https://www.imobiliariaeduimoveis.com.br/";

describe("SEO e GEO da Edu Imob", () => {
  it("descreve a imobiliária com local e programa", () => {
    expect(descricaoDaMarca()).toContain("Pina");
    expect(descricaoDaMarca()).toContain("Minha Casa Minha Vida");
    expect(descricaoDaMarca().length).toBeLessThanOrEqual(160);
  });

  it("responde as perguntas frequentes da compra", () => {
    const perguntas = perguntasFrequentes();
    const texto = perguntas
      .map((item) => `${item.pergunta} ${item.resposta}`)
      .join(" ");

    expect(perguntas).toHaveLength(12);
    expect(texto).toContain("Minha Casa Minha Vida");
    expect(texto).toContain("FGTS");
    expect(texto).toContain("WhatsApp");
    expect(texto).toContain("consultoria gratuita");
  });

  it("dá um título próprio para cada categoria indexável", () => {
    expect(tituloCatalogo()).not.toBe(tituloCatalogo("mcmv"));
    expect(tituloCatalogo("investimento")).toContain("investimento");
    expect(descricaoCatalogo("leilao")).toContain("Boa Viagem");
    expect(descricaoCatalogo("leilao")).toContain("leilão");
    expect(descricaoCatalogo("mcmv").length).toBeLessThanOrEqual(170);
  });

  it("inclui bairro no título do anúncio", () => {
    const imovel = imoveis[0];
    if (!imovel) throw new Error("Catálogo vazio");
    expect(tituloImovel(imovel)).toContain(imovel.bairro);
    expect(descricaoImovel(imovel).length).toBeLessThanOrEqual(160);
  });

  it("publica sitemap, robôs e llms.txt com as URLs do catálogo", () => {
    const sitemap = sitemapXml(ORIGEM);
    const guia = llmsTxt(ORIGEM);
    const robos = robotsTxt(ORIGEM);

    expect(sitemap).toContain(`${ORIGEM}/imoveis/vista-boa-viagem`);
    expect(sitemap).toContain(`${ORIGEM}/imoveis?tipo=mcmv`);
    expect(guia).toContain("Herculano Bandeira");
    expect(guia).toContain(`${ORIGEM}/imoveis/studio-boa-vista`);
    expect(robos).toContain(`Sitemap: ${ORIGEM}/sitemap.xml`);
    expect(robos).toContain("User-agent: PerplexityBot");
  });
});
