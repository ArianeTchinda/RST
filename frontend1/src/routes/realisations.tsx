import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Building2, Eye } from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [{ title: "Nos Réalisations | REA Système Technology" }],
  }),
  component: RealisationsPage,
});

const CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'securite-incendie', label: 'Incendie' },
  { id: 'videosurveillance', label: 'CCTV' },
  { id: 'controle-acces', label: 'Accès' },
  { id: 'electricite', label: 'Électricité' },
  { id: 'industriel', label: 'Cuves & Gaz' },
  { id: 'formation', label: 'Formation' },
];

const REALISATIONS = [
  { id: 1, titre: 'Système Incendie — Hôtel 5★', description: 'Déploiement complet : 12 étages, 240 détecteurs, centrale SSI, désenfumage. Conformité totale NF S 61-970.', categorie: 'securite-incendie', localisation: 'Yaoundé', client: 'Hôtel Hilton', annee: 2024, image: RST_MEDIA.serviceDetection, pos: 'object-center' },
  { id: 2, titre: 'CCTV 120 caméras — Centre Commercial', description: 'Réseau IP 4K avec monitoring centralisé, analyse vidéo IA, stockage 30 jours. Couverture intérieure et parking.', categorie: 'videosurveillance', localisation: 'Yaoundé', client: 'Centre Commercial', annee: 2024, image: RST_MEDIA.cctvInstall, pos: 'object-top' },
  { id: 3, titre: 'Biométrie Multi-sites — Banque Nationale', description: "Contrôle d'accès biométrique sur 8 agences : empreinte digitale + reconnaissance faciale. Gestion centralisée cloud.", categorie: 'controle-acces', localisation: 'Yaoundé', client: 'Institution bancaire', annee: 2024, image: RST_MEDIA.accessBiometric, pos: 'object-center' },
  { id: 4, titre: 'FM-200 — Data Center', description: 'Extinction automatique gaz FM-200 pour salle serveurs 200m². Double détection, décharge en moins de 10 secondes.', categorie: 'securite-incendie', localisation: 'Douala', client: 'Infrastructure IT', annee: 2024, image: RST_MEDIA.fm200Room, pos: 'object-center' },
  { id: 5, titre: 'Installation Électrique — Usine', description: 'Tableau HTA/BT, armoire de commande, distribution 400kVA, câblage réseau Cat6a. Mise en conformité complète.', categorie: 'electricite', localisation: 'Douala', client: 'Agro-industrie', annee: 2024, image: RST_MEDIA.hydrauliqueElectricalBox, pos: 'object-top' },
  { id: 6, titre: 'Formation 150 agents — Ministère', description: "Sessions manipulation extincteurs, exercices d'évacuation grandeur nature, formation EPI. Certification remise.", categorie: 'formation', localisation: 'Yaoundé', client: 'Ministère', annee: 2024, image: RST_MEDIA.formationBoardroom, pos: 'object-center' },
  { id: 7, titre: 'RIA & Extincteurs — CHU', description: 'Audit, remplacement de 180 extincteurs, installation de 24 RIA DN25. Maintenance annuelle contractualisée.', categorie: 'securite-incendie', localisation: 'Yaoundé', client: 'CHU Yaoundé', annee: 2023, image: RST_MEDIA.extinguishersShowroom, pos: 'object-center' },
  { id: 8, titre: 'Anti-intrusion — Résidence privée', description: 'Alarme périmétrique 32 zones, détection IR extérieure, sirènes, télésurveillance 24/7 avec levée de doute vidéo.', categorie: 'controle-acces', localisation: 'Yaoundé', client: 'Résidence privée', annee: 2023, image: RST_MEDIA.serviceIntrusion, pos: 'object-center' },
  { id: 9, titre: 'Réseau Hydraulique & Station de Pompage', description: 'Pose de canalisation incendie enterrée, station de pompage et installation de poteau d\'incendie conforme.', categorie: 'securite-incendie', localisation: 'Yaoundé', client: 'Site industriel', annee: 2024, image: RST_MEDIA.hydrauliquePumpStation, pos: 'object-top' },
  { id: 10, titre: 'Contrôle d\'accès — JICA', description: 'Installation d\'un système de contrôle d\'accès sécurisé avec gâche électromagnétique et ferme-porte.', categorie: 'controle-acces', localisation: 'Yaoundé', client: 'JICA', annee: 2024, image: RST_MEDIA.accessInstall, pos: 'object-top' },
  { id: 11, titre: 'Barémage & Curage de Cuves', description: 'Nettoyage complet, curage industriel, contrôle d\'étanchéité et certification volumétrique de cuve de stockage.', categorie: 'industriel', localisation: 'Douala', client: 'Dépôt industriel', annee: 2024, image: RST_MEDIA.cuvesTeam, pos: 'object-top' },
];

function RealisationsPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? REALISATIONS : REALISATIONS.filter(r => r.categorie === filter);
  useReveal([filter]);

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="Nos réalisations"
        title="Projets réalisés au"
        titleAccent="Cameroun"
        description="Découvrez une sélection de nos installations récentes dans les secteurs industriel, hôtelier, bancaire et institutionnel. Chaque projet reflète notre engagement qualité."
        image={RST_MEDIA.firePumpRoom}
        icon={Eye}
        breadcrumbs={[{ label: 'Réalisations', path: '/realisations' }]}
      />

      <section className="py-24 sm:py-32 bg-muted">
        <div className="container-wide">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-14 animate-fade-up">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  filter === c.id
                    ? 'bg-brand-navy text-white border-brand-navy shadow-card'
                    : 'bg-white text-muted-foreground border-border hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <article
                key={item.id}
                className="reveal card-hover-glow bg-white rounded-2xl border border-border shadow-card overflow-hidden hover:shadow-elevated hover:border-brand-red/30 hover:-translate-y-1.5 transition-all duration-500 group"
                style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img src={item.image} alt={item.titre} className={`w-full h-full object-cover ${item.pos} group-hover:scale-105 transition-transform duration-700`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-brand-red text-white text-xs font-bold px-2.5 py-1 rounded-lg">{item.annee}</div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange" /> {item.localisation}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-wider mb-2">
                    <Building2 className="w-3.5 h-3.5 text-brand-red" /> {item.client}
                  </div>
                  <h3 className="font-display font-bold text-brand-navy text-lg mb-2 group-hover:text-brand-red transition-colors">{item.titre}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
