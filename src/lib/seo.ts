import {
  formatarPreco,
  imoveis,
  tipoLabel,
  TIPOS_IMOVEL,
  type Imovel,
  type TipoImovel,
} from "./imoveis";

export const MARCA = "Imobiliária Edu Imob";

export const IMAGEM_COMPARTILHAMENTO = "/logo-edu-imob.jpg";
export const IMAGEM_COMPARTILHAMENTO_LARGURA = "1200";
export const IMAGEM_COMPARTILHAMENTO_ALTURA = "1200";
export const IMAGEM_COMPARTILHAMENTO_ALT = "Logo da Edu Imob";

export const CONTATO = {
  nome: "Edu Imob",
  telefoneExibicao: "(81) 98736-0578",
  telefoneE164: "+5581987360578",
  whatsapp: "https://wa.me/5581987360578",
  instagram: "https://www.instagram.com/imobiliaria_eduimob/",
  youtube: "https://www.youtube.com/@ImoveisEduImob",
  maps: "https://www.google.com/maps/search/?api=1&query=Av.+Herculano+Bandeira,+383+-+Pina,+Recife+-+PE,+51110-131",
  logradouro: "Av. Herculano Bandeira, 383",
  bairro: "Pina",
  cidade: "Recife",
  estado: "PE",
  cep: "51110-131",
} as const;

const VIDEOS = [
  {
    nome: "Oportunidade de 1 quarto em Boa Viagem, Recife",
    url: "https://www.youtube.com/watch?v=HG8iHDMMadw",
    miniatura: "https://i.ytimg.com/vi/HG8iHDMMadw/hqdefault.jpg",
  },
  {
    nome: "Oportunidade de 2 quartos em Piedade, Jaboatão dos Guararapes",
    url: "https://www.youtube.com/watch?v=WZwuHBnDe8Y",
    miniatura: "https://i.ytimg.com/vi/WZwuHBnDe8Y/hqdefault.jpg",
  },
  {
    nome: "Oceana Piedade | Lançamento de 2 quartos",
    url: "https://www.youtube.com/watch?v=7a956PFw3Pw",
    miniatura: "https://i.ytimg.com/vi/7a956PFw3Pw/hqdefault.jpg",
  },
  {
    nome: "Edifício Zafira em Casa Amarela, Recife",
    url: "https://www.youtube.com/watch?v=R5352J_C3vo",
    miniatura: "https://i.ytimg.com/vi/R5352J_C3vo/hqdefault.jpg",
  },
] as const;

export function unirLista(itens: string[]) {
  if (itens.length <= 1) return itens[0] ?? "";
  return `${itens.slice(0, -1).join(", ")} e ${itens[itens.length - 1]}`;
}

function unicos(valores: string[]) {
  return [...new Set(valores)];
}

export function bairrosDaCidade(cidade: string) {
  return unicos(
    imoveis.filter((imovel) => imovel.cidade === cidade).map((imovel) => imovel.bairro),
  );
}

export function textoDeAtuacao() {
  const recife = bairrosDaCidade("Recife");
  const jaboatao = bairrosDaCidade("Jaboatão dos Guararapes");
  return `O escritório fica no Pina. Os anúncios atuais estão em ${unirLista(recife)}, Recife, e em ${unirLista(jaboatao)}, Jaboatão dos Guararapes.`;
}

export function enderecoCompleto() {
  return `${CONTATO.logradouro} - ${CONTATO.bairro}, ${CONTATO.cidade} - ${CONTATO.estado}, ${CONTATO.cep}`;
}

export function descricaoDaMarca() {
  return "Imobiliária no Pina, Recife. A Edu Imob apresenta Minha Casa Minha Vida, imóveis para investimento e de leilão.";
}

export type PerguntaFrequente = {
  pergunta: string;
  resposta: string;
};

export function perguntasFrequentes(): PerguntaFrequente[] {
  return [
    {
      pergunta: "Quem pode comprar pelo Minha Casa Minha Vida?",
      resposta:
        "Famílias com renda dentro das faixas do programa e sem imóvel próprio. A gente confirma seu enquadramento na consultoria gratuita.",
    },
    {
      pergunta: "Quanto consigo de subsídio?",
      resposta:
        "Depende da sua renda e do imóvel. Em Pernambuco, o Morar Bem pode somar ao benefício federal. Fazemos sua simulação gratuita, sem promessa vazia.",
    },
    {
      pergunta: "Preciso ter entrada guardada?",
      resposta:
        "Nem sempre tudo de uma vez. Entrada pode usar FGTS, subsídio e parcelamento na obra. Montamos o plano que cabe no seu bolso.",
    },
    {
      pergunta: "Preciso ter renda comprovada?",
      resposta:
        "Sim: carteira assinada, contracheque, extratos bancários, pró-labore ou imposto de renda. Bolsa Família não conta como renda para financiamento.",
    },
    {
      pergunta: "Posso juntar renda com outra pessoa?",
      resposta:
        "Pode, com cônjuge, familiares e até sem parentesco, conforme o banco. Isso aumenta seu poder de compra.",
    },
    {
      pergunta: "Posso usar meu FGTS?",
      resposta:
        "Se tiver saldo e atender às regras, sim. Ele ajuda na entrada e reduz o financiamento.",
    },
    {
      pergunta: "A consultoria é paga?",
      resposta:
        "Não, é gratuita. Nossa remuneração vem da construtora ou do vendedor e nunca muda a recomendação que fazemos para você.",
    },
    {
      pergunta: "Vocês são de uma construtora só?",
      resposta:
        "Não. Somos imobiliária e trabalhamos com várias construtoras e imóveis usados, para indicar o melhor para o seu perfil.",
    },
    {
      pergunta: "Trabalham com usados e leilão?",
      resposta:
        "Sim, além dos lançamentos. Em todos os casos, primeiro entendemos você, depois indicamos.",
    },
    {
      pergunta: "Quanto tempo leva a compra?",
      resposta:
        "Com a documentação completa, em geral algumas semanas até a assinatura. Você sempre sabe o próximo passo.",
    },
    {
      pergunta: "Depois de assinar, vocês somem?",
      resposta:
        "Não. Acompanhamos financiamento, obra, vistoria e entrega das chaves. Não vendemos imóveis, ajudamos você a tomar a melhor decisão.",
    },
    {
      pergunta: "Como começo?",
      resposta:
        "Chama no WhatsApp, conta seu momento e fazemos seu diagnóstico e simulação gratuita, sem compromisso.",
    },
  ];
}

export function tituloCatalogo(tipo?: TipoImovel) {
  if (tipo === "mcmv") return "Minha Casa Minha Vida em Recife | Edu Imob";
  if (tipo === "investimento") return "Imóveis para investimento em Recife | Edu Imob";
  if (tipo === "leilao") return "Imóveis de leilão em Recife | Edu Imob";
  return "Imóveis à venda em Recife | Edu Imob";
}

export function descricaoCatalogo(tipo?: TipoImovel) {
  if (!tipo) {
    return "Apartamentos à venda em Recife e Jaboatão dos Guararapes: Minha Casa Minha Vida, investimentos e leilões. Escritório da Edu Imob no Pina.";
  }

  const doTipo = imoveis.filter((imovel) => imovel.tipo === tipo);
  const cidades = unicos(doTipo.map((imovel) => imovel.cidade));
  const lugares =
    cidades.length === 1
      ? `${unirLista(unicos(doTipo.map((imovel) => imovel.bairro)))}, ${cidades[0]}`
      : unirLista(
          cidades.map(
            (cidade) =>
              `${unirLista(unicos(doTipo.filter((imovel) => imovel.cidade === cidade).map((imovel) => imovel.bairro)))} (${cidade})`,
          ),
        );

  if (tipo === "mcmv") {
    return `Apartamentos do Minha Casa Minha Vida em ${lugares}. Subsídio e financiamento pela Caixa, com a Edu Imob.`;
  }
  if (tipo === "investimento") {
    return `Imóveis para investimento em ${lugares}. Potencial de valorização e renda, com a Edu Imob.`;
  }
  return `Imóveis de leilão em ${lugares}. Valores abaixo do mercado, com suporte da Edu Imob na arrematação.`;
}

export function caminhoCatalogo(tipo?: TipoImovel) {
  if (!tipo) return "/imoveis";
  return `/imoveis?tipo=${tipo}`;
}

export function tituloImovel(imovel: Imovel) {
  const nomeJaTemBairro = imovel.nome
    .toLocaleLowerCase("pt-BR")
    .includes(imovel.bairro.toLocaleLowerCase("pt-BR"));
  if (nomeJaTemBairro) return `${imovel.nome} | ${imovel.cidade} | Edu Imob`;
  return `${imovel.nome} em ${imovel.bairro} | Edu Imob`;
}

export function descricaoImovel(imovel: Imovel) {
  const complemento = " Fotos ilustrativas. Confirme com a Edu Imob.";
  const base = imovel.descricao.trim();
  if (base.length + complemento.length <= 160) return `${base}${complemento}`;
  return limitar(base, 155);
}

export function limitar(texto: string, maximo: number) {
  if (texto.length <= maximo) return texto;
  const corte = texto.slice(0, maximo - 1);
  const espaco = corte.lastIndexOf(" ");
  return `${(espaco > 40 ? corte.slice(0, espaco) : corte).trimEnd()}…`;
}

export function urlAbsoluta(origem: string, caminho: string) {
  if (caminho.startsWith("http://") || caminho.startsWith("https://")) return caminho;
  if (!origem) return caminho;
  return `${origem}${caminho.startsWith("/") ? caminho : `/${caminho}`}`;
}

type MetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

type LinkTag = { rel: string; href: string };

type ScriptTag = { type: string; children: string };

export function cabecalho(opcoes: {
  titulo: string;
  descricao: string;
  caminho: string;
  origem: string;
  imagem?: string;
  indexar?: boolean;
  jsonLd?: unknown;
}) {
  const canonico = urlAbsoluta(opcoes.origem, opcoes.caminho);
  const indexar = opcoes.indexar !== false;
  const imagemCaminho = opcoes.imagem ?? IMAGEM_COMPARTILHAMENTO;
  const meta: MetaTag[] = [
    { title: opcoes.titulo },
    { name: "description", content: opcoes.descricao },
    {
      name: "robots",
      content: indexar
        ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        : "noindex, follow",
    },
    { property: "og:title", content: opcoes.titulo },
    { property: "og:description", content: opcoes.descricao },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:site_name", content: MARCA },
    { property: "og:url", content: canonico },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: opcoes.titulo },
    { name: "twitter:description", content: opcoes.descricao },
  ];

  if (opcoes.origem) {
    const imagem = urlAbsoluta(opcoes.origem, imagemCaminho);
    const imagemPadrao = imagemCaminho === IMAGEM_COMPARTILHAMENTO;
    meta.push(
      { property: "og:image", content: imagem },
      { property: "og:image:alt", content: IMAGEM_COMPARTILHAMENTO_ALT },
      { name: "twitter:image", content: imagem },
    );
    if (imagemPadrao) {
      meta.push(
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:width", content: IMAGEM_COMPARTILHAMENTO_LARGURA },
        { property: "og:image:height", content: IMAGEM_COMPARTILHAMENTO_ALTURA },
      );
    }
  }

  const links: LinkTag[] = [{ rel: "canonical", href: canonico }];
  const scripts: ScriptTag[] = [];
  if (opcoes.jsonLd) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(opcoes.jsonLd).replace(/</g, "\\u003c"),
    });
  }

  return { meta, links, scripts };
}

function idDaMarca(origem: string) {
  return `${urlAbsoluta(origem, "/")}#imobiliaria`;
}

function enderecoSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: `${CONTATO.logradouro}, ${CONTATO.bairro}`,
    addressLocality: CONTATO.cidade,
    addressRegion: CONTATO.estado,
    postalCode: CONTATO.cep,
    addressCountry: "BR",
  };
}

export function grafoInicio(origem: string, imagem?: string) {
  const url = urlAbsoluta(origem, "/");
  const imagemAbsoluta = imagem ? urlAbsoluta(origem, imagem) : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": idDaMarca(origem),
        name: CONTATO.nome,
        url,
        image: imagemAbsoluta,
        description: descricaoDaMarca(),
        telephone: CONTATO.telefoneE164,
        currenciesAccepted: "BRL",
        address: enderecoSchema(),
        hasMap: CONTATO.maps,
        areaServed: [
          { "@type": "City", name: "Recife" },
          { "@type": "City", name: "Jaboatão dos Guararapes" },
        ],
        knowsAbout: [
          "Minha Casa Minha Vida",
          "Imóveis para investimento",
          "Imóveis de leilão",
          "Financiamento imobiliário pela Caixa",
        ],
        sameAs: [CONTATO.instagram, CONTATO.youtube, CONTATO.maps],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#site`,
        name: CONTATO.nome,
        url,
        inLanguage: "pt-BR",
        description: descricaoDaMarca(),
        publisher: { "@id": idDaMarca(origem) },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#perguntas`,
        url: `${url}#perguntas`,
        isPartOf: { "@id": `${url}#site` },
        mainEntity: perguntasFrequentes().map((item) => ({
          "@type": "Question",
          name: item.pergunta,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.resposta,
          },
        })),
      },
      {
        "@type": "ItemList",
        name: "Categorias de imóveis da Edu Imob",
        itemListElement: TIPOS_IMOVEL.map((tipo, indice) => ({
          "@type": "ListItem",
          position: indice + 1,
          name: tipoLabel[tipo],
          url: urlAbsoluta(origem, caminhoCatalogo(tipo)),
        })),
      },
      ...VIDEOS.map((video) => ({
        "@type": "VideoObject",
        name: video.nome,
        url: video.url,
        thumbnailUrl: video.miniatura,
        publisher: { "@id": idDaMarca(origem) },
      })),
    ],
  };
}

export function grafoCatalogo(origem: string, tipo?: TipoImovel) {
  const lista = tipo ? imoveis.filter((imovel) => imovel.tipo === tipo) : imoveis;
  const caminho = caminhoCatalogo(tipo);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: tituloCatalogo(tipo),
        description: descricaoCatalogo(tipo),
        url: urlAbsoluta(origem, caminho),
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${urlAbsoluta(origem, "/")}#site` },
        about: { "@id": idDaMarca(origem) },
      },
      {
        "@type": "ItemList",
        name: tituloCatalogo(tipo),
        numberOfItems: lista.length,
        itemListElement: lista.map((imovel, indice) => ({
          "@type": "ListItem",
          position: indice + 1,
          url: urlAbsoluta(origem, `/imoveis/${imovel.id}`),
          name: `${imovel.nome}, ${imovel.bairro}`,
        })),
      },
      trilha(origem, [
        { nome: "Início", caminho: "/" },
        { nome: "Imóveis", caminho: "/imoveis" },
        ...(tipo
          ? [{ nome: tipoLabel[tipo], caminho }]
          : []),
      ]),
    ],
  };
}

export function grafoImovel(origem: string, imovel: Imovel) {
  const caminho = `/imoveis/${imovel.id}`;
  const url = urlAbsoluta(origem, caminho);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Apartment", "RealEstateListing"],
        name: imovel.nome,
        description: imovel.descricao,
        url,
        image: imovel.fotos.map((foto) => urlAbsoluta(origem, foto.src)),
        address: {
          "@type": "PostalAddress",
          streetAddress: imovel.endereco,
          addressLocality: imovel.cidade,
          addressRegion: "PE",
          addressCountry: "BR",
        },
        floorSize: {
          "@type": "QuantitativeValue",
          value: imovel.area,
          unitCode: "MTK",
        },
        numberOfRooms: Math.max(imovel.quartos, 1),
        numberOfBathroomsTotal: imovel.banheiros,
        category: tipoLabel[imovel.tipo],
        offers: {
          "@type": "Offer",
          price: imovel.precoApartir,
          priceCurrency: "BRL",
          availability: "https://schema.org/LimitedAvailability",
          seller: { "@id": idDaMarca(origem) },
          url,
        },
      },
      trilha(origem, [
        { nome: "Início", caminho: "/" },
        { nome: "Imóveis", caminho: "/imoveis" },
        { nome: tipoLabel[imovel.tipo], caminho: caminhoCatalogo(imovel.tipo) },
        { nome: imovel.nome, caminho },
      ]),
    ],
  };
}

function trilha(
  origem: string,
  itens: { nome: string; caminho: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nome,
      item: urlAbsoluta(origem, item.caminho),
    })),
  };
}

function escaparXml(valor: string) {
  return valor
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function urlsDoSite() {
  return [
    { caminho: "/", prioridade: "1.0" },
    { caminho: "/imoveis", prioridade: "0.9" },
    ...TIPOS_IMOVEL.map((tipo) => ({
      caminho: caminhoCatalogo(tipo),
      prioridade: "0.8",
    })),
    ...imoveis.map((imovel) => ({
      caminho: `/imoveis/${imovel.id}`,
      prioridade: "0.7",
    })),
  ];
}

export function sitemapXml(origem: string) {
  const urls = urlsDoSite()
    .map(
      (item) =>
        `  <url><loc>${escaparXml(urlAbsoluta(origem, item.caminho))}</loc></url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function robotsTxt(origem: string) {
  return `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${urlAbsoluta(origem, "/sitemap.xml")}
`;
}

export function llmsTxt(origem: string) {
  const perguntas = perguntasFrequentes()
    .map((item) => `### ${item.pergunta}\n${item.resposta}`)
    .join("\n\n");

  const anuncios = imoveis
    .map(
      (imovel) =>
        `- [${imovel.nome}](${urlAbsoluta(origem, `/imoveis/${imovel.id}`)}): ${imovel.resumo} ${imovel.bairro}, ${imovel.cidade}. ${tipoLabel[imovel.tipo]}. ${imovel.area} m². A partir de ${formatarPreco(imovel.precoApartir)}. Fotos ilustrativas.`,
    )
    .join("\n");

  return `# Edu Imob

> ${descricaoDaMarca()} ${textoDeAtuacao()} As fotos e as plantas do site são ilustrativas.

## Contato

- Endereço: ${enderecoCompleto()}
- Telefone e WhatsApp: ${CONTATO.telefoneExibicao} (${CONTATO.whatsapp})
- Instagram: ${CONTATO.instagram}
- YouTube: ${CONTATO.youtube}
- Mapa: ${CONTATO.maps}

## Páginas

- [Início](${urlAbsoluta(origem, "/")}): apresentação da imobiliária, processo de compra e contato.
- [Imóveis](${urlAbsoluta(origem, "/imoveis")}): catálogo de apartamentos em Recife e Jaboatão dos Guararapes.
- [Minha Casa Minha Vida](${urlAbsoluta(origem, caminhoCatalogo("mcmv"))}): apartamentos com subsídio e financiamento pela Caixa.
- [Para investimentos](${urlAbsoluta(origem, caminhoCatalogo("investimento"))}): imóveis com potencial de valorização e renda.
- [Imóveis de leilão](${urlAbsoluta(origem, caminhoCatalogo("leilao"))}): imóveis usados com suporte na arrematação.

## Perguntas frequentes

${perguntas}

## Anúncios

${anuncios}
`;
}
