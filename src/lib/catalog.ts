export type CatalogKind = "empreendimento" | "imovel";

export type CatalogCard = {
  kind: CatalogKind;
  id: string;
  slug: string;
  nome: string;
  cidade: string | null;
  endereco: string | null;
  localidade: string | null;
  tipo: string | null;
  status: string | null;
  badge: string;
  quartos: number | null;
  banheiros: number | null;
  suites: number | null;
  vagas: number | null;
  areaM2: number | null;
  valor: number | null;
  imagens: string[];
  construtora?: string | null;
  bairro?: string | null;
  estado?: string | null;
  empreendimentoId?: string | null;
  empreendimentoNome?: string | null;
  empreendimentoSlug?: string | null;
  categoriaSlug?: string | null;
  categoriaNome?: string | null;
};

export type CategoriaPublica = {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  icone: string;
  capaUrl: string | null;
};

export type CatalogResponse = {
  tenantSlug: string;
  imobiliaria: string;
  categorias?: CategoriaPublica[];
  empreendimentos: CatalogCard[];
  imoveis: CatalogCard[];
};

export type TipologiaPublica = {
  nome: string;
  areaM2: number | null;
  quartos: number | null;
  suites: number | null;
  banheiros: number | null;
  vagas: number | null;
  valor: number | null;
  plantaUrl: string | null;
};

export type EmpreendimentoPublico = CatalogCard & {
  previsaoEntrega?: string | null;
  valorReferencia?: number | null;
  vitrine?: {
    headline?: string | null;
    descricao?: string | null;
    plantas?: string[];
    suites?: number | null;
    bairro?: string | null;
    estado?: string | null;
    tipologias?: TipologiaPublica[];
  } | null;
  imoveis?: CatalogCard[];
};

const API_PUBLICA =
  "https://api-zoneconnection-backendzoneconnection-0163c0-179-198-111-97.sslip.io/api";

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ||
  (import.meta.env.DEV ? "/api" : API_PUBLICA);

export const TENANT_SLUG =
  (import.meta.env.VITE_TENANT_SLUG as string | undefined)?.trim() || "edu-imob";

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error("Não foi possível carregar o catálogo.");
  }
  return response.json() as Promise<T>;
}

export function fetchCatalog() {
  return fetchJson<CatalogResponse>(
    `/publico/empreendimentos/catalogo/${encodeURIComponent(TENANT_SLUG)}`,
  );
}

export function fetchEmpreendimento(slug: string) {
  return fetchJson<EmpreendimentoPublico>(
    `/publico/empreendimentos/${encodeURIComponent(TENANT_SLUG)}/${encodeURIComponent(slug)}`,
  );
}

export function fetchImovel(id: string) {
  return fetchJson<CatalogCard>(
    `/publico/empreendimentos/catalogo/${encodeURIComponent(TENANT_SLUG)}/imoveis/${encodeURIComponent(id)}`,
  );
}

export function imovelIdFromSlug(slug: string) {
  return slug.startsWith("imovel-") ? slug.slice("imovel-".length) : null;
}
