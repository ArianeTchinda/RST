import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  GraduationCap, Users, ShieldCheck, Flame, HeartPulse, 
  ChevronRight, Calendar, MapPin, CheckCircle2, FileText, Clock
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';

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

export default function FormationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Centre de formation"
        title="Formations en"
        titleAccent="Sécurité & Prévention"
        description="Parce que la technologie ne suffit pas, RST forme vos équipes aux bons réflexes. Nos formations théoriques et pratiques garantissent une réaction efficace face aux risques."
        image="/images/formation-securite-incendie.jpg"
        icon={GraduationCap}
        breadcrumbs={[{ label: 'Formations', path: '/formations' }]}
        cta={{ label: "Demander un catalogue", path: "/contact" }}
      />

      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-4">Notre approche pédagogique</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Le centre de formation RST propose des programmes certifiants, animés par des formateurs agréés ayant une solide expérience de terrain. 
                  Notre approche privilégie la pratique : mises en situation, utilisation de matériels réels (extincteurs, mannequins de secourisme, générateurs de flammes écologiques) pour garantir l'acquisition des bons réflexes.
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-center">
                    <div className="text-3xl font-display font-black text-red-500 mb-1">70%</div>
                    <div className="text-slate-500 text-sm font-semibold">De pratique</div>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-center">
                    <div className="text-3xl font-display font-black text-red-500 mb-1">100+</div>
                    <div className="text-slate-500 text-sm font-semibold">Sessions par an</div>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-center">
                    <div className="text-3xl font-display font-black text-red-500 mb-1">Agreé</div>
                    <div className="text-slate-500 text-sm font-semibold">Ministère de l'Emploi</div>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-6">
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-2">Nos programmes</h2>
                {FORMATIONS.map((form, i) => (
                  <motion.div 
                    key={form.id}
                    initial={{ opacity: 0, y: 15 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                      <div className="w-16 h-16 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                        <form.icon className="w-8 h-8 text-red-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-slate-800 mb-2">{form.titre}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 font-medium mb-4">
                          <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-lg">
                            <Clock className="w-4 h-4 text-red-400" /> {form.duree}
                          </span>
                          <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-lg">
                            <Users className="w-4 h-4 text-red-400" /> {form.cible}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-5">{form.desc}</p>
                        
                        <div className="bg-slate-50 rounded-xl p-4">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Au programme :</div>
                          <ul className="grid sm:grid-cols-2 gap-2">
                            {form.programme.map(p => (
                              <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-[#0A0F1A] rounded-2xl p-7 text-white sticky top-28">
                <Calendar className="w-8 h-8 text-red-400 mb-4" />
                <h3 className="font-display font-bold text-xl mb-3">Planifier une session</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Nos formations peuvent se dérouler dans vos locaux (intra-entreprise) pour une mise en situation sur votre propre matériel, ou dans notre centre (inter-entreprise).
                </p>
                <Link to="/contact" className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all mb-3">
                  Demander un devis
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <div className="flex items-center gap-3 text-sm text-white/70 mt-4 pt-4 border-t border-white/10">
                  <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                  Intervention possible sur tout le territoire camerounais.
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                 <FileText className="w-6 h-6 text-slate-400 mb-3" />
                 <h4 className="font-display font-bold text-slate-800 mb-2">Obligation légale</h4>
                 <p className="text-slate-500 text-sm leading-relaxed">
                   Selon le code du travail, l'employeur est tenu d'organiser des formations pratiques et appropriées en matière de sécurité au bénéfice des travailleurs.
                 </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
