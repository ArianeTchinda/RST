import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const [contacts, devis] = await Promise.all([
      prisma.contact.count(),
      prisma.devis.count(),
    ]);
    res.json({
      equipementsInstalles: 500,
      clientsAccompagnes: 100,
      anneesExpertise: 10,
      assistance: '24/7',
      projetsRealises: 250,
      contactsRecus: contacts,
      devisRecus: devis,
    });
  } catch {
    res.json({
      equipementsInstalles: 500,
      clientsAccompagnes: 100,
      anneesExpertise: 10,
      assistance: '24/7',
    });
  }
});

export default router;
