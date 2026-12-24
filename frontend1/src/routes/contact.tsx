import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { apiFetch } from "../lib/api";
import { PageHero } from "../components/ui/PageHero";
import { RST_MEDIA } from "@/lib/media";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact | REA Système Technology" }],
  }),
  component: ContactPage,
});

const SERVICES_OPTIONS = [
  'Sécurité Incendie', 'Extinction Automatique (FM-200/Sprinkler)', 'Extincteurs & RIA',
  'Vidéosurveillance CCTV', "Contrôle d'Accès", 'Systèmes Anti-intrusion',
  'Électricité (Fort/Faible)', 'Cuves Industrielles', 'Bouteilles de Gaz',
  'Formation & Prévention', 'Autre / Renseignement',
];

const CONTACT_INFO = [
  { icon: Phone,  label: 'Téléphone',    lines: ['+237 699 74 32 83', '+237 686 67 74 86'], href: 'tel:+237699743283',             tone: 'red' },
  { icon: Mail,   label: 'Email',        lines: ['contact@rst-cameroun.com'],               href: 'mailto:contact@rst-cameroun.com', tone: 'navy' },
  { icon: MapPin, label: 'Localisation', lines: ['Yaoundé, Cameroun'],                     href: '#',                               tone: 'navy' },
  { icon: Clock,  label: 'Horaires',     lines: ['Lun–Sam : 08h00 – 18h00'],               href: '#',                               tone: 'navy' },
];

function ContactPage() {
  useReveal();
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ nom: '', entreprise: '', telephone: '', email: '', service: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await apiFetch('/api/contact', { method: 'POST', body: JSON.stringify(form) });
      setStatus('success');
      setForm({ nom: '', entreprise: '', telephone: '', email: '', service: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Erreur survenue.');
    }
  };

  return (
    <main className="overflow-x-hidden">
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre"
        titleAccent="projet sécurité"
        description="Notre équipe d'experts est disponible pour étudier vos besoins et vous proposer une solution adaptée à votre budget et vos contraintes."
        icon={MessageSquare}
        image={RST_MEDIA.teamFacade}
        breadcrumbs={[{ label: 'Contact', path: '/contact' }]}
      />

      <section className="py-24 sm:py-32 bg-muted">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-4 animate-fade-up">
              {CONTACT_INFO.map((info, i) => {
                const Icon = info.icon;
                return (
                  <a key={info.label} href={info.href}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-border shadow-sm transition-all hover:shadow-card hover:-translate-y-0.5 group"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${info.tone === 'red' ? 'bg-red-50 group-hover:bg-brand-red' : 'bg-muted group-hover:bg-brand-navy'}`}>
                      <Icon className={`w-5 h-5 transition-colors ${info.tone === 'red' ? 'text-brand-red group-hover:text-white' : 'text-muted-foreground group-hover:text-white'}`} />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider uppercase mb-1 text-brand-red">{info.label}</div>
                      <div className="font-semibold text-sm text-brand-navy">{info.lines[0]}</div>
                      {info.lines[1] && <div className="font-semibold text-sm text-brand-navy">{info.lines[1]}</div>}
                    </div>
                  </a>
                );
              })}

              {/* Urgency box */}
              <div className="rounded-2xl p-7 text-white mt-6 shadow-elevated animate-fade-up border border-white/10 bg-gradient-navy" style={{ animationDelay: '400ms' }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full animate-pulse-ring bg-brand-red" />
                  <h3 className="font-display font-bold text-xl">Urgence ?</h3>
                </div>
                <p className="text-white/70 text-sm mb-6 leading-relaxed">Intervention rapide disponible 24/7 sur tout le territoire.</p>
                <a href="tel:+237699743283" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-red transition-transform hover:scale-[1.03]">
                  <Phone className="w-4 h-4" /> Appel d'urgence
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3 animate-fade-up" style={{ animationDelay: '200ms' }}>
              <div className="bg-white rounded-3xl shadow-card p-8 sm:p-10 border border-border">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-red shadow-red">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-brand-navy">Demander un devis</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Nom complet <span className="text-brand-red">*</span></label>
                      <input required type="text" name="nom" value={form.nom} onChange={handleChange} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Entreprise</label>
                      <input type="text" name="entreprise" value={form.entreprise} onChange={handleChange} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Téléphone <span className="text-brand-red">*</span></label>
                      <input required type="tel" name="telephone" value={form.telephone} onChange={handleChange} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Email <span className="text-brand-red">*</span></label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Service concerné</label>
                    <select name="service" value={form.service} onChange={handleChange} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all appearance-none">
                      <option value="">Sélectionnez un service...</option>
                      {SERVICES_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Votre message <span className="text-brand-red">*</span></label>
                    <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="w-full rounded-md border border-border bg-muted/50 px-4 py-3.5 text-sm focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-all resize-none" placeholder="Décrivez votre besoin en détail..." />
                  </div>

                  {status === 'error' && (
                    <div className="p-4 bg-red-50 text-brand-red rounded-lg text-sm flex items-center gap-2 border border-brand-red/20">
                      <Shield className="w-4 h-4 shrink-0" /> {errorMsg}
                    </div>
                  )}

                  {status === 'success' ? (
                    <div className="p-6 bg-green-50 text-green-700 rounded-xl text-center border border-green-200">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      </div>
                      <h4 className="font-bold text-lg mb-1">Message envoyé !</h4>
                      <p className="text-sm">Notre équipe vous recontactera dans les plus brefs délais.</p>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-red px-6 py-4 text-sm font-semibold text-white shadow-red hover:scale-[1.01] transition-transform disabled:opacity-70 disabled:hover:scale-100"
                    >
                      {status === 'loading' ? 'Envoi en cours...' : 'Envoyer ma demande'}
                      {status !== 'loading' && <ArrowRight className="h-4 w-4" />}
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
