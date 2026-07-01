import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

// Données statiques initiales (seed)
const SERVICES_DATA = [
  {
    slug: 'securite-incendie',
    titre: 'Sécurité Incendie',
    description: 'Systèmes de détection incendie, alarmes, Plans de sécurité et maintenance préventive pour une protection optimale.',
    icone: 'Flame',
    image: '/images/extincteurs/fire-safety-equipments.jpg',
    ordre: 1,
  },
  {
    slug: 'extinction-automatique',
    titre: 'Extinction Automatique',
    description: 'Réseaux Sprinkler, systèmes FM-200, suppression de feu automatisée pour data centers et locaux sensibles.',
    icone: 'Droplets',
    image: '/images/extincteurs/Which-Fire-Protection-System-is-Best-for-Server-Rooms-and-Data-Centers.jpg',
    ordre: 2,
  },
  {
    slug: 'extincteurs-ria',
    titre: 'Extincteurs & RIA',
    description: 'Fourniture, installation, vérification réglementaire et maintenance des extincteurs et Robinets d\'Incendie Armés.',
    icone: 'Shield',
    image: '/images/extincteurs/fire-extinguishers.jpg',
    ordre: 3,
  },
  {
    slug: 'videosurveillance',
    titre: 'Vidéosurveillance CCTV',
    description: 'Caméras IP haute résolution, surveillance intelligente, enregistrement cloud et monitoring à distance 24/7.',
    icone: 'Camera',
    image: '/images/controleAcces/VIDEOSURVEILLANCE-3.jpg',
    ordre: 4,
  },
  {
    slug: 'controle-acces',
    titre: 'Contrôle d\'Accès',
    description: 'Badges RFID, biométrie, reconnaissance faciale et gestion centralisée des accès pour vos infrastructures.',
    icone: 'KeyRound',
    image: '/images/Imges RST/controle-acces-biometrique.png',
    ordre: 5,
  },
  {
    slug: 'anti-intrusion',
    titre: 'Systèmes Anti-intrusion',
    description: 'Alarmes périmètriques, détecteurs de mouvement, protection des biens et alertes en temps réel.',
    icone: 'AlertTriangle',
    image: '/images/Imges RST/choisir-systeme-anti-intrusion.jpeg',
    ordre: 6,
  },
  {
    slug: 'electricite',
    titre: 'Électricité',
    description: 'Installations courant fort (BT/HT) et courant faible (câblage réseau, téléphonie, domotique).',
    icone: 'Zap',
    image: '/images/Imges RST/Home-Security-Systems.jpeg',
    ordre: 7,
  },
  {
    slug: 'cuves-industrielles',
    titre: 'Cuves Industrielles',
    description: 'Barémage, curage et nettoyage de cuves industrielles selon les normes en vigueur.',
    icone: 'Container',
    image: '/images/Imges RST/IMG_20240701_091912.jpg',
    ordre: 8,
  },
  {
    slug: 'bouteilles-gaz',
    titre: 'Bouteilles de Gaz',
    description: 'Réépreuve, contrôle réglementaire et certification des bouteilles de gaz selon les normes camerounaises.',
    icone: 'Cylinder',
    image: '/images/Imges RST/IMG_20241116_125301.jpg',
    ordre: 9,
  },
  {
    slug: 'formation',
    titre: 'Formation & Prévention',
    description: 'Formation sécurité incendie, manipulation extincteurs, exercices d\'évacuation et gestion des urgences.',
    icone: 'GraduationCap',
    image: '/images/formation-securite-incendie.jpg',
    ordre: 10,
  },
];

router.get('/', async (req: Request, res: Response) => {
  try {
    const services = await prisma.service.findMany({
      where: { actif: true },
      orderBy: { ordre: 'asc' },
    });

    if (services.length === 0) {
      return res.json(SERVICES_DATA);
    }
    res.json(services);
  } catch (error) {
    res.json(SERVICES_DATA);
  }
});

router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const service = await prisma.service.findUnique({
      where: { slug: req.params.slug as string },
    });
    if (!service) {
      const found = SERVICES_DATA.find(s => s.slug === req.params.slug);
      if (!found) return res.status(404).json({ error: 'Service non trouvé' });
      return res.json(found);
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;
