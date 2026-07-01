import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield, Camera, KeyRound, Zap, CheckCircle2, ArrowRight,
  Flame, Clock, Star, ChevronRight, Users, Award, Wrench, Phone
} from 'lucide-react';
import ServicesSection from '../components/sections/ServicesSection';
import StatsSection from '../components/sections/StatsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';

/* ────────────────────────────────────────────
   HERO SECTION
──────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#0A0F1A] overflow-hidden">
      {/* Video background */}
      <video
        autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      >
        <source
          src="https://player.vimeo.com/external/403666277.sd.mp4?s=d94a9dd13049b49bcf2044e0ffaf2c9d78cd01b5&profile_id=164&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1A] via-[#0A0F1A]/90 to-red-950/30" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-red-900/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Company name badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0">
                <img src="/images/logo.jpg" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="leading-tight">
                <div className="text-white font-bold text-sm">
                  <span className="text-red-400">REA</span> Système Technology
                </div>
                <div className="text-white/40 text-[0.65rem] font-semibold tracking-wider uppercase">
                  Sécurité · Ingénierie · Cameroun
                </div>
              </div>
            </motion.div>

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-[clamp(2.4rem,5vw,4rem)] font-display font-black text-white leading-[1.08] tracking-tight mb-6"
            >
              Protection Incendie,{' '}
              <span className="bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent">
                Sécurité Électronique
              </span>
              <br />& Prévention des Risques
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/55 text-[1.1rem] leading-relaxed max-w-lg mb-8"
            >
              Votre partenaire de confiance au Cameroun pour la conception, l'installation et la maintenance de systèmes de sécurité industrielle et de protection électronique.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link to="/contact" className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3.5 px-7 rounded-xl shadow-lg shadow-red-900/40 hover:-translate-y-0.5 transition-all text-[0.95rem]">
                Obtenir un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="flex items-center gap-2 bg-white/5 border border-white/15 backdrop-blur-sm text-white font-bold py-3.5 px-7 rounded-xl hover:bg-white/10 transition-all text-[0.95rem]">
                Nos services
              </Link>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 items-center"
            >
              {[
                { icon: Award, text: 'Certifiés ISO' },
                { icon: Star, text: '100+ Clients' },
                { icon: Clock, text: 'Intervention 24h' },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <b.icon className="w-4 h-4 text-red-400" />
                  <span className="text-white/45 text-sm font-semibold">{b.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Expertise cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="hidden lg:grid grid-cols-2 gap-3"
          >
            {[
              { icon: Flame,    label: 'Sécurité Incendie',    desc: 'Détection & suppression',    color: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/15', path: '/services/securite-incendie' },
              { icon: Camera,   label: 'Vidéosurveillance',    desc: 'IP 4K, CCTV, cloud',         color: 'text-amber-400',  bg: 'bg-amber-500/10',  border: 'border-amber-500/15', path: '/services/videosurveillance' },
              { icon: KeyRound, label: "Contrôle d'Accès",     desc: 'RFID, biométrie',             color: 'text-emerald-400',bg: 'bg-emerald-500/10',border: 'border-emerald-500/15', path: '/services/controle-acces' },
              { icon: Zap,      label: 'Électricité',          desc: 'Fort & faible courant',       color: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/15', path: '/services/electricite' },
              { icon: Shield,   label: 'Extincteurs & RIA',    desc: 'Maintenance certifiée',       color: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/15', path: '/services/extincteurs-ria' },
              { icon: Users,    label: 'Formations',           desc: 'Sécurité & secourisme',       color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/15', path: '/formations' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.07 }}
              >
                <Link
                  to={item.path}
                  className={`block p-5 rounded-2xl ${item.bg} border ${item.border} backdrop-blur-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group`}
                >
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-3`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="text-white font-bold text-sm mb-1 group-hover:text-white/90">{item.label}</div>
                  <div className="text-white/35 text-xs">{item.desc}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 float"
      >
        <span className="text-white/25 text-[0.65rem] tracking-[0.15em] uppercase">Découvrir</span>
        <div className="w-px h-10 bg-gradient-to-b from-red-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────
   URGENCE BAND
──────────────────────────────────────────── */
function UrgenceBand() {
  return (
    <section className="bg-gradient-to-r from-red-700 to-red-900 py-5">
      <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-display font-bold text-base">Urgence Incendie ou Sécurité ?</div>
            <div className="text-white/70 text-sm">Intervention sous 24h à Yaoundé et Douala</div>
          </div>
        </div>
        <a href="tel:+237699743283" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/25 backdrop-blur-sm text-white font-bold text-base hover:bg-white/25 transition-colors">
          <Phone className="w-4 h-4" />
          +237 699 74 32 83
        </a>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────
   ABOUT PREVIEW (short version for homepage)
──────────────────────────────────────────── */
function AboutPreview() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img src="/images/realisation-3.jpg" alt="Équipe RST" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/50 to-transparent" />
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-5 -right-5 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-5 shadow-2xl shadow-red-900/30">
              <div className="text-white font-display font-black text-4xl leading-none">10+</div>
              <div className="text-white/70 text-xs mt-1 leading-tight">Années<br/>d'expertise</div>
            </div>
            <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-red-500/25 rounded-2xl pointer-events-none" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="section-tag">Qui sommes-nous</div>
            <h2 className="section-title">
              Un cabinet d'étude expert en{' '}
              <span className="text-gradient-red">sécurité et prévention</span>
            </h2>
            <p className="text-slate-500 leading-relaxed">
              <strong className="text-slate-800">REA Système Technology</strong> est un cabinet d'étude basé à Yaoundé, spécialisé dans la prévention des catastrophes, la sécurité incendie et la sécurité électronique. Depuis plus de 10 ans, nous accompagnons industries, hôpitaux, banques et institutions à travers le Cameroun.
            </p>
            <ul className="space-y-3">
              {[
                'Étude et conception sur mesure',
                'Installation par des techniciens certifiés',
                'Maintenance préventive et curative',
                'Conformité aux normes internationales',
              ].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/a-propos" className="inline-flex items-center gap-2 text-red-600 font-bold text-sm hover:gap-3 transition-all">
              En savoir plus sur RST
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────
   CTA BAND
──────────────────────────────────────────── */
function CtaBand() {
  return (
    <section className="relative py-24 bg-[#0A0F1A] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-red-600/8 blur-[60px] pointer-events-none" />
      <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="section-tag mx-auto inline-flex">Intervention rapide</div>
          <h2 className="section-title text-white mb-4 mt-4">Votre sécurité ne peut pas attendre</h2>
          <p className="text-white/50 text-lg max-w-lg mx-auto mb-8">
            Audit de vos risques, devis personnalisé, installation certifiée. Contactez-nous aujourd'hui.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/contact" className="btn-primary">
              Demander un devis <ChevronRight className="w-4 h-4" />
            </Link>
            <Link to="/realisations" className="btn-outline-white">Voir nos réalisations</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────
   HOME PAGE
──────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <UrgenceBand />
      <AboutPreview />
      <TestimonialsSection />
      <CtaBand />
    </>
  );
}
