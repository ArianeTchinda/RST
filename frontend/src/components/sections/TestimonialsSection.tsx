'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    nom: 'Jean-Pierre Mbarga',
    entreprise: 'Groupe Mbarga Industries',
    poste: 'Directeur Général',
    commentaire:
      'RST a transformé notre approche de la sécurité. Leur équipe professionnelle a installé un système complet de détection incendie dans nos 3 usines en un temps record. Expertise et réactivité remarquables, je recommande vivement.',
    note: 5,
    initials: 'JM',
    color: '#D62828',
  },
  {
    id: 2,
    nom: 'Dr. Marie Fotso',
    entreprise: 'Clinique Sainte-Marie',
    poste: 'Directrice Médicale',
    commentaire:
      'La qualité des installations RST est irréprochable. Ils ont parfaitement su adapter leurs solutions aux contraintes spécifiques d\'un établissement de santé. Un partenaire de confiance pour la sécurité de nos patients.',
    note: 5,
    initials: 'MF',
    color: '#6366F1',
  },
  {
    id: 3,
    nom: 'Paul Tchoupo',
    entreprise: 'Prestige Palace Hôtel',
    poste: 'Directeur Technique',
    commentaire:
      'Grâce à RST, notre hôtel est désormais conforme à toutes les normes de sécurité incendie. La maintenance préventive qu\'ils assurent nous donne une totale tranquillité d\'esprit. Service 5 étoiles.',
    note: 5,
    initials: 'PT',
    color: '#F59E0B',
  },
  {
    id: 4,
    nom: 'Aminatou Njoya',
    entreprise: 'Banque Centrale',
    poste: 'Responsable Sécurité',
    commentaire:
      'Le système de contrôle d\'accès biométrique déployé par RST a considérablement renforcé notre sécurité. Une équipe très réactive et des solutions haute technologie parfaitement intégrées à notre infrastructure.',
    note: 5,
    initials: 'AN',
    color: '#10B981',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section
      ref={ref}
      id="temoignages"
      className="py-28 bg-white relative overflow-hidden"
      aria-label="Témoignages clients"
    >
      {/* Decorative large quote */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 text-[20rem] font-serif text-[#D62828]/3 pointer-events-none select-none leading-none">
        &ldquo;
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="section-tag mx-auto">
            <Star className="w-3.5 h-3.5 fill-current" />
            Témoignages clients
          </span>
          <h2 className="section-title mb-4">
            Ce que disent{' '}
            <span className="text-gradient-red">nos clients</span>
          </h2>
        </motion.div>

        {/* Main testimonial carousel */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="testimonial-card"
            >
              {/* Quote icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${t.color}15` }}
              >
                <Quote className="w-6 h-6" style={{ color: t.color }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.note }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="text-[#334155] text-lg leading-relaxed mb-8 font-medium">
                &ldquo;{t.commentaire}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-display font-bold flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display font-bold text-[#0F172A]">{t.nom}</div>
                    <div className="text-[#64748B] text-sm">{t.poste}</div>
                    <div className="text-[#D62828] text-xs font-semibold">{t.entreprise}</div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    className="w-10 h-10 rounded-xl border-2 border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:border-[#D62828] hover:text-[#D62828] hover:bg-[#D62828]/5 transition-all"
                    aria-label="Précédent"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={next}
                    className="w-10 h-10 rounded-xl border-2 border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:border-[#D62828] hover:text-[#D62828] hover:bg-[#D62828]/5 transition-all"
                    aria-label="Suivant"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 h-2 bg-[#D62828]' : 'w-2 h-2 bg-[#E2E8F0]'
                }`}
                aria-label={`Témoignage ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mini cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              onClick={() => setCurrent(i)}
              className={`p-4 rounded-xl text-left transition-all border-2 ${
                current === i
                  ? 'border-[#D62828] bg-[#D62828]/5'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#D62828]/30'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mb-2"
                style={{ background: t.color }}
              >
                {t.initials}
              </div>
              <div className="font-semibold text-[#0F172A] text-sm leading-tight">{t.nom}</div>
              <div className="text-[#64748B] text-xs">{t.entreprise}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
