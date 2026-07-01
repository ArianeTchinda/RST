import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Building2, ChevronRight, Eye } from 'lucide-react';
import PageHero from '../components/ui/PageHero';

const CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'securite-incendie', label: 'Incendie' },
  { id: 'videosurveillance', label: 'CCTV' },
  { id: 'controle-acces', label: 'Accès' },
  { id: 'electricite', label: 'Électricité' },
  { id: 'formation', label: 'Formation' },
];

const REALISATIONS = [
  { id: 1, titre: 'Système Incendie — Hôtel 5★', description: 'Déploiement complet : 12 étages, 240 détecteurs, centrale SSI, désenfumage. Conformité totale NF S 61-970.', categorie: 'securite-incendie', localisation: 'Yaoundé', client: 'Hôtel Hilton', annee: 2024, image: '/images/realisation-3.jpg' },
  { id: 2, titre: 'CCTV 120 caméras — Centre Commercial', description: 'Réseau IP 4K avec monitoring centralisé, analyse vidéo IA, stockage 30 jours. Couverture intérieure et parking.', categorie: 'videosurveillance', localisation: 'Yaoundé', client: 'Centre Commercial', annee: 2024, image: '/images/realisation-4.jpg' },
  { id: 3, titre: 'Biométrie Multi-sites — Banque Nationale', description: 'Contrôle d\'accès biométrique sur 8 agences : empreinte digitale + reconnaissance faciale. Gestion centralisée cloud.', categorie: 'controle-acces', localisation: 'Yaoundé', client: 'Institution bancaire', annee: 2024, image: '/images/controle-acces.png' },
  { id: 4, titre: 'FM-200 — Data Center', description: 'Extinction automatique gaz FM-200 pour salle serveurs 200m². Double détection, décharge en moins de 10 secondes.', categorie: 'securite-incendie', localisation: 'Douala', client: 'Infrastructure IT', annee: 2024, image: '/images/fm200-sprinkler.jpg' },
  { id: 5, titre: 'Installation Électrique — Usine', description: 'Tableau HTA/BT, distribution 400kVA, câblage réseau Cat6a, GTB. Mise en conformité complète.', categorie: 'electricite', localisation: 'Douala', client: 'Agro-industrie', annee: 2024, image: '/images/realisation-2.jpg' },
  { id: 6, titre: 'Formation 150 agents — Ministère', description: 'Sessions manipulation extincteurs, exercices d\'évacuation grandeur nature, formation EPI. Certification remise.', categorie: 'formation', localisation: 'Yaoundé', client: 'Ministère', annee: 2024, image: '/images/formation-securite-incendie.jpg' },
  { id: 7, titre: 'RIA & Extincteurs — CHU', description: 'Audit, remplacement de 180 extincteurs, installation de 24 RIA DN25. Maintenance annuelle contractualisée.', categorie: 'securite-incendie', localisation: 'Yaoundé', client: 'CHU Yaoundé', annee: 2023, image: '/images/realisation-1.jpg' },
  { id: 8, titre: 'Anti-intrusion — Résidence privée', description: 'Alarme périmétrique 32 zones, détection IR extérieure, sirènes, télésurveillance 24/7 avec levée de doute vidéo.', categorie: 'controle-acces', localisation: 'Yaoundé', client: 'Résidence privée', annee: 2023, image: '/images/anti-intrusion.jpg' },
];

export default function RealisationsPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? REALISATIONS : REALISATIONS.filter(r => r.categorie === filter);

  return (
    <>
      <PageHero
        eyebrow="Nos réalisations"
        title="Projets réalisés au"
        titleAccent="Cameroun"
        description="Découvrez une sélection de nos installations récentes dans les secteurs industriel, hôtelier, bancaire et institutionnel. Chaque projet reflète notre engagement qualité."
        image="/images/realisation-4.jpg"
        icon={Eye}
        breadcrumbs={[{ label: 'Réalisations', path: '/realisations' }]}
      />

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === c.id
                    ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg shadow-red-900/20'
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-red-200 hover:text-red-600'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map(item => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img src={item.image} alt={item.titre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">{item.annee}</div>
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-1.5 text-white/80 text-xs">
                        <MapPin className="w-3 h-3" /> {item.localisation}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-2">
                      <Building2 className="w-3 h-3" /> {item.client}
                    </div>
                    <h3 className="font-display font-bold text-slate-800 text-base mb-2 group-hover:text-red-600 transition-colors">{item.titre}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
