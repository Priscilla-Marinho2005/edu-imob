import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import logo from "../assets/LOGO-EDU-IMOB-SEM-FUNDO.png";

const WHATS =
  "https://wa.me/5581987360578?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20im%C3%B3veis.";

const navigation = [
  { number: "01", label: "Início", hash: "inicio" },
  { number: "02", label: "Imóveis", hash: "imoveis" },
  { number: "03", label: "Como funciona", hash: "como" },
  { number: "04", label: "Vídeos", hash: "videos" },
  { number: "05", label: "Depoimentos", hash: "depoimentos" },
  { number: "06", label: "Contato", hash: "contato" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-navy/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link
          to="/"
          hash="inicio"
          activeOptions={{ exact: true, includeHash: true }}
          onClick={() => setMenuOpen(false)}
          aria-label="Edu Imob, página inicial"
        >
          <img src={logo} alt="Edu Imob" className="w-22" />
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm text-navy-foreground/80 md:flex"
          aria-label="Navegação principal"
        >
          {navigation.slice(1).map((item) => (
            <Link
              key={item.number}
              to="/"
              hash={item.hash}
              activeOptions={{ exact: true, includeHash: true }}
              className="transition-colors duration-300 hover:text-brand-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 sm:inline-flex"
          >
            Fale conosco
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="relative z-50 flex h-11 w-11 items-center justify-center text-navy-foreground transition-colors hover:text-brand-orange md:hidden"
          >
            <Menu
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />

            <X
              className={`absolute h-5 w-5 transition-all duration-300 ${
                menuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full overflow-hidden border-b border-white/10 bg-navy/95 backdrop-blur-2xl transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? "visible max-h-112.5 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mx-auto max-w-6xl px-5 pb-6 pt-3"
          aria-label="Navegação mobile"
        >
          <div className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.number}
                to="/"
                hash={item.hash}
                activeOptions={{ exact: true, includeHash: true }}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-300 hover:bg-white/5"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-brand-orange">
                    {item.number}
                  </span>

                  <span className="text-base font-medium text-navy-foreground/90 transition-colors group-hover:text-white">
                    {item.label}
                  </span>
                </div>

                <ArrowUpRight className="h-4 w-4 text-navy-foreground/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-orange" />
              </Link>
            ))}
          </div>

          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-4 text-sm font-bold text-primary-foreground transition hover:brightness-110"
          >
            Fale conosco
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <p className="mt-5 text-center text-[11px] tracking-wider text-navy-foreground/40">
            EDU IMOB · REALIZANDO SONHOS
          </p>
        </nav>
      </div>
    </header>
  );
}
