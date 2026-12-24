import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Phone, User } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BLOG_POSTS } from "@/lib/data";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) {
      throw redirect({ to: "/blog" });
    }
    return { post };
  },
  head: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    return {
      meta: [
        {
          title: post
            ? `${post.title} | Blog RST`
            : "Article | REA Système Technology",
        },
      ],
    };
  },
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { post } = Route.useRouteContext();
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  useReveal([post.slug]);

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow={post.tag}
        title={post.title}
        description={post.excerpt}
        image={post.image}
        breadcrumbs={[
          { label: "Blog", path: "/blog" },
          { label: post.tag, path: `/blog/${post.slug}` },
        ]}
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container-wide grid lg:grid-cols-[1fr_340px] gap-12 items-start">
          <article className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border text-sm text-muted-foreground">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2 font-semibold text-brand-navy">
                  <User className="h-4 w-4 text-brand-red" /> {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-brand-red" /> {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-brand-orange" /> {post.readTime} de lecture
                </span>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Retour au blog
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-card aspect-[16/10] bg-muted reveal-scale">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Points clés */}
            <div className="rounded-2xl border border-brand-red/20 bg-red-50/60 p-6 sm:p-7 reveal">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-4">
                Points essentiels à retenir
              </div>
              <ul className="space-y-3">
                {post.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-brand-navy font-medium">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contenu structuré */}
            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4 reveal">
                  <h2 className="font-display text-2xl font-extrabold text-brand-navy">
                    {section.heading}
                  </h2>
                  {section.body.map((para, idx) => (
                    <p key={idx} className="text-muted-foreground leading-relaxed text-[15px]">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2.5 pt-2">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 rounded-xl bg-muted p-4 border border-border text-sm text-foreground"
                        >
                          <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-gradient-navy p-7 text-white shadow-elevated border border-white/10">
              <h3 className="font-display text-xl font-bold mb-3">
                Parler à un expert RST
              </h3>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                Besoin de vérifier vos équipements, installer une centrale incendie ou former vos équipes ?
              </p>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-red px-5 py-3 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.02]"
              >
                Demander un devis <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+237699743283"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-red" /> +237 699 74 32 83
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-muted p-6">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-4">
                Articles recommandés
              </div>
              <div className="space-y-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to="/blog/$slug"
                    params={{ slug: r.slug }}
                    className="group flex items-center gap-3 rounded-xl bg-white p-2.5 border border-border hover:border-brand-red/30 hover:shadow-card transition-all"
                  >
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                        {r.tag}
                      </div>
                      <div className="text-xs font-bold text-brand-navy line-clamp-2 group-hover:text-brand-red transition-colors">
                        {r.title}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
