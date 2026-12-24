import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Flame, Shield, Cctv, KeyRound, Zap, Bell, Wind, Droplets, GraduationCap,
  CheckCircle2, Phone, Mail, MapPin, Clock, ArrowRight, Menu, X, Award,
  Wrench, Sparkles, Headphones, Building2, Quote, ChevronRight, Facebook,
  Linkedin, Instagram, Calendar, Users, Target,
} from "lucide-react";

import heroImg from "@/assets/hero-fire-safety.jpg";
import aboutImg from "@/assets/about-team.jpg";
import sDetection from "@/assets/service-detection.jpg";
import sFm200 from "@/assets/service-fm200.jpg";
import sSprinkler from "@/assets/service-sprinkler.jpg";
import sExt from "@/assets/service-extinguishers.jpg";
import sCctv from "@/assets/service-cctv.jpg";
import sAccess from "@/assets/service-access.jpg";
import sElectric from "@/assets/service-electric.jpg";
import sTraining from "@/assets/service-training.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REA Système Technology — Sécurité incendie & protection au Cameroun" },
      { name: "description", content: "RST conçoit, installe et maintient des systèmes de sécurité incendie, vidéosurveillance, contrôle d'accès et électricité pour industries, hôpitaux, banques et institutions." },
    ],
  }),
  component: Index,
});

/* ───── data ───── */

const HERO_CARDS = [
  { icon: Flame, label: "Sécurité incendie", tone: "red" },
  { icon: Cctv, label: "Vidéosurveillance", tone: "navy" },
  { icon: KeyRound, label: "Contrôle d'accès", tone: "orange" },
  { icon: Zap, label: "Électricité", tone: "navy" },
];

const STATS = [
  { value: 500, suffix: "+", label: "Équipements installés" },
  { value: 100, suffix: "+", label: "Clients accompagnés" },
  { value: 24, suffix: "/7", label: "Assistance technique" },
  { value: 10, suffix: "+", label: "Années d'expertise" },
];

const SERVICES = [
  { icon: Bell, image: sDetection, title: "Sécurité incendie", desc: "Détection incendie, alarmes, extincteurs, maintenance préventive et corrective." },
  { icon: Wind, image: sFm200, title: "Extinction automatique", desc: "Sprinklers, FM-200, systèmes de suppression pour data centers et industries." },
  { icon: Flame, image: sExt, title: "Extincteurs & RIA", desc: "Installation, vérification réglementaire et maintenance des extincteurs et RIA." },
  { icon: Cctv, image: sCctv, title: "Vidéosurveillance", desc: "Caméras IP haute définition, surveillance intelligente et enregistrement sécurisé." },
  { icon: KeyRound, image: sAccess, title: "Contrôle d'accès", desc: "Badges, biométrie, reconnaissance faciale et gestion centralisée." },
  { icon: Shield, image: sDetection, title: "Anti-intrusion", desc: "Alarmes périmétriques et protection volumétrique 24/7." },
  { icon: Zap, image: sElectric, title: "Électricité", desc: "Courant fort et courant faible, tableaux, câblage structuré." },
  { icon: Droplets, image: sSprinkler, title: "Cuves industrielles", desc: "Barémage, curage et certification des cuves de stockage." },
  { icon: Wind, image: sFm200, title: "Bouteilles de gaz", desc: "Réépreuve réglementaire et contrôle de conformité." },
  { icon: GraduationCap, image: sTraining, title: "Formation", desc: "Prévention des risques, manipulation et exercices d'évacuation." },
];

const WHY = [
  { icon: Award, title: "Expertise certifiée", desc: "Techniciens formés aux normes NFPA, EN et locales." },
  { icon: Headphones, title: "Réactivité 24/7", desc: "Intervention rapide sur tout le territoire camerounais." },
  { icon: Sparkles, title: "Solutions sur mesure", desc: "Audit, étude et conception adaptés à votre site." },
  { icon: CheckCircle2, title: "Respect des normes", desc: "Conformité réglementaire et traçabilité documentée." },
  { icon: Shield, title: "Technologies avancées", desc: "Partenaires fabricants leaders internationaux." },
  { icon: Wrench, title: "Maintenance préventive", desc: "Contrats de suivi pour garantir la disponibilité." },
];

const PROJECT_CATS = ["Tous", "Sécurité incendie", "Vidéosurveillance", "Contrôle d'accès", "Électricité"] as const;

const PROJECTS = [
  { cat: "Sécurité incendie", title: "Centre hospitalier régional", desc: "Système complet de détection et extinction.", loc: "Yaoundé", image: sDetection },
  { cat: "Vidéosurveillance", title: "Banque commerciale — Siège", desc: "96 caméras IP, salle de contrôle dédiée.", loc: "Douala", image: sCctv },
  { cat: "Sécurité incendie", title: "Data center entreprise", desc: "Système FM-200 et détection très haute sensibilité.", loc: "Yaoundé", image: sFm200 },
  { cat: "Contrôle d'accès", title: "Hôtel 5 étoiles", desc: "Contrôle biométrique multi-zones.", loc: "Douala", image: sAccess },
  { cat: "Sécurité incendie", title: "Usine agro-alimentaire", desc: "Réseau sprinkler ESFR et RIA.", loc: "Bafoussam", image: sSprinkler },
  { cat: "Électricité", title: "Centre commercial", desc: "Tableaux généraux et courant faible.", loc: "Yaoundé", image: sElectric },
];

const TRAININGS = [
  { title: "Sécurité incendie", desc: "Théorie, prévention et législation.", icon: Shield },
  { title: "Manipulation des extincteurs", desc: "Pratique sur feu réel, choix d'agents.", icon: Flame },
  { title: "Exercices d'évacuation", desc: "Scénarios réalistes, points de rassemblement.", icon: Users },
  { title: "Situations d'urgence", desc: "Gestion de crise et premiers secours.", icon: Bell },
];

const TESTIMONIALS = [
  { name: "M. Eyenga", role: "Directeur technique, Hôpital de Yaoundé", quote: "Une équipe rigoureuse et professionnelle. L'installation a été livrée en avance et la maintenance est irréprochable.", initials: "ME" },
  { name: "Mme Mbarga", role: "Responsable QHSE, industrie agro", quote: "RST a audité notre site et conçu une solution sprinkler parfaitement adaptée à nos risques. Nous recommandons.", initials: "MB" },
  { name: "M. Talla", role: "Property manager, hôtel international", quote: "Vidéosurveillance et contrôle d'accès unifiés. Interface claire, support 24/7 réactif. Partenaire de confiance.", initials: "TA" },
];

const POSTS = [
  { title: "Comment choisir un extincteur adapté ?", excerpt: "Classes de feu, agents extincteurs et critères de sélection pour votre site.", date: "12 Juin 2026", tag: "Conseils" },
  { title: "FM-200 ou Sprinkler : quelle solution ?", excerpt: "Comparatif des deux technologies majeures d'extinction automatique.", date: "28 Mai 2026", tag: "Technique" },
  { title: "Pourquoi une vidéosurveillance moderne ?", excerpt: "IP, analyse intelligente, cybersécurité : les enjeux 2026.", date: "10 Mai 2026", tag: "Sécurité" },
];

/* ───── hooks ───── */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return n;
}

/* ───── components ───── */


function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Installation industrielle de sécurité incendie"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-brand-navy/40" />

      <div className="container-wide relative z-10 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center py-32">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            <span className="h-2 w-2 rounded-full bg-brand-red animate-pulse-ring" />
            Sécurité industrielle — Cameroun
          </div>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05]">
            Votre partenaire en{" "}
            <span className="text-gradient-red">sécurité incendie</span>{" "}
            et protection des infrastructures
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            REA Système Technology accompagne entreprises, industries et institutions dans la conception,
            l'installation et la maintenance de solutions avancées de sécurité incendie, vidéosurveillance
            et prévention des risques.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-red px-6 py-3.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]"
            >
              Demander un devis <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 backdrop-blur px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Découvrir nos services
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.16em] text-white/60 font-semibold">
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-orange" /> Normes NFPA & EN</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-orange" /> Intervention 24/7</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-orange" /> +10 ans d'expertise</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: "200ms" }}>
          {HERO_CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/10 backdrop-blur-xl p-5 sm:p-6 transition-all duration-500 hover:bg-white/20 hover:-translate-y-2 hover:border-brand-red/60 hover:shadow-elevated animate-float"
                style={{ animationDelay: `${i * 120 + 200}ms` }}
              >
                <div className={`grid h-11 w-11 place-items-center rounded-lg ${c.tone === "red" ? "bg-brand-red" : c.tone === "orange" ? "bg-brand-orange" : "bg-white/15"}`}>
                  <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
                </div>
                <div className="mt-4 font-display font-bold text-white text-sm sm:text-base leading-tight">{c.label}</div>
                <ArrowRight className="absolute right-4 bottom-4 h-4 w-4 text-white/40 transition-all group-hover:right-3 group-hover:text-brand-red" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs font-semibold tracking-[0.3em] uppercase animate-fade-in-slow">
        Scroll
      </div>
    </section>
  );
}

function About() {
  const [statsInView, setStatsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStatsInView(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 sm:py-32 bg-muted">
      <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-2xl shadow-elevated group">
            <img src={aboutImg} alt="Technicien RST" className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-105" width={1280} height={1024} loading="lazy" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden sm:block bg-gradient-red text-white p-6 rounded-xl shadow-red max-w-[220px] animate-float" style={{ animationDelay: '1s' }}>
            <div className="font-display text-3xl font-extrabold">10+</div>
            <div className="text-xs uppercase tracking-[0.15em] font-semibold mt-1 opacity-90">Années à protéger personnes & biens</div>
          </div>
        </div>

        <div className="reveal">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-blue">Qui sommes-nous ?</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
            Un cabinet d'étude au service de votre <span className="text-brand-red">sécurité</span>.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            REA Système Technology est un cabinet d'étude spécialisé dans la prévention des catastrophes,
            la sécurité incendie et la sécurité électronique.
          </p>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Nous accompagnons nos clients depuis l'analyse des besoins jusqu'à la maintenance des équipements
            afin de garantir une protection optimale des personnes et des biens.
          </p>

          <div ref={ref} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <StatItem key={s.label} stat={s} active={statsInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, active }: { stat: typeof STATS[number]; active: boolean }) {
  const n = useCountUp(stat.value, active);
  return (
    <div>
      <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-navy">
        {n}
        <span className="text-brand-red">{stat.suffix}</span>
      </div>
      <div className="mt-1 text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-background">
      <div className="container-wide">
        <div className="reveal max-w-3xl">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Nos services</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
            Des solutions complètes pour <span className="text-brand-red">chaque risque</span>.
          </h2>
          <p className="mt-5 text-muted-foreground text-base sm:text-lg leading-relaxed">
            De l'étude à la maintenance, nous couvrons l'ensemble des métiers de la sécurité incendie,
            électronique et électrique.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="reveal group relative overflow-hidden rounded-xl bg-white border border-border shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated hover:border-brand-red/30"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={1024}
                    height={768}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                  <div className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-lg bg-gradient-red shadow-red">
                    <Icon className="h-5 w-5 text-white" strokeWidth={2.3} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-brand-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <Link
                    to={`/services`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red group/link"
                  >
                    En savoir plus
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="relative py-24 sm:py-32 bg-gradient-navy text-white overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-red/20 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-orange/10 blur-[120px]" />

      <div className="container-wide relative">
        <div className="reveal max-w-3xl">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-orange">Pourquoi nous choisir</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            La rigueur d'un standard international, <span className="text-brand-red">au Cameroun</span>.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <div
                key={w.title}
                className="reveal group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur p-7 transition-all duration-500 hover:bg-white/10 hover:border-brand-red/60 hover:-translate-y-1"
                style={{ transitionDelay: `${(i % 3) * 60}ms` }}
              >
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-red shadow-red">
                  <Icon className="h-6 w-6 text-white" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [cat, setCat] = useState<typeof PROJECT_CATS[number]>("Tous");
  const list = cat === "Tous" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-muted">
      <div className="container-wide">
        <div className="reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Réalisations</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
              Des projets livrés à <span className="text-brand-red">haut niveau d'exigence</span>.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors border ${
                  cat === c
                    ? "bg-brand-navy text-white border-brand-navy"
                    : "bg-white text-brand-navy border-border hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article key={p.title} className="reveal group relative overflow-hidden rounded-xl bg-white shadow-card">
              <div className="relative h-64 overflow-hidden">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" width={1024} height={768} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{p.cat}</span>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="font-display text-lg font-bold leading-tight">{p.title}</h3>
                  <p className="mt-1 text-xs text-white/80">{p.desc}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
                    <MapPin className="h-3.5 w-3.5" /> {p.loc}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Training() {
  return (
    <section id="training" className="py-24 sm:py-32 bg-background">
      <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="reveal">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Formations</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
            Préparez vos équipes à <span className="text-brand-red">réagir efficacement</span>.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Nos formations combinent théorie réglementaire et pratique sur feu réel pour ancrer les bons réflexes.
          </p>
          <div className="mt-8 space-y-3">
            {TRAININGS.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="flex items-start gap-4 rounded-xl border border-border bg-muted/50 p-4 transition-colors hover:border-brand-red">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-navy text-white">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-brand-navy">{t.title}</div>
                    <div className="text-sm text-muted-foreground">{t.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <Link to="/formations" className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-navy-light transition-colors">
            Découvrir nos formations <Calendar className="h-4 w-4" />
          </Link>
        </div>

        <div className="reveal grid grid-cols-2 gap-3">
          <img src={sTraining} alt="Formation incendie" className="rounded-xl shadow-card h-64 w-full object-cover col-span-2" width={1024} height={768} loading="lazy" />
          <img src={sExt} alt="Extincteurs" className="rounded-xl shadow-card h-44 w-full object-cover" width={1024} height={768} loading="lazy" />
          <img src={sDetection} alt="Détection" className="rounded-xl shadow-card h-44 w-full object-cover" width={1024} height={768} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="py-24 sm:py-32 bg-gradient-navy text-white overflow-hidden">
      <div className="container-wide">
        <div className="reveal max-w-2xl mx-auto text-center">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-orange">Témoignages</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ils nous ont fait confiance.
          </h2>
        </div>

        <div className="mt-14 max-w-3xl mx-auto relative">
          <Quote className="absolute -top-8 -left-4 h-20 w-20 text-brand-red/30" />
          <div className="relative min-h-[260px]">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-all duration-700 ${idx === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
              >
                <p className="font-display text-xl sm:text-2xl leading-relaxed text-white/95">
                  « {t.quote} »
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-red font-display font-extrabold text-white shadow-red">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display font-bold">{t.name}</div>
                    <div className="text-sm text-white/60">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Témoignage ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-brand-red" : "w-2 bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-muted">
      <div className="container-wide">
        <div className="reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Blog</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
              Insights & bonnes pratiques.
            </h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
            Voir tous les articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <article key={p.title} className="reveal group rounded-xl bg-white shadow-card overflow-hidden hover:shadow-elevated transition-shadow" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="relative h-48 overflow-hidden">
                <img src={[sExt, sFm200, sCctv][i]} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" width={1024} height={768} loading="lazy" />
                <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-red">{p.tag}</span>
              </div>
              <div className="p-6">
                <div className="text-xs text-muted-foreground font-semibold">{p.date}</div>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-navy leading-tight group-hover:text-brand-red transition-colors">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
                <Link to="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red">
                  Lire l'article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24 sm:py-32 bg-background">
      <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="reveal">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-red">Contact</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight">
            Parlons de votre <span className="text-brand-red">projet</span>.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Notre équipe revient vers vous sous 24h pour un audit gratuit et un devis personnalisé.
          </p>

          <div className="mt-10 space-y-5">
            <ContactItem icon={Phone} title="Téléphone">
              <a href="tel:+237699743283" className="block hover:text-brand-red">+237 699 74 32 83</a>
              <a href="tel:+237686677486" className="block hover:text-brand-red">+237 686 67 74 86</a>
            </ContactItem>
            <ContactItem icon={Mail} title="Email">
              <a href="mailto:contact@rst-cameroun.com" className="hover:text-brand-red">contact@rst-cameroun.com</a>
            </ContactItem>
            <ContactItem icon={MapPin} title="Adresse">Yaoundé – Cameroun</ContactItem>
            <ContactItem icon={Clock} title="Horaires">Lundi à Samedi · 08h00 - 18h00</ContactItem>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="reveal rounded-2xl border border-border bg-muted/50 p-6 sm:p-10 shadow-card"
        >
          <h3 className="font-display text-2xl font-bold text-brand-navy">Demander un devis</h3>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field label="Nom" name="name" required />
            <Field label="Entreprise" name="company" />
            <Field label="Téléphone" name="phone" type="tel" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Service souhaité</label>
            <select className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20">
              {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Message</label>
            <textarea rows={4} className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20" />
          </div>
          <button
            type="submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-red px-6 py-4 text-sm font-semibold text-white shadow-red hover:scale-[1.01] transition-transform"
          >
            {sent ? "Demande envoyée ✓" : "Envoyer ma demande"} {!sent && <ArrowRight className="h-4 w-4" />}
          </button>
          <p className="mt-3 text-xs text-muted-foreground text-center">Vos données restent confidentielles.</p>
        </form>
      </div>
    </section>
  );
}

function ContactItem({ icon: Icon, title, children }: { icon: typeof Phone; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gradient-red text-white shadow-red">
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="mt-0.5 font-display font-semibold text-brand-navy">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">{label}{required && <span className="text-brand-red"> *</span>}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20"
      />
    </div>
  );
}


function Index() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <About />
      <Services />
      <Why />
      <Projects />
      <Training />
      <Testimonials />
      <Blog />
      <Contact />
    </main>
  );
}
