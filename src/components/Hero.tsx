import { motion } from 'motion/react';
import { ExternalLink, MonitorPlay } from 'lucide-react';
import { HERO_MEDIA, HERO_TICKER_ITEMS, SITE_BRAND } from '../data/vistaData';

interface HeroProps {
  onExploreScreensClick: () => void;
}

export function Hero({ onExploreScreensClick }: HeroProps) {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden pt-20"
    >
      {/* Full-bleed Dusk LED Billboard Visual + Measured Contrast Scrim */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B12]/95 via-[#0B0B12]/78 to-[#0B0B12]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B12] via-transparent to-[#0B0B12]/55"
        />
        {/* Subtle ambient magenta/purple optical glow */}
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#E6007E]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute right-10 top-1/4 h-80 w-80 rounded-full bg-[#7B2CBF]/20 blur-[120px]"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium tracking-wide text-slate-300">
            <span>{SITE_BRAND.name}</span>
            <span className="mx-2 text-[#E6007E]" aria-hidden="true">
              ·
            </span>
            <span>{SITE_BRAND.subtitle}</span>
            <span className="mx-2 text-[#E6007E]" aria-hidden="true">
              ·
            </span>
            <span className="text-white">{SITE_BRAND.tagline}</span>
          </p>

          <h1
            className="font-display text-balance font-extrabold tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)',
              lineHeight: 1.06,
            }}
          >
            Faites briller{' '}
            <span className="vista-gradient-text">votre marque.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {SITE_BRAND.positioning} Touchez des millions d&apos;automobilistes
            et de piétons chaque jour sur nos écrans LED géants à Alger et dans
            les grandes villes du pays.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={SITE_BRAND.catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vista-gradient inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-[0_10px_35px_rgba(230,0,126,0.35)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Voir nos panneaux &amp; disponibilités</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onExploreScreensClick}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border border-white/20 bg-white/8 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/14 whitespace-nowrap shrink-0"
            >
              <MonitorPlay className="h-4 w-4 text-[#E6007E]" aria-hidden="true" />
              <span>Voir nos écrans</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom LED Ticker Strip */}
      <div className="relative z-10 border-y border-white/10 bg-[#0B0B12]/80 backdrop-blur-md">
        <div className="group flex overflow-hidden py-3">
          <div className="animate-marquee flex items-center gap-8 pr-8">
            {[...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-medium tracking-wider text-slate-300 sm:text-sm"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#E6007E]">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
