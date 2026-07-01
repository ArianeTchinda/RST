import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, type LucideIcon } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  image?: string;
  icon?: LucideIcon;
  breadcrumbs?: { label: string; path: string }[];
  cta?: { label: string; path: string };
  ctaSecondary?: { label: string; path: string };
}

export default function PageHero({
  eyebrow, title, titleAccent, description,
  image, icon: Icon, breadcrumbs, cta, ctaSecondary
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0A0F1A] min-h-[420px] flex items-end">
      {/* Background image (if provided) */}
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A] via-[#0A0F1A]/95 to-[#0A0F1A]/70" />
        </div>
      )}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Red glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] rounded-full bg-red-800/8 blur-[80px] pointer-events-none" />

      {/* Bottom red accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-50" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full pt-32 pb-14">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex items-center gap-2 text-sm mb-6"
          >
            <Link to="/" className="text-white/40 hover:text-white transition-colors">Accueil</Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-white/20" />
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-red-400 font-semibold">{b.label}</span>
                ) : (
                  <Link to={b.path} className="text-white/40 hover:text-white transition-colors">{b.label}</Link>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <div className="flex items-end justify-between gap-12">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 mb-5"
            >
              {Icon && <Icon className="w-3.5 h-3.5 text-red-400" />}
              <span className="text-red-300 text-[0.72rem] font-bold tracking-[0.14em] uppercase">
                {eyebrow}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-4xl md:text-5xl lg:text-[3.2rem] font-display font-black text-white leading-[1.1] tracking-tight mb-5"
            >
              {title}
              {titleAccent && (
                <>
                  {' '}
                  <span className="bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent">
                    {titleAccent}
                  </span>
                </>
              )}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/55 text-lg leading-relaxed mb-7 max-w-xl"
            >
              {description}
            </motion.p>

            {/* CTAs */}
            {(cta || ctaSecondary) && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex flex-wrap gap-4"
              >
                {cta && (
                  <Link to={cta.path} className="btn-primary">
                    {cta.label}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
                {ctaSecondary && (
                  <Link to={ctaSecondary.path} className="btn-outline-white">
                    {ctaSecondary.label}
                  </Link>
                )}
              </motion.div>
            )}
          </div>

          {/* Optional icon */}
          {Icon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden lg:flex items-center justify-center w-28 h-28 rounded-3xl bg-red-500/10 border border-red-500/20 shrink-0"
            >
              <Icon className="w-14 h-14 text-red-400/60" />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
