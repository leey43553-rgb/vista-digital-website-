import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, X } from 'lucide-react';
import { NOS_ECRANS, type LedScreen } from '../data/vistaData';
import { MediaFrame } from './MediaFrame';

export function ScreensSection() {
  const [activeScreen, setActiveScreen] = useState<LedScreen | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveScreen(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="ecrans"
      className="relative border-t border-white/10 bg-[#0E0E17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF47A3]">
            Réseau digital DOOH
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Nos écrans LED stratégiques
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Des supports digitaux grand format haute luminosité conçus pour
            maximiser l&apos;impact visuel de vos campagnes.
          </p>
        </div>

        {/* Clean Photo-First Screen Cards with Hover Zoom & Lightbox */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {NOS_ECRANS.map((screen, idx) => (
            <motion.button
              key={screen.id}
              type="button"
              onClick={() => setActiveScreen(screen)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Agrandir la photo : ${screen.title}`}
              className="vista-glass group relative cursor-pointer overflow-hidden rounded-2xl text-left transition-colors duration-200 hover:border-[#E6007E]/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161624]">
                <MediaFrame
                  src={screen.image}
                  alt={screen.imageAlt}
                  fallbackTitle={screen.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B12]/90 via-[#0B0B12]/25 to-transparent"
                />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B0B12]/70 text-white opacity-85 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-mono text-xs font-medium text-[#FF47A3] tabular-nums">
                    {screen.tag}
                  </span>
                  <h3 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-white">
                    {screen.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="screen-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveScreen(null)}
        >
          <div
            className="vista-glass relative w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveScreen(null)}
              aria-label="Fermer l'aperçu de l'écran"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-[#0B0B12]/80 text-white transition-colors hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#13131E]">
              <MediaFrame
                src={activeScreen.image}
                alt={activeScreen.imageAlt}
                fallbackTitle={activeScreen.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <span className="font-mono text-xs font-medium text-[#FF47A3]">
                  {activeScreen.tag}
                </span>
                <h3
                  id="screen-modal-title"
                  className="font-display mt-1 text-2xl font-bold text-white"
                >
                  {activeScreen.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
