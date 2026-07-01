import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Flame, Droplets, Shield, Camera, KeyRound, AlertTriangle,
  Zap, Container, Cylinder, GraduationCap, ChevronRight, ArrowUpRight
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';

export const ALL_SERVICES = [
  {
    slug: 'securite-incendie',
    titre: 'Sécurité Incendie',
    description: 'Systèmes de détection, alarmes incendie, plans d\'évacuation et maintenance préventive pour une protection optimale de vos locaux.',
    longDesc: 'La sécurité incendie est au cœur de notre expertise depuis la création de RST. Nous concevons, installons et maintenons des systèmes complets de protection contre l\'incendie, adaptés aux spécificités de chaque bâtiment et activité.',
    prestations: ['Étude de risques et audit sécurité', 'Systèmes de détection automatique (SDI)', 'Centrales d\'alarme incendie', 'Plans d\'évacuation et signalétique', 'Désenfumage mécanique et naturel', 'Maintenance préventive et curative'],
    icone: Flame,
    image: '/images/fire-safety-equipments.jpg',
    color: '#CC1E1E',
    categorie: 'incendie',
  },
  {
    slug: 'extinction-automatique',
    titre: 'Extinction Automatique',
    description: 'Réseaux Sprinkler, gaz FM-200, suppression automatisée pour data centers, archives et locaux sensibles.',
    longDesc: 'Nos systèmes d\'extinction automatique protègent vos actifs critiques : salles serveurs, archives, laboratoires. Nous maîtrisons les technologies FM-200, Novec 1230 et les réseaux sprinkler traditionnels.',
    prestations: ['Sprinklers (type mouillé, sec, déluge)', 'Gaz FM-200 pour salles serveurs', 'Novec 1230 écologique', 'Mousse à haut foisonnement', 'Dimensionnement hydraulique', 'Tests et recettes périodiques'],
    icone: Droplets,
    image: '/images/fm200-sprinkler.jpg',
    color: '#2563EB',
    categorie: 'incendie',
  },
  {
    slug: 'extincteurs-ria',
    titre: 'Extincteurs & RIA',
    description: 'Fourniture, installation, vérification réglementaire et maintenance des extincteurs portables et RIA.',
    longDesc: 'Les extincteurs et Robinets d\'Incendie Armés (RIA) constituent la première ligne de défense contre le feu. RST assure leur fourniture, installation, vérification annuelle et recharge conformément aux normes en vigueur.',
    prestations: ['Extincteurs CO2, poudre, eau', 'Robinets d\'Incendie Armés (RIA)', 'Vérification annuelle réglementaire', 'Recharge et remise en service', 'Formation manipulation', 'Signalétique réglementaire'],
    icone: Shield,
    image: '/images/fire-extinguishers.jpg',
    color: '#CC1E1E',
    categorie: 'incendie',
  },
  {
    slug: 'videosurveillance',
    titre: 'Vidéosurveillance CCTV',
    description: 'Caméras IP 4K, surveillance intelligente avec IA, enregistrement cloud et monitoring à distance 24/7.',
    longDesc: 'Notre expertise en vidéosurveillance couvre la conception de réseaux CCTV performants, de la simple caméra IP à l\'architecture multi-sites avec analyse vidéo intelligente et stockage cloud sécurisé.',
    prestations: ['Caméras IP 4K intérieures/extérieures', 'Caméras PTZ motorisées', 'Enregistreurs NVR/DVR', 'Vidéo-analyse IA (détection intrusion)', 'Monitoring à distance 24/7', 'Stockage cloud sécurisé'],
    icone: Camera,
    image: '/images/videosurveillance.jpg',
    color: '#F59E0B',
    categorie: 'electronique',
  },
  {
    slug: 'controle-acces',
    titre: "Contrôle d'Accès",
    description: 'Badges RFID, biométrie, reconnaissance faciale et gestion centralisée des droits d\'accès.',
    longDesc: 'Sécurisez l\'accès à vos locaux avec des solutions de contrôle d\'accès modernes : lecteurs de badges, terminaux biométriques, reconnaissance faciale. RST vous accompagne dans la conception et l\'intégration de ces systèmes.',
    prestations: ['Lecteurs de badges RFID/NFC', 'Terminaux biométriques (empreinte, iris)', 'Reconnaissance faciale', 'Barrières et tourniquets', 'Logiciel de gestion centralisée', 'Interphonie vidéo IP'],
    icone: KeyRound,
    image: '/images/controle-acces.png',
    color: '#10B981',
    categorie: 'electronique',
  },
  {
    slug: 'anti-intrusion',
    titre: 'Systèmes Anti-intrusion',
    description: 'Alarmes périmètriques, détecteurs de mouvement infrarouge et protection intelligente des biens.',
    longDesc: 'Protégez vos locaux contre les intrusions avec nos systèmes d\'alarme et de détection périmétrique. Centrales d\'alarme connectées, détecteurs de mouvement, contacts d\'ouverture et sirènes.',
    prestations: ['Centrales d\'alarme filaires/radio', 'Détecteurs de mouvement PIR', 'Détecteurs d\'ouverture', 'Protection périmétrique extérieure', 'Sirènes intérieures/extérieures', 'Télésurveillance 24/7'],
    icone: AlertTriangle,
    image: '/images/anti-intrusion.jpg',
    color: '#8B5CF6',
    categorie: 'electronique',
  },
  {
    slug: 'electricite',
    titre: 'Électricité Industrielle',
    description: 'Installations courant fort (BT/HTA) et courant faible : câblage réseau, téléphonie, domotique.',
    longDesc: 'RST réalise vos installations électriques industrielles et tertiaires, du tableau de distribution au câblage informatique, en passant par la domotique et les systèmes de gestion technique du bâtiment.',
    prestations: ['Installations courant fort BT/HTA', 'Tableaux de distribution', 'Câblage réseau informatique', 'Fibre optique', 'Domotique et GTB', 'Mise aux normes électriques'],
    icone: Zap,
    image: '/images/home-security.jpg',
    color: '#1E5AA8',
    categorie: 'electricite',
  },
  {
    slug: 'cuves-industrielles',
    titre: 'Cuves Industrielles',
    description: 'Barémage et curage de cuves industrielles selon les normes techniques et réglementaires.',
    longDesc: 'Service spécialisé de barémage (étalonnage volumétrique) et curage de cuves industrielles pour les industries pétrolières, agroalimentaires et chimiques. Conformité totale aux normes en vigueur.',
    prestations: ['Barémage de cuves', 'Curage et nettoyage industriel', 'Inspection et contrôle', 'Certification volumétrique', 'Rapport technique détaillé', 'Intervention sur site'],
    icone: Container,
    image: '/images/realisation-1.jpg',
    color: '#64748B',
    categorie: 'industriel',
  },
  {
    slug: 'bouteilles-gaz',
    titre: 'Bouteilles de Gaz',
    description: 'Réépreuve, contrôle réglementaire et certification des bouteilles de gaz comprimé.',
    longDesc: 'RST assure la réépreuve hydraulique et le contrôle réglementaire des bouteilles de gaz comprimé (CO2, azote, etc.) conformément à la réglementation camerounaise et aux normes internationales.',
    prestations: ['Réépreuve hydraulique', 'Contrôle visuel et dimensionnel', 'Test de pression', 'Poinçonnage et marquage', 'Certificat de conformité', 'Recharge et reconditionnement'],
    icone: Cylinder,
    image: '/images/realisation-5.jpg',
    color: '#0EA5E9',
    categorie: 'industriel',
  },
];

export default function ServicesPage() {
  const categories = [
    { id: 'incendie', label: '🔥 Sécurité Incendie', desc: 'Détection, extinction et prévention' },
    { id: 'electronique', label: '📹 Sécurité Électronique', desc: 'Vidéosurveillance, accès et alarmes' },
    { id: 'electricite', label: '⚡ Électricité', desc: 'Courant fort, faible et domotique' },
    { id: 'industriel', label: '🏭 Services Industriels', desc: 'Cuves et bouteilles de gaz' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Des solutions complètes pour"
        titleAccent="chaque besoin de sécurité"
        description="RST maîtrise l'ensemble des technologies de sécurité incendie, de protection électronique et d'électricité industrielle. Du diagnostic initial à la maintenance long terme."
        image="/images/fire-safety-equipments.jpg"
        icon={Shield}
        breadcrumbs={[{ label: 'Services', path: '/services' }]}
        cta={{ label: 'Demander un devis', path: '/contact' }}
      />

      {categories.map(cat => (
        <section key={cat.id} className={`py-20 ${cat.id === 'electronique' || cat.id === 'industriel' ? 'bg-[#F8FAFC]' : 'bg-white'}`}>
          <div className="max-w-[1280px] mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-2xl font-display font-bold text-slate-800 mb-2">{cat.label}</h2>
              <p className="text-slate-500">{cat.desc}</p>
              <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-transparent rounded-full mt-3" />
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_SERVICES.filter(s => s.categorie === cat.id).map((service, i) => {
                const Icon = service.icone;
                return (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className="block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl hover:border-red-100 hover:-translate-y-1 transition-all group"
                    >
                      {/* Image */}
                      <div className="relative h-44 overflow-hidden">
                        <img src={service.image} alt={service.titre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${service.color}20`, border: `1px solid ${service.color}40` }}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-display font-bold text-slate-800 text-lg group-hover:text-red-600 transition-colors">{service.titre}</h3>
                          <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-red-500 group-hover:rotate-45 transition-all" />
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">{service.description}</p>
                        <div className="flex items-center gap-2 text-red-600 text-sm font-bold group-hover:gap-3 transition-all">
                          En savoir plus <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-[#0A0F1A]">
        <div className="max-w-[1280px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-black text-white mb-4">Besoin d'un service sur mesure ?</h2>
          <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
            Chaque projet est unique. Contactez-nous pour une étude personnalisée et un devis gratuit.
          </p>
          <Link to="/contact" className="btn-primary">
            Discuter de mon projet <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
