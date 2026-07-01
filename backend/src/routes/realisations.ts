import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

const REALISATIONS_DATA = [
  {
    id: 1,
    titre: 'Installation Système Incendie - Hôtel 5 étoiles',
    description: 'Déploiement complet d\'un système de détection incendie et sprinklers sur 12 étages.',
    categorie: 'securite-incendie',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/Imges RST/IMG_20241116_095329.jpg',
    annee: 2024,
    client: 'Hôtel Hilton Yaoundé',
  },
  {
    id: 2,
    titre: 'Vidéosurveillance - Centre Commercial',
    description: 'Réseau CCTV de 120 caméras IP avec surveillance centralisée et enregistrement 30 jours.',
    categorie: 'videosurveillance',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/Imges RST/IMG_20241116_105824.jpg',
    annee: 2024,
    client: 'Centre Commercial',
  },
  {
    id: 3,
    titre: 'Contrôle d\'Accès - Banque Nationale',
    description: 'Système biométrique multi-sites avec gestion centralisée des habilitations.',
    categorie: 'controle-acces',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/Imges RST/IMG_20241116_125301.jpg',
    annee: 2024,
    client: 'Institution Bancaire',
  },
  {
    id: 4,
    titre: 'Extinction FM-200 - Data Center',
    description: 'Système d\'extinction automatique par gaz FM-200 pour salle serveurs critique.',
    categorie: 'securite-incendie',
    localisation: 'Douala, Cameroun',
    image: '/images/Imges RST/IMG_20241116_105835.jpg',
    annee: 2024,
    client: 'Infrastructure IT',
  },
  {
    id: 5,
    titre: 'Électricité Courant Fort - Usine',
    description: 'Installation électrique complète pour unité industrielle de production.',
    categorie: 'electricite',
    localisation: 'Douala, Cameroun',
    image: '/images/Imges RST/IMG_20240701_094746.jpg',
    annee: 2024,
    client: 'Industrie Agro-alimentaire',
  },
  {
    id: 6,
    titre: 'Formation Sécurité - Administration',
    description: 'Session de formation incendie et exercices d\'évacuation pour 150 agents.',
    categorie: 'formation',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/formation-securite-incendie.jpg',
    annee: 2024,
    client: 'Ministère',
  },
  {
    id: 7,
    titre: 'RIA & Extincteurs - Hôpital',
    description: 'Audit, remplacement et maintenance du parc extincteurs sur 3 sites hospitaliers.',
    categorie: 'securite-incendie',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/Imges RST/IMG_20240701_103529.jpg',
    annee: 2023,
    client: 'CHU Yaoundé',
  },
  {
    id: 8,
    titre: 'Système Anti-intrusion - Résidence',
    description: 'Protection périmétrique avec détecteurs infrarouge et sirènes d\'alarme.',
    categorie: 'anti-intrusion',
    localisation: 'Yaoundé, Cameroun',
    image: '/images/Imges RST/Home-Security-Systems.jpeg',
    annee: 2023,
    client: 'Résidence privée',
  },
];

router.get('/', async (req: Request, res: Response) => {
  try {
    const { categorie, page = '1', limit = '12' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const realisations = await prisma.realisation.findMany({
      where: {
        actif: true,
        ...(categorie && categorie !== 'all' ? { categorie: categorie as string } : {}),
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: parseInt(limit as string),
    });

    if (realisations.length === 0) {
      const filtered = categorie && categorie !== 'all'
        ? REALISATIONS_DATA.filter(r => r.categorie === categorie)
        : REALISATIONS_DATA;
      return res.json({ data: filtered, total: filtered.length });
    }
    res.json({ data: realisations, total: realisations.length });
  } catch {
    res.json({ data: REALISATIONS_DATA, total: REALISATIONS_DATA.length });
  }
});

export default router;
