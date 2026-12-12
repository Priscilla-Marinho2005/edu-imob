import type { TipoPlanta } from "../lib/imoveis";

type Sala = {
  x: number;
  y: number;
  w: number;
  h: number;
  nome: string;
  destaque?: boolean;
};

const plantas: Record<TipoPlanta, { largura: number; altura: number; salas: Sala[] }> = {
  studio: {
    largura: 360,
    altura: 240,
    salas: [
      { x: 16, y: 16, w: 210, h: 150, nome: "Estar / quarto" },
      { x: 226, y: 16, w: 118, h: 90, nome: "Cozinha" },
      { x: 226, y: 106, w: 118, h: 60, nome: "Banho" },
      { x: 16, y: 166, w: 210, h: 58, nome: "Varanda", destaque: true },
    ],
  },
  dois: {
    largura: 460,
    altura: 300,
    salas: [
      { x: 16, y: 16, w: 220, h: 150, nome: "Sala" },
      { x: 236, y: 16, w: 120, h: 90, nome: "Cozinha" },
      { x: 356, y: 16, w: 88, h: 70, nome: "Serviço" },
      { x: 16, y: 166, w: 140, h: 118, nome: "Quarto 1" },
      { x: 156, y: 166, w: 130, h: 118, nome: "Quarto 2" },
      { x: 286, y: 106, w: 78, h: 78, nome: "Banho" },
      { x: 286, y: 184, w: 158, h: 100, nome: "Varanda", destaque: true },
    ],
  },
  tres: {
    largura: 520,
    altura: 340,
    salas: [
      { x: 16, y: 16, w: 250, h: 160, nome: "Sala" },
      { x: 266, y: 16, w: 130, h: 90, nome: "Cozinha" },
      { x: 396, y: 16, w: 108, h: 70, nome: "Serviço" },
      { x: 16, y: 176, w: 130, h: 148, nome: "Suíte" },
      { x: 146, y: 176, w: 120, h: 90, nome: "Quarto 2" },
      { x: 266, y: 106, w: 90, h: 70, nome: "Banho" },
      { x: 266, y: 176, w: 120, h: 90, nome: "Quarto 3" },
      { x: 146, y: 266, w: 240, h: 58, nome: "Varanda", destaque: true },
      { x: 386, y: 176, w: 118, h: 90, nome: "Banho suíte" },
    ],
  },
  "tres-varanda": {
    largura: 520,
    altura: 360,
    salas: [
      { x: 16, y: 16, w: 230, h: 140, nome: "Sala" },
      { x: 246, y: 16, w: 140, h: 80, nome: "Cozinha" },
      { x: 386, y: 16, w: 118, h: 80, nome: "Serviço" },
      { x: 16, y: 156, w: 150, h: 110, nome: "Suíte" },
      { x: 166, y: 156, w: 110, h: 110, nome: "Quarto 2" },
      { x: 276, y: 96, w: 80, h: 60, nome: "Banho" },
      { x: 276, y: 156, w: 110, h: 110, nome: "Quarto 3" },
      { x: 16, y: 266, w: 488, h: 78, nome: "Varanda", destaque: true },
    ],
  },
};

export function PlantaBaixa({ tipo }: { tipo: TipoPlanta }) {
  const planta = plantas[tipo];

  return (
    <svg
      viewBox={`0 0 ${planta.largura} ${planta.altura}`}
      role="img"
      aria-label="Desenho ilustrativo da planta baixa"
      className="h-auto w-full bg-background"
    >
      <rect
        x="8"
        y="8"
        width={planta.largura - 16}
        height={planta.altura - 16}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        className="text-navy"
      />
      {planta.salas.map((sala) => (
        <g key={sala.nome}>
          <rect
            x={sala.x}
            y={sala.y}
            width={sala.w}
            height={sala.h}
            className={sala.destaque ? "fill-brand-orange/15" : "fill-primary/5"}
            stroke="currentColor"
            strokeWidth="2"
          />
          <text
            x={sala.x + sala.w / 2}
            y={sala.y + sala.h / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground text-[13px] font-medium"
          >
            {sala.nome}
          </text>
        </g>
      ))}
    </svg>
  );
}
