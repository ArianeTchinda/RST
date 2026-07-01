import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

const BLOG_DATA = [
  {
    id: 1,
    slug: 'comment-choisir-extincteur-adapte',
    titre: 'Comment choisir un extincteur adapté à vos besoins ?',
    resume: 'Eau, CO2, poudre ou mousse ? Découvrez comment sélectionner le bon extincteur selon la classe de feu et votre environnement.',
    contenu: `# Comment choisir un extincteur adapté ?

Les extincteurs ne sont pas tous identiques. Leur efficacité dépend du type de feu...

## Classes de feu
- **Classe A** : Feux de matières solides (bois, papier, textile)
- **Classe B** : Feux de liquides ou solides liquéfiables
- **Classe C** : Feux de gaz
- **Classe D** : Feux de métaux
- **Classe F** : Feux d'huiles de cuisson

## Types d'extincteurs
Pour chaque classe de feu, RST recommande...`,
    image: '/images/extincteurs/1715940318-types-extincteurs-blog-spi-1.jpg',
    categorie: 'sécurité incendie',
    auteur: 'Équipe RST',
    publie: true,
    createdAt: new Date('2024-10-15'),
  },
  {
    id: 2,
    slug: 'fm200-ou-sprinkler-quelle-solution',
    titre: 'FM-200 ou Sprinkler : quelle solution choisir pour votre infrastructure ?',
    resume: 'Deux technologies, deux approches. Comparez les systèmes d\'extinction par gaz FM-200 et les réseaux sprinkler pour faire le bon choix.',
    contenu: `# FM-200 vs Sprinkler : Guide comparatif

## Le système Sprinkler
Les sprinklers sont des têtes d'extinction thermosensibles...

## Le gaz FM-200
Le FM-200 est un agent d'extinction gazeux propre, sans résidu...

## Quel système pour votre contexte ?
- **Data center** → FM-200
- **Entrepôt logistique** → Sprinkler
- **Bureaux** → Selon la superficie...`,
    image: '/images/extincteurs/Which-Fire-Protection-System-is-Best-for-Server-Rooms-and-Data-Centers.jpg',
    categorie: 'extinction automatique',
    auteur: 'Équipe RST',
    publie: true,
    createdAt: new Date('2024-09-28'),
  },
  {
    id: 3,
    slug: 'pourquoi-installer-videosurveillance-moderne',
    titre: 'Pourquoi installer un système de vidéosurveillance moderne en 2024 ?',
    resume: 'Les nouvelles caméras IP avec IA, analyse comportementale et surveillance cloud transforment la sécurité des entreprises.',
    contenu: `# Vidéosurveillance moderne : enjeux et avantages

## L'évolution des systèmes CCTV
La vidéosurveillance a radicalement évolué...

## Caméras IP vs caméras analogiques
Les caméras IP offrent une résolution jusqu'à 4K...

## Intelligence artificielle et analyse vidéo
- Détection de mouvement intelligent
- Reconnaissance faciale
- Comptage de personnes
- Analyse comportementale`,
    image: '/images/controleAcces/blog-surveillance.jpg',
    categorie: 'vidéosurveillance',
    auteur: 'Équipe RST',
    publie: true,
    createdAt: new Date('2024-11-05'),
  },
];

router.get('/', async (req: Request, res: Response) => {
  try {
    const articles = await prisma.article.findMany({
      where: { publie: true },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, slug: true, titre: true, resume: true, image: true, categorie: true, auteur: true, createdAt: true },
    });
    if (articles.length === 0) {
      return res.json(BLOG_DATA.map(({ contenu, ...rest }) => rest));
    }
    res.json(articles);
  } catch {
    res.json(BLOG_DATA.map(({ contenu, ...rest }) => rest));
  }
});

router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const article = await prisma.article.findUnique({ where: { slug: req.params.slug as string } });
    if (!article) {
      const found = BLOG_DATA.find(a => a.slug === req.params.slug);
      if (!found) return res.status(404).json({ error: 'Article non trouvé' });
      return res.json(found);
    }
    res.json(article);
  } catch {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;
