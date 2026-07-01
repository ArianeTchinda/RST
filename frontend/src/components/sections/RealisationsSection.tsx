'use client';
import { useRef, useState } from 'react';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, Building2, ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'securite-incendie', label: 'Sécurité Incendie' },
  { id: 'videosurveillance', label: 'Vidéosurveillance' },
  { id: 'controle-acces', label: 'Contrôle d\'Accès' },
  { id: 'electricite', label: 'Électricité' },
  { id: 'formation', label: 'Formation' },
];

const REALISATIONS = [
  {
    id: 1,
    titre: 'Système Incendie — Hôtel 5★',
    description: 'Déploiement complet système de détection et sprinklers sur 12 étages, conformité totale.',
    categorie: 'securite-incendie',
    localisation: 'Yaoundé, Cameroun',
    client: 'Hôtel Hilton',
    annee: 2024,
    image: '/images/realisation-3.jpg',
  },
  {
    id: 2,
    titre: 'CCTV 120 caméras — Centre Commercial',
    description: 'Réseau de surveillance IP avec monitoring centralisé et stockage 30 jours.',
    categorie: 'videosurveillance',
    localisation: 'Yaoundé, Cameroun',
    client: 'Centre Commercial',
    annee: 2024,
    image: '/images/realisation-4.jpg',
  },
  {
    id: 3,
    titre: 'Biométrie — Banque Nationale',
    description: 'Contrôle d\'accès biométrique multi-sites, gestion centralisée des habilitations.',
    categorie: 'controle-acces',
    localisation: 'Yaoundé, Cameroun',
    client: 'Institution bancaire',
    annee: 2024,
    image: '/images/controle-acces.png',
  },
  {
    id: 4,
    titre: 'FM-200 — Data Center',
    description: 'Extinction automatique gaz FM-200 pour salle serveurs critique, protection totale.',
    categorie: 'securite-incendie',
    localisation: 'Douala, Cameroun',
    client: 'Infrastructure IT',
    annee: 2024,
    image: '/images/fm200-sprinkler.jpg',
  },
  {
    id: 5,
    titre: 'Électricité — Usine Industrielle',
    description: 'Installation électrique complète (BT/HTA) pour unité industrielle de production.',
    categorie: 'electricite',
    localisation: 'Douala, Cameroun',
    client: 'Agro-industrie',
    annee: 2024,
    image: '/images/realisation-2.jpg',
  },
  {
    id: 6,
    titre: 'Formation — 150 agents',
    description: 'Sessions de formation sécurité incendie avec exercices d\'évacuation et certifications.',
    categorie: 'formation',
    localisation: 'Yaoundé, Cameroun',
    client: 'Ministère',
    annee: 2024,
    image: '/images/formation-securite-incendie.jpg',
  },
  {
    id: 7,
    titre: 'RIA & Extincteurs — CHU',
    description: 'Audit, remplacement et maintenance du parc extincteurs sur 3 sites hospitaliers.',
    categorie: 'securite-incendie',
    localisation: 'Yaoundé, Cameroun',
    client: 'CHU Yaoundé',
    annee: 2023,
    image: '/images/realisation-1.jpg',
  },
  {
    id: 8,
    titre: 'Anti-intrusion — Résidence',
    description: 'Protection périmétrique avec détecteurs infrarouge et télécommandes d\'alarme.',
    categorie: 'controle-acces',
    localisation: 'Yaoundé, Cameroun',
    client: 'Résidence privée',
    annee: 2023,
    image: '/images/anti-intrusion.jpg',
  },
];

function RealisationCard({ item }: { item: typeof REALISATIONS[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl bg-[#0F172A] cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.titre}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className={`absolute inset-0 transition-all duration-500 ${
          hovered
            ? 'bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/60 to-[#D62828]/20'
            : 'bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent'
        }`} />

        {/* Year badge */}
        <div className="absolute top-4 right-4 bg-[#D62828] text-white text-xs font-bold px-2 py-1 rounded-lg">
          {item.annee}
        </div>

        {/* Content revealed on hover */}
        <motion.div
          animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
          className="absolute bottom-0 left-0 right-0 p-5"
        >
          <div className="flex items-start gap-2 mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#D62828] mt-0.5 flex-shrink-0" />
            <span className="text-white/70 text-xs">{item.localisation}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
            <span className="text-white/70 text-xs">{item.client}</span>
          </div>
          <p className="text-white/80 text-xs mt-2 leading-relaxed">{item.description}</p>
        </motion.div>
      </div>

      {/* Bottom info bar */}
      <div className="p-4 border-t border-white/5">
        <h3 className="font-display font-bold text-white text-sm leading-tight mb-1 group-hover:text-[#D62828] transition-colors">
          {item.titre}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-white/40 text-xs">{item.localisation}</span>
          <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-[#D62828] group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.article>
  );
}

export default function RealisationsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const filtered = activeFilter === 'all'
    ? REALISATIONS
    : REALISATIONS.filter(r => r.categorie === activeFilter);

  return (
    <section
      ref={ref}
      id="realisations"
      className="py-28 bg-[#0A0F1E] relative overflow-hidden"
      aria-label="Nos réalisations"
    >
      {/* Red top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#CC1E1E] to-transparent opacity-50" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10 max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D62828]/30 bg-[#D62828]/10 text-[#F59E0B] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D62828] animate-pulse" />
            Nos réalisations
          </span>
          <h2 className="section-title light mb-4">
            Projets réalisés au{' '}
            <span className="text-gradient-red">Cameroun</span>
          </h2>
          <p className="section-subtitle light mx-auto">
            Découvrez une sélection de nos installations récentes dans les secteurs
            industriel, hôtelier, bancaire et institutionnel.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold font-display transition-all duration-200 ${
                activeFilter === cat.id
                  ? 'bg-[#D62828] text-white shadow-lg shadow-[#D62828]/30'
                  : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((item) => (
              <RealisationCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
