import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, MapPin, X } from 'lucide-react';
import {
  PARTNER_BRANDS,
  REALISATIONS,
  type CampaignRealisation,
} from '../data/vistaData';
import { MediaFrame } from './MediaFrame';

export function PortfolioSection() {
  const [activeRealisation, setActiveRealisation] =
    useState<CampaignRealisation | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveRealisation(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="realisations"
      className="relative border-t border-white/10 bg-[#0E0E17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trust Marquee Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF47A3]">
              Ils nous font confiance
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Réalisations &amp; campagnes diffusées
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Des marques leaders en Algérie choisissent nos écrans LED pour
            leurs lancements majeurs et prises de parole nationales.
          </p>
        </div>

        {/* Client Logo Marquee */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#13131E]/75 py-5">
          <div className="group flex overflow-hidden">
            <div className="animate-marquee-slow flex items-center gap-12 pr-12">
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex items-center gap-3 whitespace-nowrap opacity-70 transition-opacity duration-200 hover:opacity-100"
                >
                  <span className="font-display text-lg font-bold tracking-wide text-white">
                    {brand.name}
                  </span>
                  <span className="text-xs text-slate-400">
                    · {brand.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign Photo Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REALISATIONS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveRealisation(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="vista-glass group relative cursor-pointer overflow-hidden rounded-2xl text-left transition-colors duration-200 hover:border-[#E6007E]/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161624]">
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.brand}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B12]/95 via-[#0B0B12]/40 to-transparent"
                />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B0B12]/70 text-white opacity-85 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                    <span>{item.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin
                        className="h-3 w-3 text-[#FF47A3]"
                        aria-hidden="true"
                      />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {item.brand}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                    <span className="font-mono">{item.format}</span>
                    <span aria-hidden="true" className="text-[#E6007E]">
                      ·
                    </span>
                    <span className="font-medium text-white">
                      {item.impact}
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Selected Realisation */}
      {activeRealisation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="realisation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveRealisation(null)}
        >
          <div
            className="vista-glass relative w-full max-w-3xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveRealisation(null)}
              aria-label="Fermer l'aperçu de la campagne"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-[#0B0B12]/80 text-white transition-colors hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#13131E]">
              <MediaFrame
                src={activeRealisation.image}
                alt={activeRealisation.imageAlt}
                fallbackTitle={activeRealisation.brand}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="text-xs font-medium text-[#FF47A3]">
                {activeRealisation.sector} · {activeRealisation.location}
              </div>
              <h3
                id="realisation-modal-title"
                className="font-display mt-2 text-2xl font-bold text-white"
              >
                {activeRealisation.brand}
              </h3>
              <div className="mt-4 flex flex-wrap gap-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                <div>
                  <span className="block text-xs text-slate-400">
                    Format diffusé
                  </span>
                  <span className="font-mono font-medium text-white">
                    {activeRealisation.format}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    Portée mesurée
                  </span>
                  <span className="font-medium text-white">
                    {activeRealisation.impact}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
