import imovelBoaViagem from "../assets/imovel-boa-viagem.webp";
import imovelPiedade from "../assets/imovel-piedade.webp";
import imovelPina from "../assets/imovel-pina.webp";
import imovelStudio from "../assets/imovel-studio-recife.webp";

export const TIPOS_IMOVEL = ["mcmv", "investimento", "leilao"] as const;

export type TipoImovel = (typeof TIPOS_IMOVEL)[number];

export const tipoLabel: Record<TipoImovel, string> = {
  mcmv: "Minha Casa Minha Vida",
  investimento: "Investimento",
  leilao: "Imóveis de leilão",
};

export const tipoDescricao: Record<TipoImovel, string> = {
  mcmv: "Apartamentos com subsídio do governo e financiamento facilitado pela Caixa.",
  investimento: "Imóveis com potencial de valorização e renda para quem quer investir.",
  leilao: "Imóveis usados com valores abaixo do mercado, com suporte na arrematação.",
};

export const categoriaDoTipo: Record<TipoImovel, string> = {
  mcmv: "minha-casa-minha-vida",
  investimento: "investimento",
  leilao: "imoveis-de-leilao",
};

export function tipoDaCategoria(slug: string | null | undefined): TipoImovel | undefined {
  if (!slug) return undefined;
  const texto = slug.toLocaleLowerCase("pt-BR");
  if (texto.includes("leil")) return "leilao";
  if (texto.includes("invest")) return "investimento";
  if (texto.includes("minha-casa") || texto.includes("mcmv") || texto === "mcmv") return "mcmv";
  return undefined;
}

export function rotuloCategoria(imovel: {
  categoriaNome?: string | null;
  tipo?: TipoImovel;
}) {
  const nome = imovel.categoriaNome?.trim();
  if (nome) return nome;
  return "";
}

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

export const FAIXAS_PRECO = [
  { id: "ate-250", label: "Até R$ 250 mil", min: 0, max: 250_000 },
  { id: "250-400", label: "R$ 250 mil a R$ 400 mil", min: 250_000, max: 400_000 },
  { id: "400-700", label: "R$ 400 mil a R$ 700 mil", min: 400_000, max: 700_000 },
  { id: "acima-700", label: "Acima de R$ 700 mil", min: 700_000, max: Number.POSITIVE_INFINITY },
] as const;

export type FaixaPreco = (typeof FAIXAS_PRECO)[number]["id"];

const QUARTOS_VALIDOS = [0, 1, 2, 3, 4] as const;
const VAGAS_VALIDAS = [0, 1, 2, 3] as const;
const SUITES_VALIDAS = [0, 1, 2] as const;
const VARANDA_FILTRO = ["sim", "nao"] as const;

export type QuartosFiltro = (typeof QUARTOS_VALIDOS)[number];
export type VagasFiltro = (typeof VAGAS_VALIDAS)[number];
export type SuitesFiltro = (typeof SUITES_VALIDAS)[number];
export type VarandaFiltro = (typeof VARANDA_FILTRO)[number];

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
  return numeroValido(value, QUARTOS_VALIDOS);
}

export function isVagasFiltro(value: unknown): value is VagasFiltro {
  return numeroValido(value, VAGAS_VALIDAS);
}

export function isSuitesFiltro(value: unknown): value is SuitesFiltro {
  return numeroValido(value, SUITES_VALIDAS);
}

export function isVarandaFiltro(value: unknown): value is VarandaFiltro {
  return (
    typeof value === "string" &&
    (VARANDA_FILTRO as readonly string[]).includes(value)
  );
}

export function isFaixaPreco(value: unknown): value is FaixaPreco {
  return (
    typeof value === "string" &&
    FAIXAS_PRECO.some((faixa) => faixa.id === value)
  );
}

function numeroValido(value: unknown, validos: readonly number[]) {
  const numero =
    typeof value === "number"
      ? value
      : typeof value === "string" && value !== ""
        ? Number(value)
        : Number.NaN;

  return validos.includes(numero);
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
  categoriaSlug?: string | null;
  categoriaNome?: string | null;
  descricao: string;
  banheiros: number;
  suites: number;
  varanda: boolean;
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
    tipo: "investimento",
    regiao: "centro",
    bairro: "Boa Vista",
    cidade: "Recife",
    quartos: 0,
    area: 28,
    vagas: 0,
    resumo: "Studio no centro, com potencial de aluguel e valorização.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio moderno",
  },
  {
    id: "studio-derby",
    nome: "Studio Derby",
    tipo: "investimento",
    regiao: "centro",
    bairro: "Derby",
    cidade: "Recife",
    quartos: 0,
    area: 32,
    vagas: 1,
    resumo: "Planta aberta no centro, com vaga e potencial de renda.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio com planta aberta",
  },
  {
    id: "studio-santo-amaro",
    nome: "Studio Santo Amaro",
    tipo: "investimento",
    regiao: "centro",
    bairro: "Santo Amaro",
    cidade: "Recife",
    quartos: 0,
    area: 26,
    vagas: 0,
    resumo: "Opção enxuta no centro, com potencial de renda.",
    image: imovelStudio,
    alt: "Interior ilustrativo de studio compacto no Recife",
  },
  {
    id: "vista-boa-viagem",
    nome: "Vista Boa Viagem",
    tipo: "leilao",
    regiao: "zona-sul",
    bairro: "Boa Viagem",
    cidade: "Recife",
    quartos: 3,
    area: 78,
    vagas: 2,
    resumo: "Apartamento de leilão perto da orla, com varanda e duas vagas.",
    image: imovelBoaViagem,
    alt: "Sala ilustrativa de apartamento com vista para o mar",
  },
  {
    id: "residencial-piedade",
    nome: "Residencial Piedade",
    tipo: "leilao",
    regiao: "jaboatao",
    bairro: "Piedade",
    cidade: "Jaboatão dos Guararapes",
    quartos: 2,
    area: 62,
    vagas: 1,
    resumo: "Leilão a poucos minutos da praia, com lazer no condomínio.",
    image: imovelPiedade,
    alt: "Ambiente ilustrativo de apartamento litorâneo em Piedade",
  },
  {
    id: "orla-candeias",
    nome: "Orla de Candeias",
    tipo: "leilao",
    regiao: "jaboatao",
    bairro: "Candeias",
    cidade: "Jaboatão dos Guararapes",
    quartos: 3,
    area: 85,
    vagas: 2,
    resumo: "Três quartos em leilão, com área de lazer e a praia por perto.",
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
    varanda: boolean;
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
    varanda: false,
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
    varanda: false,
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
    varanda: false,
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
      "Studio no centro pensado para investimento, com planta aberta de estar, cozinha e banheiro. A localização favorece aluguel e valorização.",
    banheiros: 1,
    suites: 0,
    varanda: false,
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
      "Studio no Derby para quem busca renda: 32 m², vaga e acesso rápido ao centro. A planta separa o banheiro e deixa a área de estar livre.",
    banheiros: 1,
    suites: 0,
    varanda: false,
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
      "A opção mais enxuta para investir no centro: 26 m² perto de trabalho, faculdade e transporte, com potencial de aluguel.",
    banheiros: 1,
    suites: 0,
    varanda: false,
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
      "Imóvel de leilão com três quartos perto da orla de Boa Viagem, varanda, duas vagas e suíte. A planta amplia a sala e ainda reserva um quarto para a família.",
    banheiros: 2,
    suites: 1,
    varanda: true,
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
      "Leilão de dois quartos em Piedade, a poucos minutos da praia, com lazer no condomínio e uma vaga. A planta equilibra suíte e um segundo quarto.",
    banheiros: 2,
    suites: 1,
    varanda: false,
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
      "Leilão de três quartos em Candeias, com área de lazer e a praia por perto. São 85 m², duas vagas e suíte na planta principal.",
    banheiros: 2,
    suites: 1,
    varanda: true,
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
    { rotulo: "Suítes", valor: rotuloSuites(extra.suites) },
    { rotulo: "Varanda", valor: extra.varanda ? "Sim" : "Não" },
    { rotulo: "Banheiros", valor: String(extra.banheiros) },
    {
      rotulo: "Vagas",
      valor: rotuloVagas(imovel.vagas),
    },
    { rotulo: "Posição", valor: extra.posicao },
    { rotulo: "Lazer", valor: extra.lazer },
    { rotulo: "Estágio", valor: extra.estagio },
    {
      rotulo: "Condição",
      valor:
        imovel.tipo === "mcmv"
          ? "Minha Casa Minha Vida e Caixa"
          : imovel.tipo === "investimento"
            ? "Investimento e renda"
            : "Arrematação em leilão",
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
    categoriaSlug: categoriaDoTipo[imovel.tipo],
    categoriaNome: tipoLabel[imovel.tipo],
    descricao: extra.descricao,
    banheiros: extra.banheiros,
    suites: extra.suites,
    varanda: extra.varanda,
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
  categoria?: string;
  tipo?: TipoImovel;
  regiao?: Regiao;
  localidade?: string;
  quartos?: QuartosFiltro;
  metragem?: FaixaMetragem;
  vagas?: VagasFiltro;
  suites?: SuitesFiltro;
  varanda?: VarandaFiltro;
  preco?: FaixaPreco;
};

export function isLocalidade(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function normalizarLocalidade(value: string) {
  return value.trim().toLocaleLowerCase("pt-BR");
}

export function rotuloLocalidade(value: string) {
  if (value !== value.toLocaleUpperCase("pt-BR")) return value;
  return value
    .toLocaleLowerCase("pt-BR")
    .replace(/(^|[\s-])\S/g, (letra) => letra.toLocaleUpperCase("pt-BR"));
}

export function opcoesLocalidade(
  lista: { bairro?: string | null; cidade?: string | null; localidade?: string | null }[] = imoveis,
) {
  return [
    ...new Set(
      lista
        .map((item) => (item.bairro || item.localidade || item.cidade || "").trim())
        .filter((local) => local && local !== "Bairro a confirmar"),
    ),
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function dentroDaFaixa(
  valor: number,
  faixa: { min: number; max: number } | undefined,
) {
  if (!faixa) return true;
  if (faixa.min === 0) return valor <= faixa.max;
  if (!Number.isFinite(faixa.max)) return valor > faixa.min;
  return valor > faixa.min && valor <= faixa.max;
}

export function filtrarImoveis(filtro: FiltroImoveis = {}, lista: Imovel[] = imoveis) {
  return lista.filter((imovel) => {
    if (filtro.categoria && imovel.categoriaSlug !== filtro.categoria) return false;
    if (!filtro.categoria && filtro.tipo && imovel.tipo !== filtro.tipo) return false;
    if (filtro.regiao && imovel.regiao !== filtro.regiao) return false;
    if (filtro.localidade) {
      const alvo = normalizarLocalidade(filtro.localidade);
      const combina =
        normalizarLocalidade(imovel.bairro) === alvo ||
        normalizarLocalidade(imovel.cidade) === alvo;
      if (!combina) return false;
    }
    if (filtro.quartos !== undefined && imovel.quartos !== filtro.quartos) {
      return false;
    }
    if (
      filtro.metragem &&
      !dentroDaFaixa(
        imovel.area,
        FAIXAS_METRAGEM.find((item) => item.id === filtro.metragem),
      )
    ) {
      return false;
    }
    if (filtro.vagas !== undefined && imovel.vagas !== filtro.vagas) return false;
    if (filtro.suites !== undefined && imovel.suites !== filtro.suites) {
      return false;
    }
    if (filtro.varanda === "sim" && !imovel.varanda) return false;
    if (filtro.varanda === "nao" && imovel.varanda) return false;
    if (
      filtro.preco &&
      !dentroDaFaixa(
        imovel.precoApartir,
        FAIXAS_PRECO.find((item) => item.id === filtro.preco),
      )
    ) {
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

export function opcoesVagas() {
  return [...new Set(imoveis.map((imovel) => imovel.vagas))].sort((a, b) => a - b);
}

export function opcoesSuites() {
  return [...new Set(imoveis.map((imovel) => imovel.suites))].sort((a, b) => a - b);
}

export function rotuloQuartos(quartos: number) {
  if (quartos === 0) return "Studio";
  if (quartos === 1) return "1 quarto";
  return `${quartos} quartos`;
}

export function rotuloVagas(vagas: number) {
  if (vagas === 0) return "Sem vaga";
  if (vagas === 1) return "1 vaga";
  return `${vagas} vagas`;
}

export function rotuloSuites(suites: number) {
  if (suites === 0) return "Sem suíte";
  if (suites === 1) return "1 suíte";
  return `${suites} suítes`;
}

export function linkWhatsAppImovel(nome: string) {
  const text = encodeURIComponent(
    `Olá! Quero saber mais sobre o ${nome}.`,
  );
  return `https://wa.me/5581987360578?text=${text}`;
}
