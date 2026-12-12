import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { Reveal } from "./Reveal";

const YOUTUBE = "https://www.youtube.com/@ImoveisEduImob";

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

function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const otherVideos = activeVideo ? videos.filter((video) => video.id !== activeVideo.id) : [];

  const selectVideo = (video: Video) => {
    setActiveVideo(video);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const closeVideo = () => {
    setActiveVideo(null);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Esc volta para a grade de vídeos
  useEffect(() => {
    if (!activeVideo) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeVideo]);

  // Reinicia o carrossel e recalcula as setas quando o vídeo em destaque muda
  useEffect(() => {
    const el = trackRef.current;
    if (!activeVideo || !el) return;
    el.scrollTo({ left: 0 });
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [activeVideo, updateArrows]);

  const scrollTrack = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="videos" className="relative overflow-hidden bg-card py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-36 border-primary/5" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">Tour pelos imóveis</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl">Assista e escolha o seu próximo lar.</h2>
          </div>
          <a
            href={YOUTUBE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <YouTubeIcon className="h-6 w-6 text-[#FF0000]" />
            Ver mais no nosso canal do YouTube
          </a>
        </Reveal>

        {!activeVideo ? (
          /* Grade inicial */
          <div className="mt-14 grid gap-4 grid-cols-2 lg:flex lg:h-112 lg:gap-5">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className="group h-80 min-w-0 transition-[flex-grow] duration-500 ease-out sm:h-96 lg:h-full lg:flex-1 lg:hover:grow-5 lg:focus-within:grow-[1.8]"
              >
                <Reveal delay={index * 100} className="h-full">
                  <button
                    type="button"
                    onClick={() => selectVideo(video)}
                    aria-label={`Assistir: ${video.fullTitle}`}
                    className="relative block h-full w-full cursor-pointer overflow-hidden rounded-3xl bg-navy text-left shadow-(--shadow-soft) focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/60"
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
                    <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/20 to-navy/5" />
                    <span className="absolute left-5 top-5 rounded-full border border-navy-foreground/20 bg-navy/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-navy-foreground backdrop-blur-md">
                      Tour no YouTube
                    </span>
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-orange text-primary-foreground shadow-(--shadow-soft) transition duration-500 group-hover:scale-110">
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
        ) : (
          <>
            {/* Vídeo em destaque, no centro */}
            <div className="mx-auto mt-14 max-w-4xl">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{activeVideo.subtitle}</p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-tight md:text-2xl">{activeVideo.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={closeVideo}
                  className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Ver todos
                </button>
              </div>
              <div className="aspect-video overflow-hidden rounded-3xl border border-border bg-navy shadow-(--shadow-soft)">
                <iframe
                  key={activeVideo.id}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                  title={activeVideo.fullTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Carrossel com os outros vídeos */}
            <div className="mx-auto mt-10 max-w-4xl">
              <div
                ref={trackRef}
                onScroll={updateArrows}
                className="snap-x snap-mandatory overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
              >
                <div className="mx-auto flex w-max gap-4">
                  {otherVideos.map((video) => (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => selectVideo(video)}
                      aria-label={`Assistir: ${video.fullTitle}`}
                      className="group w-64 shrink-0 cursor-pointer snap-start text-left focus-visible:outline-none md:w-72"
                    >
                      <span className="relative block aspect-video overflow-hidden rounded-2xl bg-navy shadow-(--shadow-soft) transition duration-500 group-hover:-translate-y-1 group-focus-visible:ring-4 group-focus-visible:ring-brand-orange/60">
                        <img
                          src={video.thumbnail}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-linear-to-t from-navy/70 via-transparent to-transparent" />
                        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-orange text-primary-foreground transition duration-500 group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                        </span>
                      </span>
                      <span className="mt-3 block text-xs font-medium text-muted-foreground">{video.subtitle}</span>
                      <span className="mt-1 block font-display text-lg font-bold leading-tight group-hover:text-primary">{video.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {(canPrev || canNext) && (
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollTrack(-1)}
                    disabled={!canPrev}
                    aria-label="Tours anteriores"
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack(1)}
                    disabled={!canNext}
                    aria-label="Próximos tours"
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-primary transition hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}