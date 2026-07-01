'use client';
import { useRef } from 'react';

import { motion, useInView } from 'framer-motion';
import { Clock, Users, GraduationCap, ChevronRight, Play } from 'lucide-react';

const FORMATIONS = [
  {
    titre: 'Formation Sécurité Incendie',
    description: 'Théorie et pratique : réglementation, comportements d\'urgence, classification des feux.',
    duree: '1 à 2 jours',
    participants: 'Tous niveaux',
    image: '/images/formation-securite-incendie.jpg',
    color: '#D62828',
  },
  {
    titre: 'Manipulation des Extincteurs',
    description: 'Entraînement pratique sur feux réels dans un environnement sécurisé et contrôlé.',
    duree: 'Demi-journée',
    participants: 'Jusqu\'à 30 pers.',
    image: '/images/manipulation-extincteur.jpg',
    color: '#F59E0B',
  },
  {
    titre: 'Exercices d\'Évacuation',
    description: 'Simulation d\'évacuation conforme aux exigences réglementaires du CCDST.',
    duree: '1 journée',
    participants: 'Responsables sécurité',
    image: '/images/formation-1.jpg',
    color: '#10B981',
  },
  {
    titre: 'Gestion des Urgences',
    description: 'Formation des EPI et ESI : premiers secours, coordination de crise, communication.',
    duree: '2 jours',
    participants: 'Équipes sécurité',
    image: '/images/formation-2.jpg',
    color: '#6366F1',
  },
];

const GALLERY_IMAGES = [
  '/images/formation-securite-incendie.jpg',
  '/images/manipulation-extincteur.jpg',
  '/images/formation-1.jpg',
  '/images/formation-2.jpg',
  '/images/realisation-3.jpg',
  '/images/realisation-4.jpg',
];

export default function FormationsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="formations"
      className="py-28 bg-[#F8FAFC] relative overflow-hidden"
      aria-label="Nos formations"
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="section-tag mx-auto">
            <GraduationCap className="w-3.5 h-3.5" />
            Formations certifiées
          </span>
          <h2 className="section-title mb-4">
            Formez vos équipes aux{' '}
            <span className="text-gradient-red">bonnes pratiques</span>
          </h2>
          <p className="section-subtitle mx-auto">
            RST propose des formations pratiques et certifiées pour renforcer la culture
            sécurité de vos collaborateurs et réduire les risques.
          </p>
        </motion.div>

        {/* Formations grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {FORMATIONS.map((f, i) => (
            <motion.article
              key={f.titre}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md border border-[#E2E8F0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.titre} className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 192px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/40 to-transparent" />
                  {/* Play icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1">
                  <div
                    className="w-8 h-1 rounded-full mb-3"
                    style={{ background: f.color }}
                  />
                  <h3 className="font-display font-bold text-[#0F172A] text-lg mb-2 group-hover:text-[#D62828] transition-colors">
                    {f.titre}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-4">{f.description}</p>

                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Clock className="w-3.5 h-3.5" style={{ color: f.color }} />
                      {f.duree}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Users className="w-3.5 h-3.5" style={{ color: f.color }} />
                      {f.participants}
                    </span>
                  </div>

                  <button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5"
                    style={{ color: f.color }}
                  >
                    Demander un programme
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Photo gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <h3 className="font-display font-bold text-[#0F172A] text-xl mb-6 text-center">
            Galerie des formations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={img}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.07 }}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Formation RST ${i + 1}`} className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 bg-[#D62828]/0 group-hover:bg-[#D62828]/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
