import { motion } from 'motion/react';
import { ExternalLink, FileText, Monitor } from 'lucide-react';
import { SITE_BRAND } from '../data/vistaData';

export function CatalogueCtaSection() {
  return (
    <section
      aria-labelledby="catalogue-cta-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B0B12] py-20 sm:py-24"
    >
      {/* Ambient LED gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E6007E]/12 via-[#7B2CBF]/14 to-[#E6007E]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6007E]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="vista-glass rounded-3xl p-8 text-center sm:p-12 lg:p-16"
        >
          <p className="text-sm font-medium text-[#FF47A3]">
            Catalogue en ligne VISTA DIGITAL
          </p>

          <h2
            id="catalogue-cta-heading"
            className="font-display text-balance mx-auto mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Consultez nos panneaux LED et leur disponibilité en temps réel
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Une campagne en tête ? Choisissez vos faces et envoyez votre
            demande de devis directement depuis notre catalogue.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_BRAND.catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vista-gradient inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-[0_10px_35px_rgba(230,0,126,0.35)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Consulter les panneaux</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SITE_BRAND.catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/20 bg-white/8 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/14 whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-[#FF47A3] shrink-0" aria-hidden="true" />
              <span>Envoyer une demande de devis</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
