import { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { SITE_BRAND } from '../data/vistaData';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Pourquoi le LED', href: '#pourquoi-led' },
  { label: 'Nos écrans', href: '#ecrans' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        isScrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#0B0B12]/88 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#accueil"
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label="VISTA DIGITAL — Retour à l'accueil"
        >
          <BrandLogo size="sm" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-200 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#E6007E] after:to-[#7B2CBF] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Catalogue CTA + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_BRAND.catalogueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vista-gradient inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(230,0,126,0.28)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
          >
            <span className="hidden md:inline">
              Voir nos panneaux &amp; disponibilités
            </span>
            <span className="md:hidden">Nos panneaux</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#0B0B12]/98 px-4 pb-6 pt-4 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={SITE_BRAND.catalogueUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="vista-gradient mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white"
          >
            <span>Voir nos panneaux &amp; disponibilités</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
