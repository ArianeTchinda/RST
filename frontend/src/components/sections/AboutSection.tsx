'use client';
import { useRef } from 'react';

import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Award, Users, Clock } from 'lucide-react';

const CHECK_ITEMS = [
  'Étude et conception sur mesure',
  'Installation par des techniciens certifiés',
  'Maintenance préventive et curative',
  'Conformité aux normes camerounaises et internationales',
  'Intervention rapide sous 24h à Yaoundé et Douala',
];

const CERTIFS = [
  { icon: Award, label: 'Certifié ISO' },
  { icon: Users, label: '100+ Clients' },
  { icon: Clock, label: 'Depuis 2010' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      id="apropos"
      className="py-28 bg-[#F8FAFC] relative overflow-hidden"
      aria-label="À propos de RST"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D62828]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#F59E0B]/5 blur-3xl pointer-events-none" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-2xl">
              <img
                src="/images/realisation-3.jpg"
                alt="Équipe RST en intervention"
                className="w-full h-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />

              {/* Badge on image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                  <div>
                    <div className="text-white font-semibold text-sm">Intervention en cours</div>
                    <div className="text-white/60 text-xs">Hôtel 5★ — Yaoundé</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#D62828] rounded-2xl p-5 shadow-2xl hidden md:block"
            >
              <div className="text-white font-display font-black text-3xl leading-none">10+</div>
              <div className="text-white/80 text-xs mt-1 leading-tight">Années<br />d&apos;expertise</div>
            </motion.div>

            {/* Corner accent */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#D62828]/30 rounded-2xl pointer-events-none" />
          </motion.div>

          {/* RIGHT — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <motion.div variants={itemVariants}>
              <span className="section-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D62828]" />
                Qui sommes-nous ?
              </span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="section-title">
              Cabinet d&apos;étude expert en{' '}
              <span className="text-gradient-red">prévention des risques</span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-[#64748B] leading-relaxed text-base">
              <strong className="text-[#0F172A]">REA Système Technology</strong> est un cabinet d&apos;étude
              spécialisé dans la prévention des catastrophes, la sécurité incendie et la sécurité électronique.
            </motion.p>

            <motion.p variants={itemVariants} className="text-[#64748B] leading-relaxed text-base">
              Nous accompagnons nos clients depuis l&apos;analyse des besoins jusqu&apos;à la maintenance des
              équipements afin de garantir une <strong className="text-[#0F172A]">protection optimale
              des personnes et des biens</strong>.
            </motion.p>

            <motion.p variants={itemVariants} className="text-[#64748B] leading-relaxed text-base">
              Nous intervenons auprès des industries, entreprises, administrations, hôpitaux, hôtels,
              centres commerciaux, banques et particuliers à travers le Cameroun.
            </motion.p>

            {/* Checklist */}
            <motion.ul variants={itemVariants} className="space-y-3">
              {CHECK_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D62828] flex-shrink-0 mt-0.5" />
                  <span className="text-[#334155] text-sm">{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Certifications row */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              {CERTIFS.map((c) => (
                <div key={c.label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm"
                >
                  <c.icon className="w-4 h-4 text-[#D62828]" />
                  <span className="text-[#0F172A] text-xs font-semibold">{c.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Nous contacter
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
