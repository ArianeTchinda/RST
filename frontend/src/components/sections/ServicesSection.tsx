'use client';
import { useRef, useState } from 'react';

import { motion, useInView } from 'framer-motion';
import {
  Flame, Droplets, Shield, Camera, KeyRound, AlertTriangle,
  Zap, Container, Cylinder, GraduationCap, ChevronRight, ArrowUpRight
} from 'lucide-react';

const SERVICES = [
  {
    slug: 'securite-incendie',
    titre: 'Sécurité Incendie',
    description: 'Systèmes de détection, alarmes incendie, plans d\'évacuation et maintenance préventive pour une protection optimale.',
    icone: Flame,
    image: '/images/fire-safety-equipments.jpg',
    color: '#D62828',
  },
  {
    slug: 'extinction-automatique',
    titre: 'Extinction Automatique',
    description: 'Réseaux Sprinkler, gaz FM-200, suppression automatisée pour data centers, archives et locaux sensibles.',
    icone: Droplets,
    image: '/images/fm200-sprinkler.jpg',
    color: '#2563EB',
  },
  {
    slug: 'extincteurs-ria',
    titre: 'Extincteurs & RIA',
    description: 'Fourniture, installation, vérification réglementaire et maintenance des extincteurs portables et RIA.',
    icone: Shield,
    image: '/images/fire-extinguishers.jpg',
    color: '#D62828',
  },
  {
    slug: 'videosurveillance',
    titre: 'Vidéosurveillance CCTV',
    description: 'Caméras IP 4K, surveillance intelligente avec IA, enregistrement cloud et monitoring à distance 24/7.',
    icone: Camera,
    image: '/images/videosurveillance.jpg',
    color: '#F59E0B',
  },
  {
    slug: 'controle-acces',
    titre: "Contrôle d'Accès",
    description: 'Badges RFID, biométrie, reconnaissance faciale et gestion centralisée des droits d\'accès.',
    icone: KeyRound,
    image: '/images/controle-acces.png',
    color: '#10B981',
  },
  {
    slug: 'anti-intrusion',
    titre: 'Systèmes Anti-intrusion',
    description: 'Alarmes périmètriques, détecteurs de mouvement infrarouge et protection intelligente des biens.',
    icone: AlertTriangle,
    image: '/images/anti-intrusion.jpg',
    color: '#8B5CF6',
  },
  {
    slug: 'electricite',
    titre: 'Électricité',
    description: 'Installations courant fort (BT/HTA) et courant faible : câblage réseau, téléphonie, domotique.',
    icone: Zap,
    image: '/images/home-security.jpg',
    color: '#F59E0B',
  },
  {
    slug: 'cuves-industrielles',
    titre: 'Cuves Industrielles',
    description: 'Barémage et curage de cuves industrielles selon les normes techniques et réglementaires.',
    icone: Container,
    image: '/images/realisation-1.jpg',
    color: '#64748B',
  },
  {
    slug: 'bouteilles-gaz',
    titre: 'Bouteilles de Gaz',
    description: 'Réépreuve, contrôle réglementaire et certification des bouteilles de gaz comprimé.',
    icone: Cylinder,
    image: '/images/realisation-5.jpg',
    color: '#0EA5E9',
  },
  {
    slug: 'formation',
    titre: 'Formation & Prévention',
    description: 'Formations certifiées : manipulation extincteurs, exercices d\'évacuation, gestion des urgences.',
    icone: GraduationCap,
    image: '/images/formation-securite-incendie.jpg',
    color: '#D62828',
  },
];

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icone;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="service-card group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.titre}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${hovered ? 'opacity-60' : 'opacity-40'}`}
          style={{ background: `linear-gradient(135deg, ${service.color}80, #0F172A90)` }}
        />
        {/* Icon overlay */}
        <div className="absolute top-4 right-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-sm"
            style={{ background: `${service.color}25`, border: `1px solid ${service.color}40` }}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>
        {/* Category badge */}
        <div className="absolute bottom-4 left-4">
          <span className="text-white text-xs font-bold tracking-wider uppercase px-2 py-1 rounded-md"
            style={{ background: `${service.color}` }}
          >
            RST
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-display font-bold text-[#0F172A] text-lg leading-tight group-hover:text-[#D62828] transition-colors">
            {service.titre}
          </h3>
          <motion.div
            animate={{ rotate: hovered ? 45 : 0, scale: hovered ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <ArrowUpRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#D62828] transition-colors" />
          </motion.div>
        </div>

        <p className="text-[#64748B] text-sm leading-relaxed mb-5 line-clamp-3">
          {service.description}
        </p>

        {/* Divider */}
        <div className="h-px bg-[#E2E8F0] mb-4" />

        {/* Bottom bar */}
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-1.5"
            style={{ color: service.color }}
          >
            <Icon className="w-4 h-4" />
            <span className="text-xs font-semibold">Expert RST</span>
          </div>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#D62828] hover:gap-2.5 transition-all"
          >
            En savoir plus
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom accent bar */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
        style={{ background: service.color }}
      />
    </motion.article>
  );
}

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="services"
      className="py-28 bg-white relative overflow-hidden"
      aria-label="Nos services"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D62828 0, #D62828 1px, transparent 0, transparent 50%)`,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="section-tag mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D62828]" />
            Nos expertises
          </span>
          <h2 className="section-title mb-4">
            Des solutions complètes pour{' '}
            <span className="text-gradient-red">chaque besoin</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            RST maîtrise l&apos;ensemble des technologies de sécurité incendie et de protection
            électronique, du diagnostic initial à la maintenance long terme.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-[#64748B] mb-4 text-sm">
            Vous ne trouvez pas votre besoin ? Contactez-nous pour une solution personnalisée.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Discuter de mon projet
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
