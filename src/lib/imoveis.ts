import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";
import imovelPiedade from "../assets/imovel-piedade.webp";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";

export const TIPOS_IMOVEL = ["mcmv", "studio", "litorais"] as const;

export type TipoImovel = (typeof TIPOS_IMOVEL)[number];

export const tipoLabel: Record<TipoImovel, string> = {
  mcmv: "Minha Casa Minha Vida",
  studio: "Studios",
  litorais: "Litorais",
};

export const tipoDescricao: Record<TipoImovel, string> = {
  mcmv: "Apartamentos com subsídio do governo e financiamento facilitado pela Caixa.",
  studio: "Praticidade e localização para morar sozinho ou investir.",
  litorais: "Imóveis perto do mar, com vista e qualidade de vida o ano todo.",
};

export function isTipoImovel(value: unknown): value is TipoImovel {
  return (
    typeof value === "string" &&
    (TIPOS_IMOVEL as readonly string[]).includes(value)
  );
}

export const REGIOES = [
  { id: "zona-sul", label: "Zona Sul" },
  { id: "centro", label: "Centro" },
  { id: "zona-oeste", label: "Zona Oeste" },
  { id: "jaboatao", label: "Jaboatão dos Guararapes" },
] as const;

export type Regiao = (typeof REGIOES)[number]["id"];

export const FAIXAS_METRAGEM = [
  { id: "ate-40", label: "Até 40 m²", min: 0, max: 40 },
  { id: "40-60", label: "40 a 60 m²", min: 40, max: 60 },
  { id: "60-80", label: "60 a 80 m²", min: 60, max: 80 },
  { id: "acima-80", label: "Acima de 80 m²", min: 80, max: Number.POSITIVE_INFINITY },
] as const;

export type FaixaMetragem = (typeof FAIXAS_METRAGEM)[number]["id"];

const QUARTOS_VALIDOS = [0, 1, 2, 3, 4] as const;

export type QuartosFiltro = (typeof QUARTOS_VALIDOS)[number];

export function isRegiao(value: unknown): value is Regiao {
  return (
    typeof value === "string" &&
    REGIOES.some((regiao) => regiao.id === value)
  );
}

export function isFaixaMetragem(value: unknown): value is FaixaMetragem {
  return (
    typeof value === "string" &&
    FAIXAS_METRAGEM.some((faixa) => faixa.id === value)
  );
}

export function isQuartosFiltro(value: unknown): value is QuartosFiltro {
  const numero =
    typeof value === "number"
      ? value
      : typeof value === "string" && value !== ""
        ? Number(value)
        : Number.NaN;

  return (QUARTOS_VALIDOS as readonly number[]).includes(numero);
}

export function regiaoLabel(id: Regiao) {
  return REGIOES.find((regiao) => regiao.id === id)?.label ?? id;
}

export type FotoImovel = {
  src: string;
  alt: string;
};

export type ItemFicha = {
  rotulo: string;
  valor: string;
};

export type TipoPlanta = "studio" | "dois" | "tres" | "tres-varanda";

export type PlantaBaixa = {
  nome: string;
  metragem: string;
  tipo: TipoPlanta;
};

type ImovelBase = {
  id: string;
  nome: string;
  tipo: TipoImovel;
  regiao: Regiao;
  bairro: string;
  cidade: string;
  quartos: number;
  area: number;
  vagas: number;
  resumo: string;
  image: string;
  alt: string;
};

export type Imovel = ImovelBase & {
  descricao: string;
  banheiros: number;
  suites: number;
  endereco: string;
  precoApartir: number;
  fotos: FotoImovel[];
  ficha: ItemFicha[];
  plantas: PlantaBaixa[];
};

const catalogo: ImovelBase[] = [
  {
    id: "residencial-imbiribeira",
    nome: "Residencial Imbiribeira",
    tipo: "mcmv",
    regiao: "zona-sul",
    bairro: "Imbiribeira",
    cidade: "Recife",
    quartos: 2,
    area: 42,
    vagas: 1,
    resumo: "Planta compacta, com subsídio e parcelas pelo programa.",
    image: imovelPina,
    alt: "Sala ilustrativa de apartamento compacto e acolhedor",
  },
  {
    id: "parque-do-pina",
    nome: "Parque do Pina",
    tipo: "mcmv",
    regiao: "zona-sul",
    bairro: "Pina",
    cidade: "Recife",
    quartos: 2,
    area: 45,
    vagas: 1,
    resumo: "Perto de comércio e transporte, com financiamento pela Caixa.",
    image: imovelPina,
    alt: "Sala ilustrativa de apartamento do Minha Casa Minha Vida no Pina",
  },
  {
    id: "jardim-afogados",
    nome: "Jardim Afogados",
    tipo: "mcmv",
    regiao: "zona-oeste",
    bairro: "Afogados",
    cidade: "Recife",
    quartos: 2,
    area: 48,
    vagas: 1,
    resumo: "Dois quartos para quem busca a primeira casa própria.",
    image: imovelPina,
    alt: "Sala ilustrativa de apartamento de dois quartos",
  },
  {
    id: "studio-boa-vista",
    nome: "Studio Boa Vista",
    tipo: "studio",
    regiao: "centro",
    bairro: "Boa Vista",
    cidade: "Recife",
    quartos: 0,
    area: 28,
    vagas: 0,
    resumo: "Studio no centro, pronto para morar ou alugar.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio moderno",
  },
  {
    id: "studio-derby",
    nome: "Studio Derby",
    tipo: "studio",
    regiao: "centro",
    bairro: "Derby",
    cidade: "Recife",
    quartos: 0,
    area: 32,
    vagas: 1,
    resumo: "Planta aberta, com vaga e fácil acesso ao centro.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio com planta aberta",
  },
  {
    id: "studio-santo-amaro",
    nome: "Studio Santo Amaro",
    tipo: "studio",
    regiao: "centro",
    bairro: "Santo Amaro",
    cidade: "Recife",
    quartos: 0,
    area: 26,
    vagas: 0,
    resumo: "Opção enxuta para quem quer morar perto de tudo.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio compacto no Recife",
  },
  {
    id: "vista-boa-viagem",
    nome: "Vista Boa Viagem",
    tipo: "litorais",
    regiao: "zona-sul",
    bairro: "Boa Viagem",
    cidade: "Recife",
    quartos: 3,
    area: 78,
    vagas: 2,
    resumo: "Apartamento perto da orla, com varanda e duas vagas.",
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento com vista para o mar",
  },
  {
    id: "residencial-piedade",
    nome: "Residencial Piedade",
    tipo: "litorais",
    regiao: "jaboatao",
    bairro: "Piedade",
    cidade: "Jaboatão dos Guararapes",
    quartos: 2,
    area: 62,
    vagas: 1,
    resumo: "A poucos minutos da praia, com lazer no condomínio.",
    image: imovelPiedade,
    alt: "Ambiente ilustrativo de apartamento litorâneo em Piedade",
  },
  {
    id: "orla-candeias",
    nome: "Orla de Candeias",
    tipo: "litorais",
    regiao: "jaboatao",
    bairro: "Candeias",
    cidade: "Jaboatão dos Guararapes",
    quartos: 3,
    area: 85,
    vagas: 2,
    resumo: "Três quartos e área de lazer, com a praia por perto.",
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento amplo próximo ao litoral",
  },
];

const extras: Record<
  string,
  {
    descricao: string;
    banheiros: number;
    suites: number;
    endereco: string;
    precoApartir: number;
    posicao: string;
    lazer: string;
    estagio: string;
    plantas: PlantaBaixa[];
    fotos: FotoImovel[];
  }
> = {
  "residencial-imbiribeira": {
    descricao:
      "Apartamento de dois quartos pensado para a primeira casa própria, com sala integrada, cozinha e uma vaga. A localização em Imbiribeira facilita mercado, transporte e o dia a dia da família.",
    banheiros: 1,
    suites: 0,
    endereco: "Av. Mascarenhas de Morais, 2840 - Imbiribeira, Recife - PE",
    precoApartir: 198000,
    posicao: "Nascente",
    lazer: "Playground e salão de festas",
    estagio: "Em construção",
    plantas: [{ nome: "Planta tipo", metragem: "42 m²", tipo: "dois" }],
    fotos: [
      { src: imovelPina, alt: "Sala ilustrativa de apartamento compacto" },
      { src: imovelPiedade, alt: "Ambiente ilustrativo de estar e jantar" },
    ],
  },
  "parque-do-pina": {
    descricao:
      "Opção no Pina com financiamento pela Caixa, perto de comércio e linhas de ônibus. A planta de 45 m² distribui dois quartos, banheiro e uma vaga.",
    banheiros: 1,
    suites: 0,
    endereco: "Rua Antônio Falcão, 415 - Pina, Recife - PE",
    precoApartir: 215000,
    posicao: "Poente",
    lazer: "Playground",
    estagio: "Lançamento",
    plantas: [{ nome: "Planta tipo", metragem: "45 m²", tipo: "dois" }],
    fotos: [
      { src: imovelPina, alt: "Sala ilustrativa de apartamento no Pina" },
      { src: imovelStudio, alt: "Cozinha ilustrativa integrada à sala" },
    ],
  },
  "jardim-afogados": {
    descricao:
      "Dois quartos em Afogados para quem busca a casa própria com parcela acessível. A planta um pouco maior deixa a sala mais confortável.",
    banheiros: 1,
    suites: 1,
    endereco: "Av. Norte Miguel Arraes de Alencar, 920 - Afogados, Recife - PE",
    precoApartir: 229000,
    posicao: "Nascente",
    lazer: "Área verde e playground",
    estagio: "Em construção",
    plantas: [{ nome: "Planta com suíte", metragem: "48 m²", tipo: "dois" }],
    fotos: [
      { src: imovelPina, alt: "Sala ilustrativa de apartamento de dois quartos" },
      { src: imovelPiedade, alt: "Quarto ilustrativo com luz natural" },
    ],
  },
  "studio-boa-vista": {
    descricao:
      "Studio no centro, com planta aberta de estar, cozinha e banheiro. Funciona para morar sozinho ou para renda de aluguel curto.",
    banheiros: 1,
    suites: 0,
    endereco: "Rua da Aurora, 1180 - Boa Vista, Recife - PE",
    precoApartir: 289000,
    posicao: "Frente",
    lazer: "Coworking no térreo",
    estagio: "Pronto para morar",
    plantas: [{ nome: "Planta studio", metragem: "28 m²", tipo: "studio" }],
    fotos: [
      { src: imovelStudio, alt: "Interior ilustrativo de studio moderno" },
      { src: imovelPina, alt: "Detalhe ilustrativo da área social" },
    ],
  },
  "studio-derby": {
    descricao:
      "Studio no Derby com 32 m², vaga e acesso rápido ao centro. A planta separa o banheiro e deixa a área de estar livre.",
    banheiros: 1,
    suites: 0,
    endereco: "Av. Governador Agamenon Magalhães, 640 - Derby, Recife - PE",
    precoApartir: 339000,
    posicao: "Lateral",
    lazer: "Academia",
    estagio: "Pronto para morar",
    plantas: [{ nome: "Planta studio", metragem: "32 m²", tipo: "studio" }],
    fotos: [
      { src: imovelStudio, alt: "Interior ilustrativo de studio com planta aberta" },
      { src: imovelBoaViagem, alt: "Vista ilustrativa a partir da janela" },
    ],
  },
  "studio-santo-amaro": {
    descricao:
      "A opção mais enxuta do centro: 26 m² para quem quer morar perto de trabalho, faculdade e transporte.",
    banheiros: 1,
    suites: 0,
    endereco: "Rua Imperial, 210 - Santo Amaro, Recife - PE",
    precoApartir: 259000,
    posicao: "Fundos",
    lazer: "Não possui",
    estagio: "Pronto para morar",
    plantas: [{ nome: "Planta studio", metragem: "26 m²", tipo: "studio" }],
    fotos: [
      { src: imovelStudio, alt: "Interior ilustrativo de studio compacto" },
      { src: imovelPina, alt: "Sala ilustrativa compacta" },
    ],
  },
  "vista-boa-viagem": {
    descricao:
      "Três quartos perto da orla de Boa Viagem, com varanda, duas vagas e suíte. A planta amplia a sala para receber e ainda reserva um quarto para a família.",
    banheiros: 2,
    suites: 1,
    endereco: "Av. Conselheiro Aguiar, 3120 - Boa Viagem, Recife - PE",
    precoApartir: 890000,
    posicao: "Mar",
    lazer: "Piscina, academia e salão de festas",
    estagio: "Em construção",
    plantas: [
      { nome: "Planta tipo", metragem: "78 m²", tipo: "tres" },
      { nome: "Planta com varanda", metragem: "78 m²", tipo: "tres-varanda" },
    ],
    fotos: [
      { src: imovelBoaViagem, alt: "Sala ilustrativa com vista para o mar" },
      { src: imovelPiedade, alt: "Ambiente ilustrativo de estar próximo à orla" },
      { src: imovelStudio, alt: "Detalhe ilustrativo de quarto" },
    ],
  },
  "residencial-piedade": {
    descricao:
      "Dois quartos em Piedade, a poucos minutos da praia, com lazer no condomínio e uma vaga. A planta equilibra suíte e um segundo quarto.",
    banheiros: 2,
    suites: 1,
    endereco:
      "Av. Bernardo Vieira de Melo, 2450 - Piedade, Jaboatão dos Guararapes - PE",
    precoApartir: 459000,
    posicao: "Nascente",
    lazer: "Piscina e espaço kids",
    estagio: "Lançamento",
    plantas: [{ nome: "Planta com suíte", metragem: "62 m²", tipo: "dois" }],
    fotos: [
      { src: imovelPiedade, alt: "Ambiente ilustrativo de apartamento em Piedade" },
      { src: imovelBoaViagem, alt: "Sala ilustrativa com luz da orla" },
    ],
  },
  "orla-candeias": {
    descricao:
      "Três quartos em Candeias, com área de lazer e a praia por perto. São 85 m², duas vagas e suíte na planta principal.",
    banheiros: 2,
    suites: 1,
    endereco:
      "Av. Bernardo Vieira de Melo, 5680 - Candeias, Jaboatão dos Guararapes - PE",
    precoApartir: 720000,
    posicao: "Mar",
    lazer: "Piscina, quadra e salão de festas",
    estagio: "Em construção",
    plantas: [
      { nome: "Planta tipo", metragem: "85 m²", tipo: "tres" },
      { nome: "Planta com suíte ampliada", metragem: "85 m²", tipo: "tres-varanda" },
    ],
    fotos: [
      { src: imovelBoaViagem, alt: "Sala ilustrativa de apartamento amplo" },
      { src: imovelPiedade, alt: "Estar ilustrativo de apartamento litorâneo" },
      { src: imovelPina, alt: "Detalhe ilustrativo da área social" },
    ],
  },
};

export function formatarPreco(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function fichaDe(
  imovel: ImovelBase,
  extra: (typeof extras)[string],
): ItemFicha[] {
  return [
    { rotulo: "Empreendimento", valor: imovel.nome },
    { rotulo: "A partir de", valor: formatarPreco(extra.precoApartir) },
    { rotulo: "Endereço", valor: extra.endereco },
    { rotulo: "Categoria", valor: tipoLabel[imovel.tipo] },
    { rotulo: "Bairro", valor: imovel.bairro },
    { rotulo: "Cidade", valor: imovel.cidade },
    { rotulo: "Região", valor: regiaoLabel(imovel.regiao) },
    { rotulo: "Área privativa", valor: `${imovel.area} m²` },
    { rotulo: "Quartos", valor: rotuloQuartos(imovel.quartos) },
    { rotulo: "Suítes", valor: String(extra.suites) },
    { rotulo: "Banheiros", valor: String(extra.banheiros) },
    {
      rotulo: "Vagas",
      valor:
        imovel.vagas === 0
          ? "Sem vaga"
          : imovel.vagas === 1
            ? "1 vaga"
            : `${imovel.vagas} vagas`,
    },
    { rotulo: "Posição", valor: extra.posicao },
    { rotulo: "Lazer", valor: extra.lazer },
    { rotulo: "Estágio", valor: extra.estagio },
    {
      rotulo: "Condição",
      valor:
        imovel.tipo === "mcmv"
          ? "Minha Casa Minha Vida e Caixa"
          : "Financiamento sob consulta",
    },
  ];
}

export const imoveis: Imovel[] = catalogo.map((imovel) => {
  const extra = extras[imovel.id];
  if (!extra) {
    throw new Error(`Imóvel sem detalhe: ${imovel.id}`);
  }

  return {
    ...imovel,
    descricao: extra.descricao,
    banheiros: extra.banheiros,
    suites: extra.suites,
    endereco: extra.endereco,
    precoApartir: extra.precoApartir,
    fotos: extra.fotos,
    plantas: extra.plantas,
    ficha: fichaDe(imovel, extra),
  };
});

export function buscarImovel(id: string) {
  return imoveis.find((imovel) => imovel.id === id);
}

export type FiltroImoveis = {
  tipo?: TipoImovel;
  regiao?: Regiao;
  quartos?: QuartosFiltro;
  metragem?: FaixaMetragem;
};

function dentroDaFaixa(area: number, id: FaixaMetragem) {
  const faixa = FAIXAS_METRAGEM.find((item) => item.id === id);
  if (!faixa) return true;
  if (faixa.min === 0) return area <= faixa.max;
  if (!Number.isFinite(faixa.max)) return area > faixa.min;
  return area > faixa.min && area <= faixa.max;
}

export function filtrarImoveis(filtro: FiltroImoveis = {}) {
  return imoveis.filter((imovel) => {
    if (filtro.tipo && imovel.tipo !== filtro.tipo) return false;
    if (filtro.regiao && imovel.regiao !== filtro.regiao) return false;
    if (filtro.quartos !== undefined && imovel.quartos !== filtro.quartos) {
      return false;
    }
    if (filtro.metragem && !dentroDaFaixa(imovel.area, filtro.metragem)) {
      return false;
    }
    return true;
  });
}

export function opcoesQuartos() {
  return [...new Set(imoveis.map((imovel) => imovel.quartos))].sort(
    (a, b) => a - b,
  );
}

export function rotuloQuartos(quartos: number) {
  if (quartos === 0) return "Studio";
  if (quartos === 1) return "1 quarto";
  return `${quartos} quartos`;
}

export function linkWhatsAppImovel(nome: string) {
  const text = encodeURIComponent(
    `Olá! Quero saber mais sobre o ${nome}.`,
  );
  return `https://wa.me/5581987360578?text=${text}`;
}
