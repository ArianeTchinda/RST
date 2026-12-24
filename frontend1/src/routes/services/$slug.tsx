import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, Phone } from "lucide-react";
import { PageHero } from "../../components/ui/PageHero";
import { ALL_SERVICES } from "../../lib/data";

export const Route = createFileRoute("/services/$slug")({
  beforeLoad: ({ params }) => {
    const service = ALL_SERVICES.find((s) => s.slug === params.slug);
    if (!service) {
      throw redirect({
        to: "/services",
      });
    }
    return { service };
  },
  head: ({ params }) => {
    const service = ALL_SERVICES.find((s) => s.slug === params.slug);
    return {
      meta: [
        {
          title: service
            ? `${service.titre} | REA Système Technology`
            : "Service | REA Système Technology",
        },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useRouteContext();
  const Icon = service.icone;
  const related = ALL_SERVICES.filter(
    (s) => s.categorie === service.categorie && s.slug !== service.slug
  ).slice(0, 3);

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow={
          service.categorie === "incendie"
            ? "Sécurité Incendie"
            : service.categorie === "electronique"
              ? "Sécurité Électronique"
              : "Services"
        }
        title={service.titre}
        description={service.longDesc}
        image={service.image}
        imagePosition={service.imagePosition}
        icon={Icon}
        breadcrumbs={[
          { label: "Services", path: "/services" },
          { label: service.titre, path: `/services/${service.slug}` },
        ]}
        cta={{ label: "Demander un devis", path: "/contact" }}
        ctaSecondary={{ label: "Tous les services", path: "/services" }}
      />

      {/* ── Détail du service */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-14">
            {/* Left: Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About */}
              <div className="animate-fade-up">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-5">
                  À propos de ce service
                </h2>
                <div className="text-muted-foreground leading-relaxed space-y-4">
                  <p>{service.longDesc}</p>
                  <p>
                    Chez <strong className="text-brand-navy">REA Système Technology</strong>, nous
                    adoptons une approche rigoureuse pour chaque projet : analyse préalable des
                    risques, conception technique adaptée, installation par des techniciens
                    certifiés, et suivi de maintenance pour garantir la pérennité de votre
                    installation.
                  </p>
                  <p>
                    Nos interventions sont réalisées conformément aux normes camerounaises et
                    internationales (NF, ISO, APSAD), garantissant ainsi la conformité
                    réglementaire de vos installations.
                  </p>
                </div>
              </div>

              {/* Prestations */}
              <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-5">
                  Nos prestations
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.prestations.map((p: string, i: number) => (
                    <div
                      key={p}
                      className="flex items-start gap-3 bg-muted rounded-xl p-4 border border-border animate-fade-up"
                      style={{ animationDelay: `${(i + 2) * 50}ms` }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm font-medium">{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-8">
                  Notre processus
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4">
                  {[
                    { step: "01", title: "Audit", desc: "Analyse des risques et besoins" },
                    { step: "02", title: "Conception", desc: "Étude technique et devis" },
                    { step: "03", title: "Installation", desc: "Pose certifiée" },
                    { step: "04", title: "Maintenance", desc: "Suivi préventif" },
                  ].map((p, i) => (
                    <div key={p.step} className="relative text-center">
                      <div className="text-4xl sm:text-5xl font-display font-black text-muted-foreground/20 mb-3">
                        {p.step}
                      </div>
                      <div className="text-brand-navy font-bold text-sm mb-1">{p.title}</div>
                      <div className="text-muted-foreground text-xs">{p.desc}</div>
                      {i < 3 && (
                        <div className="hidden sm:block absolute top-6 -right-2 w-4">
                          <ChevronRight className="w-5 h-5 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden shadow-card border border-border aspect-[16/10] bg-muted animate-fade-up" style={{ animationDelay: "300ms" }}>
                <img
                  src={service.image}
                  alt={service.titre}
                  className={`w-full h-full object-cover ${service.imagePosition || "object-center"}`}
                />
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="space-y-6">
              {/* CTA card */}
              <div className="bg-gradient-navy rounded-2xl p-7 text-white sticky top-28 shadow-elevated border border-white/10 animate-fade-up" style={{ animationDelay: "150ms" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-white/10 backdrop-blur-md border border-white/20">
                  <Icon className="w-7 h-7 text-brand-red" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">Besoin de ce service ?</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Obtenez un devis gratuit et personnalisé pour votre projet de{" "}
                  {service.titre.toLowerCase()}.
                </p>
                <div className="mb-4">
                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-red px-6 py-3.5 text-sm font-semibold text-white shadow-red hover:scale-[1.02] transition-transform"
                  >
                    Demander un devis
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
                <a
                  href="tel:+237699743283"
                  className="flex items-center justify-center gap-2 w-full border border-white/20 text-white font-semibold py-3.5 rounded-md hover:bg-white/10 transition-all text-sm"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  +237 699 74 32 83
                </a>
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="bg-muted rounded-2xl p-6 border border-border animate-fade-up" style={{ animationDelay: "250ms" }}>
                  <h4 className="font-display font-bold text-brand-navy mb-5 uppercase tracking-wider text-xs">
                    Services associés
                  </h4>
                  <div className="space-y-3">
                    {related.map((r) => {
                      const RIcon = r.icone;
                      return (
                        <Link
                          key={r.slug}
                          to={`/services/${r.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl bg-background hover:bg-white shadow-sm hover:shadow-md border border-border hover:border-brand-red/30 transition-all group"
                        >
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-red-50 group-hover:bg-gradient-red transition-colors">
                            <RIcon className="w-4 h-4 text-brand-red group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-foreground text-sm font-semibold truncate group-hover:text-brand-red transition-colors">
                              {r.titre}
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-brand-red transition-colors shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
