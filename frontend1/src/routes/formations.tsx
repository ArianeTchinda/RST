import { createFileRoute, Link } from "@tanstack/react-router";
import {
  GraduationCap, Users, ShieldCheck, Flame, HeartPulse,
  ChevronRight, Calendar, MapPin, CheckCircle2, FileText, Clock
} from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { MediaCarousel } from "@/components/ui/MediaCarousel";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/formations")({
  head: () => ({
    meta: [{ title: "Formations | REA Système Technology" }],
  }),
  component: FormationsPage,
});

const FORMATIONS = [
  {
    id: 'manipulation-extincteurs',
    titre: 'Manipulation des extincteurs',
    duree: '1/2 journée',
    cible: 'Tout le personnel',
    icon: Flame,
    desc: "Apprendre à réagir face à un début d'incendie, identifier les classes de feu et utiliser l'extincteur approprié (eau, poudre, CO2) en toute sécurité.",
    programme: ['Théorie du feu et modes de propagation', 'Les différents types d\'extincteurs', 'Consignes de sécurité', 'Exercices pratiques sur feux réels ou bacs écologiques'],
  },
  {
    id: 'evacuation',
    titre: 'Évacuation & Guides files',
    duree: '1 journée',
    cible: 'Équipes d\'évacuation',
    icon: Users,
    desc: 'Former le personnel désigné aux techniques d\'évacuation et de mise en sécurité, et organiser les rôles (guide-file, serre-file).',
    programme: ['Rôles et missions (guide-file, serre-file)', 'Connaissance des itinéraires et points de rassemblement', 'Alarme et alerte', 'Exercice d\'évacuation grandeur nature'],
  },
  {
    id: 'sst',
    titre: 'Sauveteur Secouriste du Travail (SST)',
    duree: '2 jours',
    cible: 'Personnel désigné',
    icon: HeartPulse,
    desc: 'Acquérir les gestes de premiers secours pour intervenir efficacement face à une situation d\'accident du travail.',
    programme: ['Protéger, examiner, alerter, secourir', 'Réanimation cardio-pulmonaire et défibrillateur', 'Saignements abondants, étouffements, brûlures', 'Mise en situation pratique'],
  },
  {
    id: 'epi',
    titre: 'Équipier de Première Intervention (EPI)',
    duree: '1 jour',
    cible: 'Équipe d\'intervention',
    icon: ShieldCheck,
    desc: 'Formation approfondie pour le personnel chargé d\'intervenir immédiatement sur un début d\'incendie avec les moyens de premier secours.',
    programme: ['Rôle de l\'EPI', 'Moyens de secours (Extincteurs, RIA)', 'Démarche d\'intervention', 'Mise en situation avec port d\'Appareil Respiratoire Isolant (ARI) - optionnel'],
  }
];

function FormationsPage() {
  useReveal();
  const trainingSlides = [
    { image: RST_MEDIA.formationClassroom, alt: "Session de formation RST en salle", subtitle: "Théorie", caption: "Formation réglementaire en salle" },
    { image: RST_MEDIA.trainingLiveFire, alt: "Exercice pratique sur feu réel", subtitle: "Pratique", caption: "Manipulation d'extincteurs sur feu réel" },
    { image: RST_MEDIA.formationBoardroom, alt: "Séminaire sécurité incendie en entreprise", subtitle: "Intra-entreprise", caption: "Sensibilisation des équipes en entreprise" },
    { image: RST_MEDIA.formationEvacuation, alt: "Exercice d'évacuation", subtitle: "Évacuation", caption: "Mise en situation d'évacuation rapide" },
    { image: RST_MEDIA.formationSlides, alt: "Présentation classes de feu", subtitle: "Pédagogie", caption: "Maîtrise des classes de feu A, B, C, D, F" },
  ];

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="Centre de formation"
        title="Formations en"
        titleAccent="Sécurité & Prévention"
        description="Parce que la technologie ne suffit pas, RST forme vos équipes aux bons réflexes. Nos formations théoriques et pratiques garantissent une réaction efficace face aux risques."
        image={RST_MEDIA.formationClassroom}
        icon={GraduationCap}
        breadcrumbs={[{ label: 'Formations', path: '/formations' }]}
        cta={{ label: "Demander un catalogue", path: "/contact" }}
      />

      <section className="py-24 sm:py-32 bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Main content */}
            <div className="lg:col-span-2 space-y-14">
              <div className="animate-fade-up">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-5">Notre approche pédagogique</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Le centre de formation RST propose des programmes certifiants, animés par des formateurs agréés ayant une solide expérience de terrain. 
                  Notre approche privilégie la pratique : mises en situation, utilisation de matériels réels (extincteurs, mannequins de secourisme, générateurs de flammes écologiques) pour garantir l'acquisition des bons réflexes.
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-muted p-6 rounded-2xl border border-border shadow-sm text-center transition-all hover:shadow-card hover:-translate-y-1">
                    <div className="text-4xl font-display font-black text-brand-red mb-2">70%</div>
                    <div className="text-brand-navy text-sm font-bold uppercase tracking-wider">De pratique</div>
                  </div>
                  <div className="bg-muted p-6 rounded-2xl border border-border shadow-sm text-center transition-all hover:shadow-card hover:-translate-y-1">
                    <div className="text-4xl font-display font-black text-brand-red mb-2">100+</div>
                    <div className="text-brand-navy text-sm font-bold uppercase tracking-wider">Sessions par an</div>
                  </div>
                  <div className="bg-muted p-6 rounded-2xl border border-border shadow-sm text-center transition-all hover:shadow-card hover:-translate-y-1">
                    <div className="text-4xl font-display font-black text-brand-red mb-2">Agréé</div>
                    <div className="text-brand-navy text-sm font-bold uppercase tracking-wider">Ministère de l'Emploi</div>
                  </div>
                </div>
                <div className="mt-8 reveal">
                  <MediaCarousel slides={trainingSlides} slidesPerView="single" autoplayMs={4000} />
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-navy mb-4 animate-fade-up">Nos programmes</h2>
                {FORMATIONS.map((form, i) => (
                  <div 
                    key={form.id}
                    className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-card hover:shadow-elevated hover:border-brand-red/30 transition-all animate-fade-up"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 border border-brand-red/10">
                        <form.icon className="w-8 h-8 text-brand-red" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-brand-navy mb-3">{form.titre}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-brand-navy font-semibold mb-4">
                          <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border">
                            <Clock className="w-4 h-4 text-brand-orange" /> {form.duree}
                          </span>
                          <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border">
                            <Users className="w-4 h-4 text-brand-orange" /> {form.cible}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{form.desc}</p>
                        
                        <div className="bg-muted rounded-xl p-5 border border-border">
                          <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-4">Au programme :</div>
                          <ul className="grid sm:grid-cols-2 gap-3">
                            {form.programme.map(p => (
                              <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                                <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                                <span className="leading-snug">{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-gradient-navy rounded-2xl p-7 sm:p-8 text-white sticky top-28 shadow-elevated border border-white/10 animate-fade-up" style={{ animationDelay: "200ms" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-white/10 backdrop-blur-md border border-white/20">
                  <Calendar className="w-7 h-7 text-brand-red" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">Planifier une session</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Nos formations peuvent se dérouler dans vos locaux (intra-entreprise) pour une mise en situation sur votre propre matériel, ou dans notre centre (inter-entreprise).
                </p>
                <div className="mb-5">
                  <Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-red px-6 py-3.5 text-sm font-semibold text-white shadow-red hover:scale-[1.03] transition-transform">
                    Demander un devis
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex items-start gap-3 text-sm text-white/70 pt-5 border-t border-white/10">
                  <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                  Intervention possible sur tout le territoire camerounais.
                </div>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-border shadow-card animate-fade-up" style={{ animationDelay: "300ms" }}>
                 <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-muted">
                     <FileText className="w-5 h-5 text-brand-navy" />
                   </div>
                   <h4 className="font-display font-bold text-brand-navy text-lg">Obligation légale</h4>
                 </div>
                 <p className="text-muted-foreground text-sm leading-relaxed">
                   Selon le code du travail, l'employeur est tenu d'organiser des formations pratiques et appropriées en matière de sécurité au bénéfice des travailleurs.
                 </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
