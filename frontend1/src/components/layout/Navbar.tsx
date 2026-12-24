import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import { NAV } from "../../lib/constants";
import { ALL_SERVICES } from "../../lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-navy/95 backdrop-blur-xl shadow-soft border-b border-white/10"
          : "bg-white border-b border-border"
      }`}
    >
      <div className="container-wide flex h-20 items-center justify-between py-2">
        <Link to="/" className="flex items-center group">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-red font-display text-sm font-black text-white shadow-red">RST</span>
            <span className={`hidden sm:block text-xs font-bold leading-tight ${scrolled ? "text-white" : "text-brand-navy"}`}>
              REA Système<br />Technology
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            if (n.label === "Services") {
              return (
                <div key={n.href} className="group relative">
                  <Link
                    to={n.href}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors [&.active]:text-brand-red ${
                      scrolled
                        ? "text-white/90 hover:text-white hover:bg-white/10"
                        : "text-brand-navy/80 hover:text-brand-red hover:bg-brand-red/10"
                    }`}
                  >
                    {n.label}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                    <div className="w-[480px] bg-white rounded-xl shadow-elevated border border-border overflow-hidden grid grid-cols-2 p-3 gap-1">
                      {ALL_SERVICES.map(s => {
                        const Icon = s.icone;
                        return (
                          <Link key={s.slug} to={`/services/${s.slug}`} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-muted transition-colors group/item">
                            <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center shrink-0 group-hover/item:bg-gradient-red transition-colors">
                              <Icon className="w-4 h-4 text-brand-red group-hover/item:text-white transition-colors" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-brand-navy group-hover/item:text-brand-red transition-colors mb-0.5">{s.titre}</div>
                              <div className="text-[10px] text-muted-foreground line-clamp-1">{s.description}</div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={n.href}
                to={n.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors [&.active]:text-brand-red ${
                  scrolled
                    ? "text-white/90 hover:text-white hover:bg-white/10"
                    : "text-brand-navy/80 hover:text-brand-red hover:bg-brand-red/10"
                }`}
              >
                {n.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-gradient-red px-4 py-2.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
          >
            Demander un devis
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-md ${scrolled ? "text-white hover:bg-white/10" : "text-brand-navy hover:bg-brand-red/10"}`}
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      {/* Smooth reading progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2.5px] bg-gradient-to-r from-brand-red via-brand-orange to-brand-red transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white/98 backdrop-blur-xl animate-fade-in-slow">
          <div className="container-wide flex h-20 items-center justify-between py-2 border-b border-border">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-red font-display text-sm font-black text-white shadow-red">RST</span>
              <span className="text-xs font-bold leading-tight text-brand-navy">REA Système<br />Technology</span>
            </div>
            <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-md text-brand-navy hover:bg-brand-red/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="container-wide flex flex-col gap-1 pt-8 overflow-y-auto max-h-[calc(100vh-80px)] pb-20">
            {NAV.map((n) => (
              <div key={n.href} className="flex flex-col">
                <Link
                  to={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-brand-navy text-xl font-display font-semibold border-b border-border [&.active]:text-brand-red"
                >
                  {n.label}
                  <ChevronRight className="h-5 w-5 text-brand-red" />
                </Link>
                {n.label === "Services" && (
                  <div className="pl-4 py-2 flex flex-col gap-3 border-b border-border">
                    {ALL_SERVICES.map(s => (
                      <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setOpen(false)} className="text-muted-foreground text-sm py-1.5 hover:text-brand-red">
                        {s.titre}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-red px-5 py-3.5 font-semibold text-white shadow-red"
            >
              Demander un devis <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
