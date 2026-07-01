import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Phone, ArrowLeft } from 'lucide-react';
import { ALL_SERVICES } from './ServicesPage';
import PageHero from '../components/ui/PageHero';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = ALL_SERVICES.find(s => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = service.icone;
  const related = ALL_SERVICES.filter(s => s.categorie === service.categorie && s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.categorie === 'incendie' ? 'Sécurité Incendie' : service.categorie === 'electronique' ? 'Sécurité Électronique' : 'Services'}
        title={service.titre}
        description={service.longDesc}
        image={service.image}
        icon={Icon}
        breadcrumbs={[
          { label: 'Services', path: '/services' },
          { label: service.titre, path: `/services/${slug}` },
        ]}
        cta={{ label: 'Demander un devis', path: '/contact' }}
        ctaSecondary={{ label: 'Tous les services', path: '/services' }}
      />

      {/* ── Détail du service */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-14">

            {/* Left: Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* About */}
              <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-5">
                  À propos de ce service
                </h2>
                <div className="text-slate-500 leading-relaxed space-y-4">
                  <p>{service.longDesc}</p>
                  <p>
                    Chez <strong className="text-slate-700">REA Système Technology</strong>, nous adoptons une approche rigoureuse pour chaque projet :
                    analyse préalable des risques, conception technique adaptée, installation par des techniciens certifiés,
                    et suivi de maintenance pour garantir la pérennité de votre installation.
                  </p>
                  <p>
                    Nos interventions sont réalisées conformément aux normes camerounaises et internationales (NF, ISO, APSAD),
                    garantissant ainsi la conformité réglementaire de vos installations.
                  </p>
                </div>
              </motion.div>

              {/* Prestations */}
              <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-5">
                  Nos prestations
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.prestations.map((p, i) => (
                    <motion.div
                      key={p}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 bg-[#F8FAFC] rounded-xl p-4 border border-slate-100"
                    >
                      <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm font-medium">{p}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Process */}
              <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-2xl font-display font-bold text-slate-800 mb-5">
                  Notre processus
                </h2>
                <div className="grid sm:grid-cols-4 gap-4">
                  {[
                    { step: '01', title: 'Audit', desc: 'Analyse des risques et besoins' },
                    { step: '02', title: 'Conception', desc: 'Étude technique et devis' },
                    { step: '03', title: 'Installation', desc: 'Pose par techniciens certifiés' },
                    { step: '04', title: 'Maintenance', desc: 'Suivi préventif et curatif' },
                  ].map((p, i) => (
                    <div key={p.step} className="relative text-center">
                      <div className="text-4xl font-display font-black text-red-100 mb-2">{p.step}</div>
                      <div className="text-slate-800 font-bold text-sm mb-1">{p.title}</div>
                      <div className="text-slate-500 text-xs">{p.desc}</div>
                      {i < 3 && (
                        <div className="hidden sm:block absolute top-4 -right-2 w-4">
                          <ChevronRight className="w-4 h-4 text-red-200" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img src={service.image} alt={service.titre} className="w-full h-72 object-cover" />
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="space-y-6">
              {/* CTA card */}
              <div className="bg-[#0A0F1A] rounded-2xl p-7 text-white sticky top-28">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: `${service.color}20`, border: `1px solid ${service.color}40` }}
                >
                  <Icon className="w-7 h-7" style={{ color: service.color }} />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">Besoin de ce service ?</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  Obtenez un devis gratuit et personnalisé pour votre projet de {service.titre.toLowerCase()}.
                </p>
                <Link to="/contact" className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-900/30 hover:-translate-y-0.5 transition-all mb-3">
                  Demander un devis
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a href="tel:+237699743283" className="flex items-center justify-center gap-2 w-full border border-white/15 text-white/80 font-semibold py-3 rounded-xl hover:bg-white/5 transition-all text-sm">
                  <Phone className="w-4 h-4" />
                  +237 699 74 32 83
                </a>
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100">
                  <h4 className="font-display font-bold text-slate-800 mb-4">Services associés</h4>
                  <div className="space-y-3">
                    {related.map(r => {
                      const RIcon = r.icone;
                      return (
                        <Link
                          key={r.slug}
                          to={`/services/${r.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all group"
                        >
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${r.color}15` }}>
                            <RIcon className="w-4 h-4" style={{ color: r.color }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-slate-700 text-sm font-semibold truncate">{r.titre}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-red-400 transition-colors shrink-0" />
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
    </>
  );
}
