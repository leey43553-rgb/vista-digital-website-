import { motion } from 'motion/react';
import { MapPinned, Radio, UploadCloud } from 'lucide-react';
import { PROCESS_STEPS } from '../data/vistaData';

const STEP_ICONS = [MapPinned, UploadCloud, Radio];

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="relative border-t border-white/10 bg-[#0B0B12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF47A3]">
            Comment ça marche
          </p>
          <h2
            id="process-heading"
            className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Votre campagne LED en ligne en 3 étapes simples
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Un processus fluide de la sélection de vos emplacements jusqu&apos;à
            la diffusion certifiée sur grand écran.
          </p>
        </div>

        {/* 3-Step Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-[#E6007E]/50 via-[#7B2CBF]/50 to-white/10 lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? MapPinned;
              return (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col"
                >
                  {/* Step Node */}
                  <div className="relative z-10 mb-6 flex items-center gap-4">
                    <div className="vista-gradient flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_10px_30px_rgba(230,0,126,0.25)]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-semibold tracking-wider text-slate-400 tabular-nums">
                      Étape {step.step}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div className="vista-glass flex-1 rounded-2xl p-6">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
