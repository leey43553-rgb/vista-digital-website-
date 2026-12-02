import { motion } from 'motion/react';
import {
  BarChart3,
  Clock,
  Film,
  MapPin,
  RefreshCw,
  SunMedium,
} from 'lucide-react';
import { LED_ADVANTAGES } from '../data/vistaData';

const ADVANTAGE_ICONS = [
  SunMedium,
  Film,
  RefreshCw,
  Clock,
  MapPin,
  BarChart3,
];

export function WhyLedSection() {
  return (
    <section
      id="pourquoi-led"
      className="relative overflow-hidden bg-[#0B0B12] py-20 sm:py-28"
    >
      {/* Ambient gradient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#7B2CBF]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF47A3]">
            Pourquoi l&apos;affichage digital LED
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Une visibilité dynamique conçue pour capter l&apos;attention urbaine
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Fini les supports figés. L&apos;affichage digital LED offre une
            souplesse opérationnelle totale et une présence lumineuse inégalée
            sur les artères stratégiques d&apos;Algérie.
          </p>
        </div>

        {/* Asymmetric 4-column Bento Grid (2-1-1 / 1-1-2) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {LED_ADVANTAGES.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx] ?? SunMedium;
            const spanClass = item.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`vista-glass group flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 hover:border-[#E6007E]/40 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-medium text-slate-400 tabular-nums">
                      {item.number}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-[#FF47A3] transition-colors group-hover:bg-[#E6007E]/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-slate-400">
                  {item.highlight}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
