import { Flame, MapPin, Phone, Mail, Clock, Facebook, Linkedin, Instagram } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV } from "../../lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-20 pb-8">
      <div className="container-wide grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center group">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-red font-display text-base font-black text-white shadow-red">RST</span>
              <span className="text-sm font-bold leading-tight text-white">REA Système<br />Technology</span>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 leading-relaxed">
            Cabinet d'étude spécialisé dans la prévention des catastrophes, la sécurité incendie et électronique au Cameroun.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Linkedin, Instagram].map((I, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-md border border-white/15 hover:bg-brand-red hover:border-brand-red transition-colors">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Navigation" links={NAV.map((n) => ({ label: n.label, href: n.href }))} />
        <FooterCol
          title="Services"
          links={[
            { label: "Sécurité incendie", href: "/services/securite-incendie" },
            { label: "Extinction automatique", href: "/services/extinction-automatique" },
            { label: "Vidéosurveillance", href: "/services/videosurveillance" },
            { label: "Contrôle d'accès", href: "/services/controle-acces" },
            { label: "Électricité", href: "/services/electricite" },
            { label: "Formation", href: "/formations" },
          ]}
        />
        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> Yaoundé – Cameroun</li>
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> +237 699 74 32 83</li>
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> +237 686 67 74 86</li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> contact@rst-cameroun.com</li>
            <li className="flex items-start gap-3"><Clock className="h-4 w-4 mt-0.5 text-brand-red shrink-0" /> Lun-Sam · 08h-18h</li>
          </ul>
        </div>
      </div>

      <div className="container-wide mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
        <div>© {new Date().getFullYear()} REA Système Technology. Tous droits réservés.</div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white">Mentions légales</a>
          <a href="#" className="hover:text-white">Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-display font-bold text-sm uppercase tracking-wider">{title}</h4>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.href} className="text-sm text-white/70 hover:text-brand-red transition-colors">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
