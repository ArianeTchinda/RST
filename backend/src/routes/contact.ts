import { Router, Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../lib/prisma';

const router = Router();

const contactSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  entreprise: z.string().optional(),
  telephone: z.string().min(8, 'Numéro de téléphone invalide'),
  email: z.string().email('Email invalide'),
  service: z.string().optional(),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const data = contactSchema.parse(req.body);

    const contact = await prisma.contact.create({ data });

    // Log en console (remplacer par SMTP quand configuré)
    console.log('📩 Nouveau message de contact:');
    console.log(`   Nom: ${data.nom}`);
    console.log(`   Email: ${data.email}`);
    console.log(`   Tél: ${data.telephone}`);
    console.log(`   Service: ${data.service || 'Non précisé'}`);
    console.log(`   Message: ${data.message}`);

    res.status(201).json({
      success: true,
      message: 'Votre message a bien été envoyé. Notre équipe vous contactera sous 24h.',
      id: contact.id,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Données invalides', details: (error as any).errors });
    }
    console.error('Erreur contact:', error);
    res.status(500).json({ error: 'Impossible d\'envoyer votre message' });
  }
});

router.get('/', async (req: Request, res: Response) => {
  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
  res.json(contacts);
});

export default router;
