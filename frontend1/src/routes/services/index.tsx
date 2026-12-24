import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, ChevronRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "../../components/ui/PageHero";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "../../lib/data";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [{ title: "Nos Services | REA Système Technology" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="Nos services"
        title="Des solutions complètes pour"
        titleAccent="chaque besoin de sécurité"
        description="RST maîtrise l'ensemble des technologies de sécurité incendie, de protection électronique et d'électricité industrielle. Du diagnostic initial à la maintenance long terme."
        image={RST_MEDIA.firePumpRoom}
        icon={Shield}
        breadcrumbs={[{ label: "Services", path: "/services" }]}
        cta={{ label: "Demander un devis", path: "/contact" }}
      />

      {SERVICE_CATEGORIES.map((cat, index) => (
        <section
          key={cat.id}
          className={`py-20 sm:py-24 ${
            cat.id === "electronique" || cat.id === "industriel" ? "bg-muted" : "bg-background"
          }`}
        >
          <div className="container-wide">
            <div
              className="mb-10 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2 text-brand-navy">
                {cat.label}
              </h2>
              <p className="text-muted-foreground">{cat.desc}</p>
              <div className="w-16 h-1 rounded-full mt-4 bg-gradient-to-r from-brand-red to-transparent" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_SERVICES.filter((s) => s.categorie === cat.id).map((service, i) => {
                const Icon = service.icone;
                // Determine images dynamically or fallback to heroImg if not defined properly in data
                // In a real scenario, you'd import the assets, but here we can just use the path assuming it's in public/ or alias it.
                // For now, we'll use a placeholder logic or keep the string if it's in public.
                return (
                  <div
                    key={service.slug}
                    className="animate-fade-up"
                    style={{ animationDelay: `${(i + 1) * 100}ms` }}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className="block bg-white rounded-2xl border border-border shadow-card overflow-hidden hover:shadow-elevated hover:-translate-y-1 hover:border-brand-red/30 transition-all group"
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted card-hover-glow">
                        <img
                          src={service.image}
                          alt={service.titre}
                          className={`w-full h-full object-cover ${service.imagePosition || "object-center"} group-hover:scale-105 transition-transform duration-700`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
                        <div className="absolute top-4 right-4 w-11 h-11 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/30 group-hover:bg-brand-red transition-colors">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-display font-bold text-brand-navy text-lg group-hover:text-brand-red transition-colors">
                            {service.titre}
                          </h3>
                          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-brand-red group-hover:rotate-45 transition-all" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-5">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-1.5 text-brand-red text-sm font-semibold group-hover:gap-2.5 transition-all">
                          En savoir plus <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-gradient-navy">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-brand-red/20 blur-[120px] pointer-events-none" />
        <div className="container-wide text-center relative z-10 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mb-4">
            Besoin d'un service sur mesure ?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">
            Chaque projet est unique. Contactez-nous pour une étude personnalisée et un devis gratuit.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-6 py-4 text-sm font-semibold text-white shadow-red hover:scale-[1.03] transition-transform"
          >
            Discuter de mon projet <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
