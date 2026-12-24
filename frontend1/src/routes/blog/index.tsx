import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Calendar, Clock, ArrowRight, User, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BLOG_POSTS } from "@/lib/data";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog Sécurité Incendie & Prévention | REA Système Technology" },
      {
        name: "description",
        content:
          "Guides pratiques, réglementation et conseils techniques sur la sécurité incendie, l'extinction automatique, la vidéosurveillance et la prévention des risques au Cameroun.",
      },
    ],
  }),
  component: BlogPage,
});

const TAGS = ["Tous", "Conseils", "Technique", "Prévention", "Maintenance", "Sécurité", "Réglementation"] as const;

function BlogPage() {
  const [tag, setTag] = useState<string>("Tous");
  const filtered = tag === "Tous" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.tag === tag);
  const featured = BLOG_POSTS[0];
  useReveal([tag]);

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="Blog & Ressources"
        title="Actualités & guides en"
        titleAccent="sécurité incendie"
        description="Conseils d'experts, comparatifs techniques et bonnes pratiques réglementaires pour protéger durablement vos collaborateurs, vos locaux et vos équipements."
        image={RST_MEDIA.serviceDetection}
        icon={BookOpen}
        breadcrumbs={[{ label: "Blog", path: "/blog" }]}
      />

      {/* Article à la une */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container-wide">
          <div className="reveal-scale grid lg:grid-cols-[1.15fr_1fr] overflow-hidden rounded-3xl border border-border bg-white shadow-elevated group">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-muted">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-5 left-5 rounded-full bg-brand-red px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-red">
                À la une · {featured.tag}
              </span>
            </div>
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-red" /> {featured.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-orange" /> {featured.readTime} de lecture
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-brand-navy leading-tight group-hover:text-brand-red transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
              <div className="mt-6 flex items-center justify-between gap-4 pt-6 border-t border-border">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-navy">
                  <User className="h-4 w-4 text-brand-red" /> {featured.author}
                </span>
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-5 py-2.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
                >
                  Lire l'article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liste des articles */}
      <section className="py-16 sm:py-24 bg-muted">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 reveal">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">
                Tous nos articles
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-brand-navy">
                Explorez nos dossiers thématiques
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTag(t)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${
                    tag === t
                      ? "bg-brand-navy text-white border-brand-navy shadow-card"
                      : "bg-white text-brand-navy border-border hover:border-brand-red hover:text-brand-red"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <article
                key={post.slug}
                className="reveal card-hover-glow group flex flex-col rounded-2xl bg-white border border-border shadow-card overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated hover:border-brand-red/30"
                style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              >
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="relative aspect-[4/3] overflow-hidden bg-muted block"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-red shadow-sm">
                    {post.tag}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-brand-red" /> {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-brand-orange" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-brand-navy leading-snug group-hover:text-brand-red transition-colors">
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red group/link"
                  >
                    Lire l'article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 relative overflow-hidden bg-gradient-navy">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full bg-brand-red/20 blur-[120px] pointer-events-none" />
        <div className="container-wide relative text-center reveal">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Besoin d'un audit sécurité incendie ?
          </h2>
          <p className="mt-4 text-white/75 max-w-xl mx-auto">
            Nos ingénieurs réalisent un diagnostic complet de vos installations et vous accompagnent dans la mise en conformité.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-6 py-3.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
            >
              Demander un devis gratuit <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/formations"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Voir nos formations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
