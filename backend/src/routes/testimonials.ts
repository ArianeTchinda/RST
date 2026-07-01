import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

const TESTIMONIALS_DATA = [
  {
    id: 1,
    nom: 'Jean-Pierre Mbarga',
    entreprise: 'Groupe Mbarga Industries',
    poste: 'Directeur Général',
    commentaire: 'RST a transformé notre approche de la sécurité. Leur équipe professionnelle a installé un système complet de détection incendie dans nos 3 usines en un temps record. Je recommande vivement leurs services.',
    note: 5,
    photo: null,
  },
  {
    id: 2,
    nom: 'Dr. Marie Fotso',
    entreprise: 'Clinique Sainte-Marie',
    poste: 'Directrice Médicale',
    commentaire: 'La qualité des installations RST est irréprochable. Ils ont su adapter leurs solutions aux contraintes d\'un établissement de santé avec un professionnalisme remarquable.',
    note: 5,
    photo: null,
  },
  {
    id: 3,
    nom: 'Paul Tchoupo',
    entreprise: 'Hôtel Prestige Palace',
    poste: 'Directeur Technique',
    commentaire: 'Grâce à RST, notre hôtel est désormais conforme à toutes les normes de sécurité incendie. La maintenance préventive qu\'ils assurent nous donne une totale tranquillité d\'esprit.',
    note: 5,
    photo: null,
  },
  {
    id: 4,
    nom: 'Aminatou Njoya',
    entreprise: 'Banque Centrale',
    poste: 'Responsable Sécurité',
    commentaire: 'Le système de contrôle d\'accès biométrique déployé par RST a considérablement renforcé notre sécurité. Une équipe réactive et des solutions de haute technologie.',
    note: 5,
    photo: null,
  },
];

router.get('/', async (req: Request, res: Response) => {
  try {
    const testimonials = await prisma.testimonial.findMany({ where: { actif: true }, orderBy: { createdAt: 'desc' } });
    if (testimonials.length === 0) return res.json(TESTIMONIALS_DATA);
    res.json(testimonials);
  } catch {
    res.json(TESTIMONIALS_DATA);
  }
});

export default router;
