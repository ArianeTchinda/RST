import { Link } from "@tanstack/react-router";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { RST_MEDIA } from "@/lib/media";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  image?: string;
  imagePosition?: string;
  icon?: LucideIcon;
  breadcrumbs?: { label: string; path: string }[];
  cta?: { label: string; path: string };
  ctaSecondary?: { label: string; path: string };
}

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  image,
  imagePosition = "object-center",
  icon: Icon,
  breadcrumbs,
  cta,
  ctaSecondary,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden min-h-[420px] flex items-end">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={image || RST_MEDIA.heroMain}
          alt=""
          className={`w-full h-full object-cover ${imagePosition}`}
        />
        {/* Navy/Red gradient overlay matching the new style */}
        <div className="absolute inset-0 bg-brand-navy/60" />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="container-wide relative z-10 w-full pt-32 pb-14">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm mb-6 animate-fade-up">
            <Link to="/" className="text-white/60 hover:text-white transition-colors">
              Accueil
            </Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-white/40" />
                {i === breadcrumbs.length - 1 ? (
                  <span className="font-semibold text-brand-red">{b.label}</span>
                ) : (
                  <Link
                    to={b.path}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {b.label}
                  </Link>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex items-end justify-between gap-12">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur mb-5 animate-fade-up" style={{ animationDelay: "100ms" }}>
              {Icon && <Icon className="w-3.5 h-3.5 text-brand-red" />}
              <span className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-white/90">
                {eyebrow}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-display font-extrabold text-white leading-[1.1] tracking-tight mb-5 animate-fade-up" style={{ animationDelay: "150ms" }}>
              {title}
              {titleAccent && (
                <>
                  {" "}
                  <span className="text-gradient-red">{titleAccent}</span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className="text-white/70 text-lg leading-relaxed mb-7 max-w-xl animate-fade-up" style={{ animationDelay: "200ms" }}>
              {description}
            </p>

            {/* CTAs */}
            {(cta || ctaSecondary) && (
              <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "250ms" }}>
                {cta && (
                  <Link
                    to={cta.path}
                    className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-6 py-3 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
                  >
                    {cta.label}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
                {ctaSecondary && (
                  <Link
                    to={ctaSecondary.path}
                    className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 backdrop-blur px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    {ctaSecondary.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Optional icon */}
          {Icon && (
            <div className="hidden lg:grid items-center justify-center w-28 h-28 rounded-2xl shrink-0 bg-white/10 backdrop-blur-md border border-white/15 animate-fade-up" style={{ animationDelay: "300ms" }}>
              <Icon className="w-12 h-12 text-brand-red" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
