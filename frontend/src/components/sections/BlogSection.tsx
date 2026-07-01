'use client';
import { useRef } from 'react';

import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Clock, Tag } from 'lucide-react';

const ARTICLES = [
  {
    slug: 'comment-choisir-extincteur-adapte',
    titre: 'Comment choisir un extincteur adapté à vos besoins ?',
    resume: 'Eau, CO2, poudre ou mousse ? Découvrez comment sélectionner le bon extincteur selon la classe de feu et votre environnement professionnel.',
    image: '/images/types-extincteurs.jpg',
    categorie: 'Sécurité Incendie',
    date: '15 octobre 2024',
    duree: '5 min',
    color: '#D62828',
  },
  {
    slug: 'fm200-ou-sprinkler-quelle-solution',
    titre: 'FM-200 ou Sprinkler : quelle solution choisir ?',
    resume: 'Deux technologies, deux approches. Comparez les systèmes d\'extinction par gaz FM-200 et les réseaux sprinkler pour faire le bon choix selon votre infrastructure.',
    image: '/images/fm200-sprinkler.jpg',
    categorie: 'Extinction Automatique',
    date: '28 septembre 2024',
    duree: '7 min',
    color: '#2563EB',
  },
  {
    slug: 'pourquoi-installer-videosurveillance-moderne',
    titre: 'Pourquoi installer un système de vidéosurveillance moderne en 2024 ?',
    resume: 'Caméras 4K, IA, analyse comportementale et surveillance cloud : les nouvelles technologies transforment la sécurité des entreprises camerounaises.',
    image: '/images/blog-surveillance.jpg',
    categorie: 'Vidéosurveillance',
    date: '5 novembre 2024',
    duree: '6 min',
    color: '#F59E0B',
  },
];

export default function BlogSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="blog"
      className="py-28 bg-[#F8FAFC] relative overflow-hidden"
      aria-label="Blog RST"
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="section-tag">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D62828]" />
              Blog & Actualités
            </span>
            <h2 className="section-title">
              Expertise & conseils{' '}
              <span className="text-gradient-red">sécurité</span>
            </h2>
          </div>
          <button className="btn-outline-red flex-shrink-0">
            Voir tous les articles
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-3 gap-7">
          {ARTICLES.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md border border-[#E2E8F0] hover:shadow-xl hover:-translate-y-2 transition-all duration-400 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.titre} className="object-cover group-hover:scale-105 transition-transform duration-600"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />

                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span
                    className="text-white text-xs font-bold px-2.5 py-1 rounded-lg"
                    style={{ background: article.color }}
                  >
                    {article.categorie}
                  </span>
                </div>

                {/* Arrow */}
                <motion.div
                  animate={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
                >
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-3">
                  <span className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <Clock className="w-3.5 h-3.5" />
                    {article.duree} de lecture
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <Tag className="w-3.5 h-3.5" />
                    {article.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-[#0F172A] text-base leading-snug mb-3 group-hover:text-[#D62828] transition-colors line-clamp-2">
                  {article.titre}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed line-clamp-3">{article.resume}</p>

                {/* Read more */}
                <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[#D62828] group-hover:gap-2.5 transition-all">
                    Lire l&apos;article
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
