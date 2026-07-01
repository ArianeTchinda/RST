import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight, ArrowUp } from 'lucide-react';
import { FaFacebook, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const COLS = [
  {
    title: 'Sécurité Incendie',
    links: [
      { label: 'Détection incendie', path: '/services/securite-incendie' },
      { label: 'Extinction automatique', path: '/services/extinction-automatique' },
      { label: 'Extincteurs & RIA', path: '/services/extincteurs-ria' },
      { label: 'Formations incendie', path: '/formations' },
    ],
  },
  {
    title: 'Sécurité Électronique',
    links: [
      { label: 'Vidéosurveillance CCTV', path: '/services/videosurveillance' },
      { label: "Contrôle d'accès", path: '/services/controle-acces' },
      { label: 'Anti-intrusion', path: '/services/anti-intrusion' },
      { label: 'Électricité', path: '/services/electricite' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos de RST', path: '/a-propos' },
      { label: 'Nos réalisations', path: '/realisations' },
      { label: 'Blog & actualités', path: '/blog' },
      { label: 'Contactez-nous', path: '/contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{
      background: '#0F172A',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      position: 'relative',
    }}>
      {/* Red top line */}
      <div style={{
        height: 3,
        background: 'linear-gradient(90deg, transparent, #CC1E1E 30%, #CC1E1E 70%, transparent)',
      }} />

      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>

        {/* ── Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gap: '4rem',
          marginBottom: '3.5rem',
        }}
          className="footer-grid"
        >
          {/* Brand col */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' }}>
              <div style={{
                width: 46, height: 46, borderRadius: 10, overflow: 'hidden',
                background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.4)', flexShrink: 0,
              }}>
                <img src="/images/logo.jpg" alt="RST" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: '#fff', fontSize: '1.1rem', lineHeight: 1 }}>
                  <span style={{ color: '#E53E3E' }}>REA</span> Système
                </div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 3 }}>
                  Technology · Yaoundé
                </div>
              </div>
            </Link>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.83rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Cabinet expert en prévention des risques, sécurité incendie et protection électronique au Cameroun depuis 2010.
            </p>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem' }}>
              {[
                { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
                { icon: FaFacebook, href: '#', label: 'Facebook' },
                { icon: FaWhatsapp, href: 'https://wa.me/237699743283', label: 'WhatsApp' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(204,30,30,0.2)';
                    e.currentTarget.style.borderColor = 'rgba(204,30,30,0.4)';
                    e.currentTarget.style.color = '#FC8181';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                  }}
                >
                  <s.icon />
                </a>
              ))}
            </div>

            {/* Contact quick */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: Phone, text: '+237 699 74 32 83', href: 'tel:+237699743283' },
                { icon: Mail, text: 'contact@rst-cameroun.com', href: 'mailto:contact@rst-cameroun.com' },
                { icon: MapPin, text: 'Yaoundé, Cameroun', href: '#' },
              ].map((c, i) => (
                <a
                  key={i} href={c.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FC8181'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                >
                  <c.icon style={{ width: 13, height: 13, color: '#CC1E1E', flexShrink: 0 }} />
                  {c.text}
                </a>
              ))}
            </div>
          </div>

          {/* Nav cols */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }} className="footer-nav">
            {COLS.map(col => (
              <div key={col.title}>
                <h4 style={{
                  color: '#fff', fontFamily: 'var(--font-display)',
                  fontWeight: 700, fontSize: '0.85rem',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  marginBottom: '1rem',
                }}>
                  {col.title}
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {col.links.map(l => (
                    <li key={l.label}>
                      <Link
                        to={l.path}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#FC8181'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                      >
                        <ChevronRight style={{ width: 12, height: 12, flexShrink: 0 }} />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Partners */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '1.5rem 0',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '4rem', flexWrap: 'wrap',
          marginBottom: '1.5rem',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Partenaires & Clients
          </span>
          <img src="/images/partenaire-adc.png" alt="ADC" style={{ height: 32, objectFit: 'contain', opacity: 0.35, filter: 'grayscale(1)' }} />
          <img src="/images/partenaire-ird.png" alt="IRD" style={{ height: 32, objectFit: 'contain', opacity: 0.35, filter: 'grayscale(1)' }} />
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>
            © {year} REA Système Technology. Tous droits réservés.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/mentions-legales" style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', transition: 'color 0.2s' }}>Mentions légales</Link>
            <Link to="/confidentialite" style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', transition: 'color 0.2s' }}>Confidentialité</Link>
            <button
              onClick={scrollTop}
              style={{
                width: 34, height: 34, borderRadius: 8,
                background: 'rgba(204,30,30,0.2)', border: '1px solid rgba(204,30,30,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#E53E3E', cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(204,30,30,0.35)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(204,30,30,0.2)'}
              aria-label="Retour en haut"
            >
              <ArrowUp style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .footer-nav { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-nav { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
