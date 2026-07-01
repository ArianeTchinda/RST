'use client';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2, ChevronRight } from 'lucide-react';
import { apiFetch } from '../../lib/utils';

const SERVICES_OPTIONS = [
  'Sécurité Incendie',
  'Extinction Automatique (FM-200/Sprinkler)',
  'Extincteurs & RIA',
  'Vidéosurveillance CCTV',
  "Contrôle d'Accès",
  'Systèmes Anti-intrusion',
  'Électricité (Fort/Faible)',
  'Cuves Industrielles',
  'Bouteilles de Gaz',
  'Formation & Prévention',
  'Autre / Renseignement',
];

const CONTACT_INFO = [
  {
    icon: Phone,
    label: 'Téléphone',
    lines: ['+237 699 74 32 83', '+237 686 67 74 86'],
    href: 'tel:+237699743283',
    color: '#D62828',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['contact@rst-cameroun.com'],
    href: 'mailto:contact@rst-cameroun.com',
    color: '#2563EB',
  },
  {
    icon: MapPin,
    label: 'Localisation',
    lines: ['Yaoundé — Cameroun'],
    href: '#',
    color: '#F59E0B',
  },
  {
    icon: Clock,
    label: 'Horaires',
    lines: ['Lun–Sam : 08h00 – 18h00'],
    href: '#',
    color: '#10B981',
  },
];

type FormState = {
  nom: string;
  entreprise: string;
  telephone: string;
  email: string;
  service: string;
  message: string;
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState<FormState>({
    nom: '',
    entreprise: '',
    telephone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await apiFetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus('success');
      setForm({ nom: '', entreprise: '', telephone: '', email: '', service: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue. Veuillez réessayer.');
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-28 bg-white relative overflow-hidden"
      aria-label="Contactez RST"
    >
      {/* Red accent blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(214,40,40,0.05) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="section-tag mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D62828]" />
            Contactez-nous
          </span>
          <h2 className="section-title mb-4">
            Parlons de votre{' '}
            <span className="text-gradient-red">projet sécurité</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Notre équipe d&apos;experts est disponible pour étudier vos besoins et vous
            proposer une solution adaptée à votre budget et vos contraintes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* LEFT — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            {CONTACT_INFO.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#D62828]/30 hover:bg-white hover:shadow-md transition-all duration-300 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${info.color}15` }}
                >
                  <info.icon className="w-5 h-5" style={{ color: info.color }} />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wider uppercase text-[#94A3B8] mb-1">{info.label}</div>
                  {info.lines.map((line) => (
                    <div key={line} className="font-semibold text-[#0F172A] text-sm">{line}</div>
                  ))}
                </div>
              </a>
            ))}

            {/* Quick CTA */}
            <div className="bg-[#0F172A] rounded-2xl p-6 text-white mt-6">
              <h3 className="font-display font-bold text-lg mb-2">Urgence ?</h3>
              <p className="text-white/60 text-sm mb-4">
                Intervention rapide disponible pour les situations d&apos;urgence.
              </p>
              <a
                href="tel:+237699743283"
                className="btn-primary w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                Appel d&apos;urgence
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-8">
              <h3 className="font-display font-bold text-[#0F172A] text-xl mb-6">
                Envoyer un message
              </h3>

              {/* Success state */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-start gap-3 p-5 rounded-xl bg-green-50 border border-green-200 mb-6"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-green-800 text-sm">Message envoyé avec succès !</div>
                    <div className="text-green-700 text-sm">Notre équipe vous contactera dans les 24h.</div>
                  </div>
                </motion.div>
              )}

              {/* Error state */}
              {status === 'error' && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 mb-6">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-red-700 text-sm">{errorMsg}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label" htmlFor="nom">Nom complet *</label>
                    <input
                      id="nom"
                      name="nom"
                      type="text"
                      required
                      value={form.nom}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="entreprise">Entreprise</label>
                    <input
                      id="entreprise"
                      name="entreprise"
                      type="text"
                      value={form.entreprise}
                      onChange={handleChange}
                      placeholder="Nom de votre société"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label" htmlFor="telephone">Téléphone *</label>
                    <input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      required
                      value={form.telephone}
                      onChange={handleChange}
                      placeholder="+237 6XX XX XX XX"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="vous@exemple.com"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="service">Service souhaité</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Sélectionnez un service...</option>
                    {SERVICES_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label" htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre besoin, votre projet ou votre question..."
                    className="form-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  id="submit-contact"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Envoyer ma demande
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-center text-[#94A3B8] text-xs">
                  Vos données sont traitées de manière confidentielle et ne sont jamais partagées.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
