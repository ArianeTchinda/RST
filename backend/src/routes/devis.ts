import { Router, Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../lib/prisma';

const router = Router();

const devisSchema = z.object({
  nom: z.string().min(2),
  entreprise: z.string().optional(),
  telephone: z.string().min(8),
  email: z.string().email(),
  service: z.string().min(2, 'Veuillez préciser le service souhaité'),
  details: z.string().optional(),
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const data = devisSchema.parse(req.body);
    const devis = await prisma.devis.create({ data });

    console.log('📋 Nouvelle demande de devis:');
    console.log(`   Client: ${data.nom} (${data.entreprise || 'Particulier'})`);
    console.log(`   Service: ${data.service}`);
    console.log(`   Contact: ${data.email} | ${data.telephone}`);

    res.status(201).json({
      success: true,
      message: 'Demande de devis reçue. Nous vous enverrons un devis détaillé sous 48h.',
      id: devis.id,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Données invalides', details: (error as any).errors });
    }
    res.status(500).json({ error: 'Impossible d\'enregistrer la demande' });
  }
});

router.get('/', async (req: Request, res: Response) => {
  const devis = await prisma.devis.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(devis);
});

export default router;
