import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

const FORMATIONS_DATA = [
  {
    id: 1,
    titre: 'Formation Sécurité Incendie',
    description: 'Formation théorique et pratique sur la prévention incendie, la réglementation et les comportements en cas d\'urgence.',
    duree: '1 à 2 jours',
    niveau: 'Tous niveaux',
    image: '/images/formation-securite-incendie.jpg',
  },
  {
    id: 2,
    titre: 'Manipulation des Extincteurs',
    description: 'Entraînement pratique à l\'utilisation des extincteurs portables sur feux réels dans un environnement sécurisé.',
    duree: 'Demi-journée',
    niveau: 'Tous niveaux',
    image: '/images/manipulation-extincteur-tamariss-formation-yvelines.jpg',
  },
  {
    id: 3,
    titre: 'Exercices d\'Évacuation',
    description: 'Simulation et organisation d\'exercices d\'évacuation conformes aux exigences réglementaires du CCDST.',
    duree: '1 journée',
    niveau: 'Responsables sécurité',
    image: '/images/Imges RST/IMG_20241116_115658.jpg',
  },
  {
    id: 4,
    titre: 'Gestion des Urgences',
    description: 'Formation des équipes de première intervention (EPI) et des équipes de seconde intervention (ESI).',
    duree: '2 jours',
    niveau: 'Équipes de sécurité',
    image: '/images/Imges RST/IMG_20241117_103616.jpg',
  },
];

router.get('/', async (req: Request, res: Response) => {
  try {
    const formations = await prisma.formation.findMany({ where: { actif: true } });
    if (formations.length === 0) return res.json(FORMATIONS_DATA);
    res.json(formations);
  } catch {
    res.json(FORMATIONS_DATA);
  }
});

export default router;
