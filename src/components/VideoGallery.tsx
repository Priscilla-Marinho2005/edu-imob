import { useEffect, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { Reveal } from "./Reveal";

const videos = [
  {
    id: "mLBqPpNNW9o",
    title: "Estação Atlântico Sul",
    fullTitle: "Estação Atlântico Sul | Vista Mar | Barra de Jangada",
    subtitle: "Barra de Jangada · Vista mar",
    image: "https://i.ytimg.com/vi/mLBqPpNNW9o/maxresdefault.jpg",
    thumbnail: "https://i.ytimg.com/vi/mLBqPpNNW9o/hqdefault.jpg",
  },
  {
    id: "RZkBhH3m4o8",
    title: "Tour Edifício Líbano",
    fullTitle: "TOUR EDIFÍCIO LÍBANO | Studios, Rooftop e Vista Incrível no Recife | Moura Dubeux | Edu Imob",
    subtitle: "Recife · Studios e rooftop",
    image: "https://i.ytimg.com/vi/RZkBhH3m4o8/maxresdefault.jpg",
    thumbnail: "https://i.ytimg.com/vi/RZkBhH3m4o8/hqdefault.jpg",
  },
  {
    id: "7a956PFw3Pw",
    title: "Oceana Piedade",
    fullTitle: "OCEANA PIEDADE | PRÉ-LANÇAMENTO 2 QUARTOS | DIREICIONAL | Edu Imob",
    subtitle: "Piedade · Pré-lançamento",
    image: "https://i.ytimg.com/vi/7a956PFw3Pw/maxresdefault.jpg",
    thumbnail: "https://i.ytimg.com/vi/7a956PFw3Pw/hqdefault.jpg",
  },
  {
    id: "HG8iHDMMadw",
    title: "Oportunidade em Boa Viagem",
    fullTitle: "OPORTUNIDADE 1 QUARTO | EM BOA VIAGEM | RECIFE/PE | Edu Imob",
    subtitle: "Boa Viagem · 1 quarto",
    image: "https://i.ytimg.com/vi/HG8iHDMMadw/maxresdefault.jpg",
    thumbnail: "https://i.ytimg.com/vi/HG8iHDMMadw/hqdefault.jpg",
  },
];

type Video = (typeof videos)[number];

export function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previouslyFocused?.focus();
    };
  }, [activeVideo]);

  return (
    <section id="videos" className="relative overflow-hidden bg-card py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-36 border-primary/5" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Tour pelos imóveis</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl">Assista e escolha o seu próximo lar.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            No computador, passe o mouse para destacar um tour. Clique em qualquer card para assistir.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 grid-cols-2 lg:flex lg:h-112 lg:gap-5">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="group h-80 min-w-0 transition-[flex-grow] duration-500 ease-out sm:h-96 lg:h-full lg:flex-1 lg:hover:grow-[1.8] lg:focus-within:grow-[1.8]"
            >
              <Reveal delay={index * 100} className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Assistir: ${video.fullTitle}`}
                  className="relative block h-full w-full overflow-hidden rounded-3xl bg-navy text-left shadow-(--shadow-soft) focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/60"
                >
                  <img
                    src={video.image}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      if (!event.currentTarget.src.endsWith("/hqdefault.jpg")) {
                        event.currentTarget.src = video.thumbnail;
                      }
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/20 to-navy/5 cursor-pointer" />
                  <span className="absolute left-5 top-5 rounded-full border border-navy-foreground/20 bg-navy/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-navy-foreground backdrop-blur-md">
                    Tour no YouTube
                  </span>
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-orange text-primary-foreground shadow-(--shadow-soft) transition duration-500 group-hover:scale-110 cursor-pointer">
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-navy-foreground">
                    <span>
                      <span className="block text-xs font-medium text-navy-foreground/70">{video.subtitle}</span>
                      <span className="mt-1 block font-display text-xl font-bold leading-tight">{video.title}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-navy/95 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-dialog-title"
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 text-navy-foreground">
              <h3 id="video-dialog-title" className="font-display text-sm font-semibold md:text-lg">
                {activeVideo.fullTitle}
              </h3>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveVideo(null)}
                aria-label="Fechar vídeo"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy-foreground/20 bg-navy-foreground/10 transition hover:bg-navy-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl border border-navy-foreground/15 bg-navy shadow-(--shadow-soft)">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.fullTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
