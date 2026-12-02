import { useState } from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { OFFICES, SITE_BRAND } from '../data/vistaData';

export function ContactSection() {
  const [activeOfficeId, setActiveOfficeId] = useState<string>(OFFICES[0].id);

  const activeOffice =
    OFFICES.find((office) => office.id === activeOfficeId) ?? OFFICES[0];

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0E0E17] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#E6007E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF47A3]">Contact</p>
          <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Nos bureaux à Alger à votre écoute
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Appelez directement nos équipes commerciales à Bouzareah ou à la
            SAFEX pour toute information sur notre réseau digital LED.
          </p>
        </div>

        {/* Contact Cards + Catalogue Note + Interactive Algiers Map */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: 2 Office Contact Cards + Catalogue Quote Note */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {OFFICES.map((office) => {
                const isSelected = activeOffice.id === office.id;
                return (
                  <div
                    key={office.id}
                    onClick={() => setActiveOfficeId(office.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveOfficeId(office.id);
                      }
                    }}
                    className={`vista-glass flex cursor-pointer flex-col justify-between rounded-2xl p-6 transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#E6007E]/60 bg-[#171728]/90'
                        : 'hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {office.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#FF47A3]">
                            {office.district}
                          </p>
                        </div>
                        <MapPin
                          className={`h-5 w-5 shrink-0 ${
                            isSelected ? 'text-[#E6007E]' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 text-sm text-slate-300">
                        {office.address}
                      </p>

                      <div className="mt-4 flex flex-col gap-2.5">
                        {office.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex min-h-[42px] items-center gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 font-mono text-sm font-medium text-white transition-colors hover:border-[#E6007E]/50 hover:bg-[#E6007E]/15 tabular-nums whitespace-nowrap"
                          >
                            <Phone
                              className="h-4 w-4 text-[#FF47A3] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{phone.display}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{office.hours}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Note redirecting to Catalogue for Quotes */}
            <div className="vista-glass flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Pour un devis, rendez-vous sur notre catalogue
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Consultez les disponibilités en temps réel et sélectionnez vos
                  faces LED directement en ligne.
                </p>
              </div>
              <a
                href={SITE_BRAND.catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vista-gradient inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(230,0,126,0.28)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Accéder au catalogue</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Algiers Map Card */}
          <div className="lg:col-span-5">
            <div
              aria-label="Carte de localisation des sièges VISTA DIGITAL à Alger"
              className="vista-glass relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              {/* Stylized Vector Grid Map of Algiers Bay */}
              <svg
                viewBox="0 0 400 220"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="algiersGrid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="400" height="220" fill="url(#algiersGrid)" />
                <path
                  d="M0 80 Q95 50 180 88 T395 62 L400 0 L0 0 Z"
                  fill="rgba(123, 44, 191, 0.14)"
                />
                <path
                  d="M0 80 Q95 50 180 88 T395 62"
                  fill="none"
                  stroke="rgba(230, 0, 126, 0.45)"
                  strokeWidth="1.5"
                />
                <path
                  d="M25 165 Q150 115 360 135"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
                <span className="font-medium text-white">
                  Plan d&apos;implantation · Alger
                </span>
                <span className="font-mono text-slate-400 tabular-nums">
                  {activeOffice.coordinatesLabel}
                </span>
              </div>

              <div className="relative z-10 my-8 h-32 w-full">
                {OFFICES.map((office) => {
                  const selected = office.id === activeOffice.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      onClick={() => setActiveOfficeId(office.id)}
                      style={{
                        left: `${office.mapPosition.x}%`,
                        top: `${office.mapPosition.y}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-transform duration-150 ${
                        selected
                          ? 'vista-gradient z-20 scale-105 text-white shadow-[0_0_20px_rgba(230,0,126,0.5)]'
                          : 'border border-white/20 bg-[#13131E]/90 text-slate-200 hover:border-white/40'
                      }`}
                    >
                      {office.id === 'bouzareah' ? 'Bouzareah' : 'SAFEX Alger'}
                    </button>
                  );
                })}
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                <span className="truncate">{activeOffice.address}</span>
                <span className="ml-3 shrink-0 font-mono text-[#FF47A3]">
                  Alger
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
