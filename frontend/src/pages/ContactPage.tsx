import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2, ChevronRight, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { apiFetch } from '../lib/utils';
import PageHero from '../components/ui/PageHero';

const SERVICES_OPTIONS = [
  'Sécurité Incendie', 'Extinction Automatique (FM-200/Sprinkler)', 'Extincteurs & RIA',
  'Vidéosurveillance CCTV', "Contrôle d'Accès", 'Systèmes Anti-intrusion',
  'Électricité (Fort/Faible)', 'Cuves Industrielles', 'Bouteilles de Gaz',
  'Formation & Prévention', 'Autre / Renseignement',
];

const CONTACT_INFO = [
  { icon: Phone, label: 'Téléphone', lines: ['+237 699 74 32 83', '+237 686 67 74 86'], href: 'tel:+237699743283', color: '#CC1E1E' },
  { icon: Mail, label: 'Email', lines: ['contact@rst-cameroun.com'], href: 'mailto:contact@rst-cameroun.com', color: '#2563EB' },
  { icon: MapPin, label: 'Localisation', lines: ['Yaoundé, Cameroun'], href: '#', color: '#F59E0B' },
  { icon: Clock, label: 'Horaires', lines: ['Lun–Sam : 08h00 – 18h00'], href: '#', color: '#10B981' },
];

export default function ContactPage() {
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
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre"
        titleAccent="projet sécurité"
        description="Notre équipe d'experts est disponible pour étudier vos besoins et vous proposer une solution adaptée à votre budget et vos contraintes."
        icon={MessageSquare}
        breadcrumbs={[{ label: 'Contact', path: '/contact' }]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-5">
              {CONTACT_INFO.map(info => (
                <a key={info.label} href={info.href}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-slate-100 hover:border-red-100 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${info.color}12` }}>
                    <info.icon className="w-5 h-5" style={{ color: info.color }} />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider uppercase text-slate-400 mb-1">{info.label}</div>
                    {info.lines.map(l => <div key={l} className="font-semibold text-slate-800 text-sm">{l}</div>)}
                  </div>
                </a>
              ))}
              <div className="bg-[#0A0F1A] rounded-2xl p-6 text-white mt-6">
                <h3 className="font-display font-bold text-lg mb-2">Urgence ?</h3>
                <p className="text-white/50 text-sm mb-4">Intervention rapide disponible 24/7.</p>
                <a href="tel:+237699743283" className="btn-primary w-full justify-center">
                  <Phone className="w-4 h-4" /> Appel d'urgence
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8">
                <h3 className="font-display font-bold text-slate-800 text-xl mb-6">Envoyer un message</h3>
                {status === 'success' && (
                  <div className="flex items-start gap-3 p-5 rounded-xl bg-green-50 border border-green-200 mb-6">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-green-800 text-sm">Message envoyé avec succès !</div>
                      <div className="text-green-700 text-sm">Notre équipe vous contactera dans les 24h.</div>
                    </div>
                  </div>
                )}
                {status === 'error' && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 mb-6">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="text-red-700 text-sm">{errorMsg}</div>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label" htmlFor="nom">Nom complet *</label>
                      <input id="nom" name="nom" required value={form.nom} onChange={handleChange} placeholder="Jean Dupont" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="entreprise">Entreprise</label>
                      <input id="entreprise" name="entreprise" value={form.entreprise} onChange={handleChange} placeholder="Nom de votre société" className="form-input" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label" htmlFor="telephone">Téléphone *</label>
                      <input id="telephone" name="telephone" type="tel" required value={form.telephone} onChange={handleChange} placeholder="+237 6XX XX XX XX" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="vous@exemple.com" className="form-input" />
                    </div>
                  </div>
                  <div>
                    <label className="form-label" htmlFor="service">Service souhaité</label>
                    <select id="service" name="service" value={form.service} onChange={handleChange} className="form-input">
                      <option value="">Sélectionnez un service...</option>
                      {SERVICES_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label" htmlFor="message">Message *</label>
                    <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Décrivez votre besoin..." className="form-input resize-none" />
                  </div>
                  <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center disabled:opacity-60">
                    {status === 'loading' ? <><Loader2 className="w-4 h-4 animate-spin" /> Envoi...</> : <><Send className="w-4 h-4" /> Envoyer ma demande</>}
                  </button>
                  <p className="text-center text-slate-400 text-xs">Vos données sont traitées de manière confidentielle.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
