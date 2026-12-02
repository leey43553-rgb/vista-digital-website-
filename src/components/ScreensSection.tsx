import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';
import { NOS_ECRANS, type LedScreen } from '../data/vistaData';
import { MediaFrame } from './MediaFrame';

interface ScreensSectionProps {
  onSelectScreen: (screen: LedScreen) => void;
}

const CITY_FILTERS = ['Tous', 'Alger', 'Oran', 'Constantine', 'Sétif'] as const;

export function ScreensSection({ onSelectScreen }: ScreensSectionProps) {
  const [activeCity, setActiveCity] =
    useState<(typeof CITY_FILTERS)[number]>('Tous');

  const filteredScreens = useMemo(() => {
    if (activeCity === 'Tous') return NOS_ECRANS;
    return NOS_ECRANS.filter((screen) => screen.city === activeCity);
  }, [activeCity]);

  return (
    <section
      id="ecrans"
      className="relative border-t border-white/10 bg-[#0E0E17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + City Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF47A3]">
              Réseau national DOOH
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nos écrans LED stratégiques
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Implantés sur les carrefours à fort trafic, façades emblématiques
              et axes rapides pour maximiser la portée de vos campagnes.
            </p>
          </div>

          {/* Interactive City Filter Control */}
          <div
            role="tablist"
            aria-label="Filtrer les écrans par ville"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#13131E] p-1 self-start lg:self-auto"
          >
            {CITY_FILTERS.map((city) => {
              const isSelected = activeCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCity(city)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'vista-gradient text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* LED Screens Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredScreens.map((screen, idx) => (
            <motion.article
              key={screen.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="vista-glass group flex flex-col overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#E6007E]/45"
            >
              {/* 4:3 Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161624]">
                <MediaFrame
                  src={screen.image}
                  alt={screen.imageAlt}
                  fallbackTitle={screen.name}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B12]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-medium text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#FF47A3]"
                      aria-hidden="true"
                    />
                    <span>{screen.city}</span>
                  </span>
                  <span className="font-mono text-slate-300 tabular-nums">
                    {screen.surface}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {screen.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {screen.location}
                  </p>

                  {/* Unboxed technical specs with typographic separators */}
                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-400">Dimensions</dt>
                      <dd className="mt-0.5 font-mono font-medium text-white tabular-nums">
                        {screen.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">Format</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {screen.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">Résolution</dt>
                      <dd className="mt-0.5 font-mono text-xs text-slate-300 tabular-nums">
                        {screen.pitch}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">Audience</dt>
                      <dd className="mt-0.5 text-xs font-medium text-slate-300 tabular-nums">
                        {screen.dailyTraffic}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectScreen(screen)}
                  className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:border-[#E6007E]/60 hover:bg-gradient-to-r hover:from-[#E6007E] hover:to-[#7B2CBF] whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Être diffusé ici</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
