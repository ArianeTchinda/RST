'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCountUp } from '../../hooks/useAnimations';

const STATS = [
  { value: 500, suffix: '+', label: 'Équipements installés', description: 'Extincteurs, caméras, détecteurs' },
  { value: 100, suffix: '+', label: 'Clients accompagnés', description: 'Industries, hôpitaux, banques' },
  { value: 10, suffix: '+', label: "Années d'expertise", description: 'Au service de la sécurité' },
  { value: 24, suffix: '/7', label: 'Assistance technique', description: 'Disponibilité permanente' },
];

function StatCounter({ value, suffix, label, description, inView }: {
  value: number; suffix: string; label: string; description: string; inView: boolean;
}) {
  const count = useCountUp(value, 2000, inView);

  return (
    <div className="stat-card group">
      <div className="text-[#D62828] font-display font-black leading-none mb-2"
        style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
      >
        {count}{suffix}
      </div>
      <div className="text-white font-semibold text-base mb-1 font-display">{label}</div>
      <div className="text-white/40 text-xs">{description}</div>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' }}
      aria-label="Statistiques RST"
    >
      {/* Red accent line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D62828]/60 to-transparent" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #D62828 1px, transparent 1px),
                            radial-gradient(circle at 80% 20%, #F59E0B 1px, transparent 1px)`,
          backgroundSize: '80px 80px, 120px 120px',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <StatCounter {...stat} inView={inView} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D62828]/60 to-transparent" />
    </section>
  );
}
