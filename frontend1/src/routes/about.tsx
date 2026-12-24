import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Users,
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Wrench,
  Settings2,
  ChevronRight,
  Building2,
} from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { MediaCarousel } from "@/components/ui/MediaCarousel";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "À propos | REA Système Technology" }],
  }),
  component: AboutPage,
});

const TIMELINE = [
  { year: "2010", title: "Création de RST", desc: "Fondation du cabinet d'étude à Yaoundé, spécialisé en sécurité incendie." },
  { year: "2013", title: "Extension vidéosurveillance", desc: "Ajout des activités de vidéosurveillance et contrôle d'accès au portefeuille." },
  { year: "2016", title: "Certification ISO", desc: "Obtention des certifications ISO et conformité aux normes OHADA et BEAC." },
  { year: "2019", title: "Partenariats majeurs", desc: "Signature de contrats avec les Aéroports du Cameroun et l'IRD." },
  { year: "2022", title: "Centre de formation", desc: "Lancement du centre de formation en sécurité incendie et secourisme." },
  { year: "2024", title: "100+ clients actifs", desc: "Plus de 100 entreprises accompagnées sur l'ensemble du territoire camerounais." },
];

const VALUES = [
  { icon: Target, title: "Excellence", desc: "Chaque intervention est réalisée selon les plus hauts standards de qualité et de sécurité, sans compromis." },
  { icon: Eye, title: "Transparence", desc: "Communication claire sur nos méthodes, nos tarifs et nos délais. Aucune surprise pour nos clients." },
  { icon: Heart, title: "Engagement", desc: "Nous nous investissons pleinement dans chaque projet, du diagnostic initial à la maintenance long terme." },
  { icon: ShieldCheck, title: "Fiabilité", desc: "Nos systèmes sont testés rigoureusement et nos techniciens sont certifiés aux normes internationales." },
];

const TEAM_SKILLS = [
  { icon: Settings2, title: "Techniciens spécialisés", desc: "Formés aux systèmes FM-200, détection incendie, CCTV IP et biométrie de dernière génération." },
  { icon: Award, title: "Ingénieurs certifiés", desc: "Diplômes en génie électrique, électronique et sécurité industrielle, avec certifications internationales." },
  { icon: Wrench, title: "Équipe maintenance", desc: "Techniciens dédiés pour les contrats de maintenance préventive et les interventions curatives rapides." },
  { icon: Users, title: "Formateurs agréés", desc: "Experts en pédagogie de la sécurité, certifiés pour les formations manipulation extincteurs et évacuation." },
];

function AboutPage() {
  useReveal();
  const teamSlides = [
    { image: RST_MEDIA.teamShowroom, alt: "Équipe RST dans le showroom", subtitle: "Notre équipe", caption: "Techniciens & ingénieurs RST", position: "object-top" },
    { image: RST_MEDIA.teamFacade, alt: "Siège RST au Cameroun", subtitle: "Nos locaux", caption: "Présence permanente à Yaoundé" },
    { image: RST_MEDIA.hydrauliquePumpStation, alt: "Installation de station de pompage", subtitle: "Terrain", caption: "Réseaux hydrauliques incendie", position: "object-top" },
    { image: RST_MEDIA.formationBoardroom, alt: "Formation en entreprise", subtitle: "Formation", caption: "Accompagnement des organisations" },
  ];

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="À propos de RST"
        title="Un cabinet d'étude expert en"
        titleAccent="prévention des risques"
        description="Depuis 2010, REA Système Technology accompagne les entreprises, industries et institutions camerounaises dans la protection de leurs personnes, de leurs biens et de leurs infrastructures critiques."
        image={RST_MEDIA.teamShowroom}
        icon={Building2}
        breadcrumbs={[{ label: "À propos", path: "/about" }]}
      />

      {/* ── Notre histoire */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div className="animate-fade-up">
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Notre histoire</div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight mb-6">
                Plus de 10 ans au service de{" "}
                <span className="text-gradient-red">votre sécurité</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-brand-navy">REA Système Technology (RST)</strong> est un cabinet d'étude camerounais fondé en 2010,
                  spécialisé dans la prévention des catastrophes et la sécurité des personnes et des biens.
                </p>
                <p>
                  Notre expertise couvre l'ensemble du spectre de la sécurité : de la <strong className="text-brand-red">protection incendie</strong> (détection, extinction automatique, extincteurs)
                  à la <strong className="text-brand-navy">sécurité électronique</strong> (vidéosurveillance, contrôle d'accès, anti-intrusion),
                  en passant par l'<strong className="text-brand-navy">électricité industrielle</strong> et la <strong className="text-brand-navy">formation professionnelle</strong>.
                </p>
                <p>
                  Nous intervenons auprès des industries, entreprises, administrations publiques, hôpitaux, hôtels de standing,
                  centres commerciaux, institutions bancaires et particuliers sur l'ensemble du territoire camerounais,
                  principalement à Yaoundé et Douala.
                </p>
                <p>
                  Notre approche repose sur un accompagnement complet : <strong className="text-brand-red">audit des risques</strong>,
                  conception technique, installation par des techniciens certifiés, et contrats de maintenance préventive
                  pour garantir la pérennité de vos installations.
                </p>
              </div>
            </div>

            {/* Right: Timeline */}
            <div className="animate-fade-up" style={{ animationDelay: "150ms" }}>
              <div className="space-y-0 relative">
                <div className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-brand-red via-brand-red/50 to-transparent" />
                {TIMELINE.map((t, i) => (
                  <div
                    key={t.year}
                    className="flex gap-5 py-4 group animate-fade-up"
                    style={{ animationDelay: `${(i + 2) * 100}ms` }}
                  >
                    <div className="relative shrink-0">
                      <div className="w-9 h-9 rounded-full bg-red-50 border-2 border-brand-red flex items-center justify-center group-hover:bg-brand-red transition-colors">
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-red group-hover:bg-white transition-colors" />
                      </div>
                    </div>
                    <div>
                      <div className="text-brand-red text-xs font-bold tracking-wider uppercase mb-1">{t.year}</div>
                      <div className="text-brand-navy font-bold text-base mb-1">{t.title}</div>
                      <div className="text-muted-foreground text-sm leading-relaxed">{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Nos valeurs */}
      <section className="py-24 sm:py-32 bg-muted">
        <div className="container-wide">
          <div className="text-center mb-14 max-w-2xl mx-auto animate-fade-up">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Nos valeurs</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight mb-4">
              Ce qui guide chacune de nos interventions
            </h2>
            <p className="text-muted-foreground text-lg">
              Des principes solides qui garantissent la qualité et la fiabilité de nos prestations.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-7 border border-border shadow-card hover:shadow-elevated hover:border-brand-red/30 hover:-translate-y-1 transition-all group animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-gradient-red transition-colors">
                  <v.icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-brand-navy text-lg mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Notre équipe */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide">
          <div className="text-center mb-14 max-w-2xl mx-auto animate-fade-up">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Notre équipe</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight mb-4">
              Des experts qualifiés à votre service
            </h2>
            <p className="text-muted-foreground text-lg">
              Notre force réside dans nos collaborateurs : ingénieurs, techniciens certifiés et formateurs agréés, tous animés par la passion de la sécurité.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_SKILLS.map((s, i) => (
              <div
                key={s.title}
                className="bg-muted rounded-2xl p-7 border border-border hover:bg-white hover:shadow-card hover:border-brand-red/20 transition-all group animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5 group-hover:bg-red-50 transition-colors">
                  <s.icon className="w-6 h-6 text-muted-foreground group-hover:text-brand-red transition-colors" />
                </div>
                <h3 className="font-display font-bold text-brand-navy text-base mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid lg:grid-cols-[1.5fr_1fr] gap-6 items-stretch reveal">
            <MediaCarousel slides={teamSlides} slidesPerView="single" autoplayMs={4500} />
            <div className="rounded-2xl border border-border shadow-card bg-muted p-8 flex flex-col items-center justify-center text-center">
              <img
                src={RST_MEDIA.sypesicLogo}
                alt="Logo SYPESIC — Syndicat Patronal des Entreprises de Sécurité Incendie du Cameroun"
                className="h-36 w-36 object-contain rounded-xl bg-white p-3 shadow-sm mb-5 transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
              <div className="font-display font-bold text-brand-navy text-lg">Membre SYPESIC</div>
              <p className="text-sm text-muted-foreground mt-2 max-w-xs leading-relaxed">
                Syndicat Patronal des Entreprises de Sécurité Incendie du Cameroun
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-gradient-navy">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-brand-red/20 blur-[120px] pointer-events-none" />
        <div className="container-wide text-center relative z-10 animate-fade-up">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Vous avez un projet de sécurité ?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">
            Notre équipe d'experts est prête à vous accompagner de l'audit à la mise en service.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-6 py-3.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
            >
              Contactez-nous <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 backdrop-blur px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Voir nos services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
