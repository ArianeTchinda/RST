'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Award, Zap, Settings2, FileCheck, Cpu, Wrench,
  ShieldCheck, HeartHandshake
} from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: 'Expertise certifiée',
    description: 'Plus de 10 ans d\'expérience avec des techniciens formés aux normes internationales.',
    accent: '#D62828',
  },
  {
    icon: Zap,
    title: 'Réactivité maximale',
    description: 'Intervention sous 24h à Yaoundé, équipe mobilisable 7j/7 pour les urgences.',
    accent: '#F59E0B',
  },
  {
    icon: Settings2,
    title: 'Solutions sur mesure',
    description: 'Chaque projet est étudié selon vos contraintes techniques, budgétaires et réglementaires.',
    accent: '#10B981',
  },
  {
    icon: FileCheck,
    title: 'Respect des normes',
    description: 'Conformité totale aux normes OHADA, BEAC, NF et réglementations camerounaises.',
    accent: '#6366F1',
  },
  {
    icon: Cpu,
    title: 'Technologies avancées',
    description: 'Équipements de dernière génération : caméras 4K, FM-200, biométrie multi-facteurs.',
    accent: '#0EA5E9',
  },
  {
    icon: Wrench,
    title: 'Maintenance préventive',
    description: 'Contrats de maintenance sur mesure pour garantir la fiabilité de vos installations.',
    accent: '#D62828',
  },
  {
    icon: ShieldCheck,
    title: 'Garantie totale',
    description: 'Toutes nos installations sont garanties et accompagnées d\'un support technique dédié.',
    accent: '#F59E0B',
  },
  {
    icon: HeartHandshake,
    title: 'Accompagnement client',
    description: 'De l\'audit initial à la formation de vos équipes, RST reste votre partenaire au quotidien.',
    accent: '#10B981',
  },
];

export default function WhyUsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="pourquoi-rst"
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0F172A 0%, #1a0a0a 50%, #0F172A 100%)' }}
      aria-label="Pourquoi choisir RST"
    >
      {/* Red glow top-left */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(214,40,40,0.12) 0%, transparent 70%)', transform: 'translate(-30%, -30%)' }}
      />
      {/* Orange glow bottom-right */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)', transform: 'translate(30%, 30%)' }}
      />

      {/* Grid texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D62828]/30 bg-[#D62828]/10 text-[#F59E0B] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D62828] animate-pulse" />
            Pourquoi nous choisir
          </span>
          <h2 className="section-title light mb-4">
            L&apos;excellence au service de{' '}
            <span className="text-gradient-red">votre sécurité</span>
          </h2>
          <p className="section-subtitle light mx-auto">
            Chaque détail de notre approche est pensé pour vous offrir la meilleure
            protection possible avec un service irréprochable.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="why-card group"
            >
              <div className="icon-box">
                <reason.icon className="w-6 h-6" style={{ color: reason.accent }} />
              </div>
              <h3 className="font-display font-bold text-white text-base mb-2">{reason.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{reason.description}</p>

              {/* Bottom line */}
              <div
                className="mt-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: `linear-gradient(90deg, ${reason.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
