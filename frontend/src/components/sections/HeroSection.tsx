'use client';
import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ShieldCheck, Camera, KeyRound, Zap, ArrowDown } from 'lucide-react';

const HERO_CARDS = [
  { icon: ShieldCheck, label: 'Sécurité Incendie', color: '#D62828', delay: 0 },
  { icon: Camera, label: 'Vidéosurveillance', color: '#F59E0B', delay: 0.15 },
  { icon: KeyRound, label: "Contrôle d'Accès", color: '#10B981', delay: 0.3 },
  { icon: Zap, label: 'Électricité', color: '#6366F1', delay: 0.45 },
];

const DATA_PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 90 + 5}%`,
  delay: Math.random() * 8,
  duration: Math.random() * 6 + 8,
  size: Math.random() > 0.5 ? 'w-1 h-1' : 'w-0.5 h-0.5',
}));

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Section principale"
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY }}
      >
        <img
          src="/images/hero-bg.jpg"
          alt="RST — Sécurité incendie et protection industrielle" className="w-full h-full object-cover" 
         
        />
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/97 via-[#0F172A]/75 to-[#0F172A]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent" />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(214,40,40,0.12) 0%, transparent 60%)',
        }}
      />

      {/* Animated data particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {DATA_PARTICLES.map((p) => (
          <div
            key={p.id}
            className={`absolute ${p.size} rounded-full bg-[#D62828]/40`}
            style={{
              left: p.left,
              bottom: '-10px',
              animation: `data-flow ${p.duration}s ${p.delay}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Grid overlay for tech feel */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 section-container w-full py-32 lg:py-0 min-h-screen flex items-center"
        style={{ opacity: overlayOpacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

          {/* LEFT — Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D62828]/30 bg-[#D62828]/10 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#D62828] animate-pulse" />
              <span className="text-[#F59E0B] text-xs font-bold tracking-widest uppercase">
                Yaoundé — Cameroun
              </span>
              <span className="text-white/40 text-xs">•</span>
              <span className="text-white/60 text-xs tracking-wider">Depuis 2010+</span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="font-display font-black text-white leading-[1.1] tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
              >
                Votre partenaire en{' '}
                <span className="relative inline-block">
                  <span className="text-gradient-red">sécurité incendie</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#D62828] to-transparent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                </span>{' '}
                et protection des infrastructures
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-white/65 leading-relaxed max-w-xl"
              style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)' }}
            >
              RST accompagne les entreprises, industries et institutions dans la conception,
              l&apos;installation et la maintenance de solutions avancées de sécurité incendie,
              de vidéosurveillance et de prévention des risques.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Demander un devis
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={scrollToServices}
                className="btn-outline"
              >
                Découvrir nos services
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 pt-2"
            >
              {[
                { value: '500+', label: 'Équipements installés' },
                { value: '100+', label: 'Clients satisfaits' },
                { value: '24/7', label: 'Assistance' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="text-[#D62828] font-display font-black text-lg">{item.value}</span>
                  <span className="text-white/40 text-xs leading-tight">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Animated Cards */}
          <div className="hidden lg:flex flex-col gap-4 relative">
            {/* Decorative background blur */}
            <div className="absolute -inset-8 bg-[#D62828]/5 rounded-3xl blur-3xl pointer-events-none" />

            {HERO_CARDS.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, x: 60, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 + card.delay, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, x: -4 }}
                style={{ animation: `float-card ${4 + i * 0.5}s ${i * 0.8}s ease-in-out infinite` }}
                className="relative bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl p-5 cursor-pointer group overflow-hidden"
              >
                {/* Scan line effect */}
                <div
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D62828]/60 to-transparent pointer-events-none"
                  style={{ animation: 'scan-line 3s linear infinite', top: 0 }}
                />

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${card.color}20`, border: `1px solid ${card.color}30` }}
                  >
                    <card.icon className="w-6 h-6" style={{ color: card.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-display font-semibold text-sm">{card.label}</div>
                    <div className="text-white/40 text-xs mt-0.5">Solutions avancées RST</div>
                  </div>
                  {/* Status dot */}
                  <div className="relative flex-shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-60" />
                  </div>
                </div>

                {/* Progress bar */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${75 + i * 6}%` }}
                  transition={{ delay: 1 + card.delay, duration: 1, ease: 'easeOut' }}
                  className="mt-3 h-0.5 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}40)` }}
                />
              </motion.div>
            ))}

            {/* Vertical connector line */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute left-6 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none"
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/80 transition-colors cursor-pointer z-10"
        aria-label="Scroll vers les services"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Découvrir</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
