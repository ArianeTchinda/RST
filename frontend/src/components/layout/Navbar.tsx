import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Droplets, Flame, Camera, KeyRound, AlertTriangle,
  Zap, Container, Cylinder, GraduationCap, ChevronDown, Menu, X, Phone
} from 'lucide-react';

const SERVICES_MENU = [
  { path: '/services/securite-incendie',      label: 'Sécurité Incendie',      icon: Flame,         color: 'text-red-400',    bg: 'bg-red-500/10' },
  { path: '/services/extinction-automatique', label: 'Extinction Automatique',  icon: Droplets,      color: 'text-blue-400',   bg: 'bg-blue-500/10' },
  { path: '/services/extincteurs-ria',        label: 'Extincteurs & RIA',       icon: Shield,        color: 'text-red-400',    bg: 'bg-red-500/10' },
  { path: '/services/videosurveillance',      label: 'Vidéosurveillance',       icon: Camera,        color: 'text-amber-400',  bg: 'bg-amber-500/10' },
  { path: '/services/controle-acces',         label: "Contrôle d'Accès",        icon: KeyRound,      color: 'text-emerald-400',bg: 'bg-emerald-500/10' },
  { path: '/services/anti-intrusion',         label: 'Anti-Intrusion',          icon: AlertTriangle, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { path: '/services/electricite',            label: 'Électricité',             icon: Zap,           color: 'text-amber-400',  bg: 'bg-amber-500/10' },
  { path: '/services/cuves-industrielles',    label: 'Cuves Industrielles',     icon: Container,     color: 'text-slate-400',  bg: 'bg-slate-500/10' },
  { path: '/services/bouteilles-gaz',         label: 'Bouteilles de Gaz',       icon: Cylinder,      color: 'text-sky-400',    bg: 'bg-sky-500/10' },
  { path: '/formations',                      label: 'Formations',              icon: GraduationCap, color: 'text-red-400',    bg: 'bg-red-500/10' },
];

const NAV_LINKS = [
  { path: '/',             label: 'Accueil' },
  { path: '/a-propos',     label: 'À propos' },
  { path: '/realisations', label: 'Réalisations' },
  { path: '/blog',         label: 'Blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (p: string) => location.pathname === p;
  const servicesActive = location.pathname.startsWith('/services') || location.pathname === '/formations';

  
  const navBg = scrolled
    ? 'bg-[#0A0F1A] shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-white/5'
    : 'bg-transparent';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between"
        style={{ height: scrolled ? '64px' : '80px', transition: 'height 0.3s' }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-lg shrink-0">
            <img src="/images/logo.jpg" alt="RST" className="w-full h-full object-cover" />
          </div>
          <div className="leading-none">
            <div className="font-display font-black text-white text-[1.05rem]">
              <span className="text-red-400">REA</span> Système
            </div>
            <div className="text-white/40 text-[0.55rem] font-bold tracking-[0.2em] uppercase mt-0.5">
              Technology
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`relative text-sm font-semibold transition-colors duration-200 pb-1 ${
                isActive(l.path) ? 'text-red-400' : 'text-white/80 hover:text-white'
              }`}
            >
              {l.label}
              {isActive(l.path) && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
              )}
            </Link>
          ))}

          {/* Services Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className={`flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 py-2 ${
              servicesActive ? 'text-red-400' : 'text-white/80 hover:text-white'
            }`}>
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] bg-[#0F1623] border border-red-900/30 rounded-2xl shadow-2xl overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex justify-between items-center px-5 py-3 bg-gradient-to-r from-red-950/40 to-transparent border-b border-white/5">
                    <span className="text-red-400 text-[0.7rem] font-bold tracking-widest uppercase">Nos Expertises</span>
                    <Link to="/services" className="text-white/40 text-[0.75rem] hover:text-white transition-colors">
                      Voir tout →
                    </Link>
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-2 gap-0.5 p-3">
                    {SERVICES_MENU.map(s => (
                      <Link
                        key={s.path}
                        to={s.path}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group/item"
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${s.bg}`}>
                          <s.icon className={`w-4 h-4 ${s.color}`} />
                        </div>
                        <span className="text-white/80 text-sm font-medium group-hover/item:text-white transition-colors">
                          {s.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-900/30 transition-all duration-200 hover:-translate-y-0.5"
          >
            <Phone className="w-3.5 h-3.5" />
            Devis gratuit
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors z-50"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#080D18] z-40 overflow-y-auto"
          >
            <div className="pt-24 pb-12 px-6 flex flex-col gap-2 min-h-full">
              {NAV_LINKS.map(l => (
                <Link
                  key={l.path}
                  to={l.path}
                  className={`py-4 text-2xl font-display font-bold border-b border-white/5 transition-colors ${
                    isActive(l.path) ? 'text-red-400' : 'text-white'
                  }`}
                >
                  {l.label}
                </Link>
              ))}

              {/* Services accordion */}
              <div className="border-b border-white/5">
                <button
                  onClick={() => setMegaOpen(!megaOpen)}
                  className="w-full flex items-center justify-between py-4 text-2xl font-display font-bold text-white"
                >
                  Services
                  <ChevronDown className={`w-6 h-6 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pb-4 flex flex-col gap-1">
                        {SERVICES_MENU.map(s => (
                          <Link
                            key={s.path}
                            to={s.path}
                            className="flex items-center gap-3 py-2.5 text-white/60 hover:text-white transition-colors"
                          >
                            <s.icon className={`w-4 h-4 ${s.color} shrink-0`} />
                            <span className="text-base">{s.label}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-auto pt-8">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-red-700 to-red-900 text-white text-lg font-bold py-4 rounded-2xl shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Demander un devis gratuit
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
