import {
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { OFFICES, SITE_BRAND } from '../data/vistaData';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Pourquoi le LED', href: '#pourquoi-led' },
  { label: 'Nos écrans', href: '#ecrans' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080D] py-14 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#accueil"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="VISTA DIGITAL — Retour en haut"
            >
              <BrandLogo showSubtitle size="md" />
            </a>
            <p className="mt-4 text-sm font-semibold text-[#FF47A3]">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_BRAND.positioning} Régie spécialisée exclusivement dans
              l&apos;affichage publicitaire digital LED.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VISTA DIGITAL sur LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#E6007E]/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VISTA DIGITAL sur Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#E6007E]/50 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VISTA DIGITAL sur Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#E6007E]/50 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_BRAND.email}`}
                aria-label={`Contacter ${SITE_BRAND.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#E6007E]/50 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE_BRAND.catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#FF47A3] transition-colors hover:text-white"
                >
                  <span>Catalogue &amp; devis</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Offices Summary */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Nos sièges à Alger
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              {OFFICES.map((office) => (
                <li key={office.id}>
                  <div className="font-medium text-white">{office.title}</div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate-400 tabular-nums">
                    {office.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="transition-colors hover:text-[#FF47A3]"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© Vista Digital. Tous droits réservés.</p>
          <p className="font-mono text-slate-500">{SITE_BRAND.domain}</p>
        </div>
      </div>
    </footer>
  );
}
