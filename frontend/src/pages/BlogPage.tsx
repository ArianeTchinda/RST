import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, User, ChevronRight, ArrowRight } from 'lucide-react';
import PageHero from '../components/ui/PageHero';

const ARTICLES = [
  {
    id: 1,
    titre: 'Les nouvelles normes de sécurité incendie en entreprise pour 2024',
    resume: 'Découvrez les dernières réglementations en matière de prévention incendie imposées aux établissements recevant du public et aux industries au Cameroun.',
    categorie: 'Réglementation',
    date: '15 Mars 2024',
    auteur: 'Jean Dupont',
    image: '/images/fire-safety-equipments.jpg',
  },
  {
    id: 2,
    titre: 'Pourquoi passer à la vidéosurveillance IP 4K ?',
    resume: 'Analyse détaillée des avantages de la très haute résolution pour la sécurisation de vos locaux, de la reconnaissance faciale à la vision nocturne.',
    categorie: 'Technologie',
    date: '02 Février 2024',
    auteur: 'Marc Ndongo',
    image: '/images/videosurveillance.jpg',
  },
  {
    id: 3,
    titre: 'Extinction automatique : FM-200 ou Novec 1230 ?',
    resume: 'Comparatif technique et écologique des deux principaux gaz d\'extinction utilisés pour la protection des salles serveurs et data centers.',
    categorie: 'Expertise',
    date: '18 Janvier 2024',
    auteur: 'Alice Kamga',
    image: '/images/fm200-sprinkler.jpg',
  },
  {
    id: 4,
    titre: 'L\'importance de la maintenance préventive des SSI',
    resume: 'Un système de sécurité incendie non entretenu perd 50% de son efficacité en 5 ans. Voici pourquoi le contrat de maintenance est crucial.',
    categorie: 'Conseil',
    date: '10 Décembre 2023',
    auteur: 'Jean Dupont',
    image: '/images/home-security.jpg',
  }
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre blog"
        title="Actualités et"
        titleAccent="Expertise Sécurité"
        description="Retrouvez nos conseils, analyses techniques et décryptages des normes réglementaires pour vous aider à mieux protéger votre entreprise."
        image="/images/realisation-2.jpg"
        icon={BookOpen}
        breadcrumbs={[{ label: 'Blog', path: '/blog' }]}
      />

      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-10">
            
            {/* Main content */}
            <div className="lg:col-span-3 space-y-10">
              {/* Featured article (first one) */}
              <motion.article 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm group hover:shadow-xl transition-shadow"
              >
                <div className="relative h-[400px] overflow-hidden">
                  <img src={ARTICLES[0].image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                      {ARTICLES[0].categorie}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-4 text-white/80 text-sm mb-4">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {ARTICLES[0].date}</span>
                      <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {ARTICLES[0].auteur}</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                      {ARTICLES[0].titre}
                    </h2>
                    <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-3xl">
                      {ARTICLES[0].resume}
                    </p>
                    <Link to="#" className="inline-flex items-center gap-2 text-white font-bold text-sm bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-xl backdrop-blur-sm transition-all">
                      Lire l'article complet <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>

              {/* Grid of other articles */}
              <div className="grid md:grid-cols-2 gap-6">
                {ARTICLES.slice(1).map((article, i) => (
                  <motion.article 
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all group flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden shrink-0">
                      <img src={article.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur text-slate-800 text-[0.65rem] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                          {article.categorie}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-slate-400 text-xs mb-3">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {article.date}</span>
                        <span className="flex items-center gap-1.5"><User className="w-3 h-3" /> {article.auteur}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-slate-800 mb-3 group-hover:text-red-600 transition-colors leading-tight">
                        {article.titre}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
                        {article.resume}
                      </p>
                      <Link to="#" className="inline-flex items-center gap-1.5 text-red-600 font-bold text-sm hover:gap-2 transition-all mt-auto">
                        Lire la suite <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-display font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Catégories</h3>
                <ul className="space-y-3">
                  {['Réglementation (4)', 'Technologie (7)', 'Expertise Métier (5)', 'Conseils Pratiques (8)', 'Actualités RST (3)'].map(cat => (
                    <li key={cat}>
                      <Link to="#" className="flex items-center justify-between text-sm text-slate-600 hover:text-red-600 transition-colors group">
                        <span>{cat.split(' (')[0]}</span>
                        <span className="bg-slate-50 text-slate-400 px-2 py-0.5 rounded-md text-xs group-hover:bg-red-50 group-hover:text-red-500 transition-colors">
                          {cat.split('(')[1].replace(')', '')}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0A0F1A] rounded-2xl p-6 text-white text-center">
                <h3 className="font-display font-bold text-lg mb-2">Newsletter Sécurité</h3>
                <p className="text-white/50 text-sm mb-5">
                  Recevez nos meilleurs conseils et alertes réglementaires directement par e-mail.
                </p>
                <form className="space-y-3" onSubmit={e => e.preventDefault()}>
                  <input type="email" placeholder="Votre adresse e-mail" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-red-500 transition-colors" />
                  <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl transition-colors text-sm">
                    S'inscrire
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
