import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, Award, Users, Clock, Target, Eye, Heart,
  ShieldCheck, Wrench, Settings2, Zap, ChevronRight, Building2
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import StatsSection from '../components/sections/StatsSection';

const TIMELINE = [
  { year: '2010', title: 'Création de RST', desc: 'Fondation du cabinet d\'étude à Yaoundé, spécialisé en sécurité incendie.' },
  { year: '2013', title: 'Extension vidéosurveillance', desc: 'Ajout des activités de vidéosurveillance et contrôle d\'accès au portefeuille.' },
  { year: '2016', title: 'Certification ISO', desc: 'Obtention des certifications ISO et conformité aux normes OHADA et BEAC.' },
  { year: '2019', title: 'Partenariats majeurs', desc: 'Signature de contrats avec les Aéroports du Cameroun et l\'IRD.' },
  { year: '2022', title: 'Centre de formation', desc: 'Lancement du centre de formation en sécurité incendie et secourisme.' },
  { year: '2024', title: '100+ clients actifs', desc: 'Plus de 100 entreprises accompagnées sur l\'ensemble du territoire camerounais.' },
];

const VALUES = [
  { icon: Target,     title: 'Excellence',      desc: 'Chaque intervention est réalisée selon les plus hauts standards de qualité et de sécurité, sans compromis.' },
  { icon: Eye,        title: 'Transparence',     desc: 'Communication claire sur nos méthodes, nos tarifs et nos délais. Aucune surprise pour nos clients.' },
  { icon: Heart,      title: 'Engagement',       desc: 'Nous nous investissons pleinement dans chaque projet, du diagnostic initial à la maintenance long terme.' },
  { icon: ShieldCheck, title: 'Fiabilité',       desc: 'Nos systèmes sont testés rigoureusement et nos techniciens sont certifiés aux normes internationales.' },
];

const TEAM_SKILLS = [
  { icon: Settings2, title: 'Techniciens spécialisés', desc: 'Formés aux systèmes FM-200, détection incendie, CCTV IP et biométrie de dernière génération.' },
  { icon: Award,     title: 'Ingénieurs certifiés', desc: 'Diplômes en génie électrique, électronique et sécurité industrielle, avec certifications internationales.' },
  { icon: Wrench,    title: 'Équipe maintenance', desc: 'Techniciens dédiés pour les contrats de maintenance préventive et les interventions curatives rapides.' },
  { icon: Users,     title: 'Formateurs agréés', desc: 'Experts en pédagogie de la sécurité, certifiés pour les formations manipulation extincteurs et évacuation.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos de RST"
        title="Un cabinet d'étude expert en"
        titleAccent="prévention des risques"
        description="Depuis 2010, REA Système Technology accompagne les entreprises, industries et institutions camerounaises dans la protection de leurs personnes, de leurs biens et de leurs infrastructures critiques."
        image="/images/realisation-3.jpg"
        icon={Building2}
        breadcrumbs={[{ label: 'À propos', path: '/a-propos' }]}
      />

      {/* ── Notre histoire */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="section-tag">Notre histoire</div>
              <h2 className="section-title mb-6">
                Plus de 10 ans au service de{' '}
                <span className="text-gradient-red">votre sécurité</span>
              </h2>
              <div className="space-y-4 text-slate-500 leading-relaxed">
                <p>
                  <strong className="text-slate-800">REA Système Technology (RST)</strong> est un cabinet d'étude camerounais fondé en 2010,
                  spécialisé dans la prévention des catastrophes et la sécurité des personnes et des biens.
                </p>
                <p>
                  Notre expertise couvre l'ensemble du spectre de la sécurité : de la <strong className="text-slate-700">protection incendie</strong> (détection, extinction automatique, extincteurs)
                  à la <strong className="text-slate-700">sécurité électronique</strong> (vidéosurveillance, contrôle d'accès, anti-intrusion),
                  en passant par l'<strong className="text-slate-700">électricité industrielle</strong> et la <strong className="text-slate-700">formation professionnelle</strong>.
                </p>
                <p>
                  Nous intervenons auprès des industries, entreprises, administrations publiques, hôpitaux, hôtels de standing,
                  centres commerciaux, institutions bancaires et particuliers sur l'ensemble du territoire camerounais,
                  principalement à Yaoundé et Douala.
                </p>
                <p>
                  Notre approche repose sur un accompagnement complet : <strong className="text-slate-700">audit des risques</strong>,
                  conception technique, installation par des techniciens certifiés, et contrats de maintenance préventive
                  pour garantir la pérennité de vos installations.
                </p>
              </div>
            </motion.div>

            {/* Right: Timeline */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="space-y-0 relative">
                <div className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-red-500 via-red-400 to-transparent" />
                {TIMELINE.map((t, i) => (
                  <motion.div
                    key={t.year}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-5 py-4 group"
                  >
                    <div className="relative shrink-0">
                      <div className="w-9 h-9 rounded-full bg-red-50 border-2 border-red-500 flex items-center justify-center group-hover:bg-red-500 transition-colors">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500 group-hover:bg-white transition-colors" />
                      </div>
                    </div>
                    <div>
                      <div className="text-red-500 text-xs font-bold tracking-wider uppercase mb-1">{t.year}</div>
                      <div className="text-slate-800 font-bold text-base mb-1">{t.title}</div>
                      <div className="text-slate-500 text-sm leading-relaxed">{t.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Nos valeurs */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="section-tag mx-auto inline-flex">Nos valeurs</div>
            <h2 className="section-title mb-4 mt-4">Ce qui guide chacune de nos interventions</h2>
            <p className="text-slate-500 text-lg">Des principes solides qui garantissent la qualité et la fiabilité de nos prestations.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-lg hover:border-red-100 hover:-translate-y-1 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-red-500 transition-colors">
                  <v.icon className="w-6 h-6 text-red-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-slate-800 text-lg mb-3">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* ── Notre équipe */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="section-tag mx-auto inline-flex">Notre équipe</div>
            <h2 className="section-title mb-4 mt-4">Des experts qualifiés à votre service</h2>
            <p className="text-slate-500 text-lg">
              Notre force réside dans nos collaborateurs : ingénieurs, techniciens certifiés et formateurs agréés, tous animés par la passion de la sécurité.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_SKILLS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#F8FAFC] rounded-2xl p-7 border border-slate-100 hover:bg-white hover:shadow-lg hover:border-red-100 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-5 group-hover:bg-red-50 transition-colors">
                  <s.icon className="w-6 h-6 text-slate-500 group-hover:text-red-500 transition-colors" />
                </div>
                <h3 className="font-display font-bold text-slate-800 text-base mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-900">
        <div className="max-w-[1280px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-black text-white mb-4">Vous avez un projet de sécurité ?</h2>
          <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">
            Notre équipe d'experts est prête à vous accompagner de l'audit à la mise en service.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contact" className="flex items-center gap-2 bg-white text-red-700 font-bold py-3 px-7 rounded-xl hover:-translate-y-0.5 transition-all shadow-lg">
              Contactez-nous <ChevronRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="flex items-center gap-2 border border-white/30 text-white font-bold py-3 px-7 rounded-xl hover:bg-white/10 transition-all">
              Voir nos services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
