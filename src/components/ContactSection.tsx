import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  CAMPAIGN_TYPES,
  OFFICES,
  type LedScreen,
} from '../data/vistaData';

interface ContactSectionProps {
  selectedScreen: LedScreen | null;
  onClearSelectedScreen: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  campaignType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  campaignType?: string;
  message?: string;
}

export function ContactSection({
  selectedScreen,
  onClearSelectedScreen,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    campaignType: CAMPAIGN_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeOfficeId, setActiveOfficeId] = useState<string>(OFFICES[0].id);

  useEffect(() => {
    if (!selectedScreen) return;
    setSubmitted(false);
    setForm((prev) => ({
      ...prev,
      campaignType: 'Emplacement dédié / Écran spécifique',
      message: `Bonjour, je souhaite diffuser une campagne LED sur l'écran "${selectedScreen.name}" (${selectedScreen.city} — ${selectedScreen.dimensions}).`,
    }));
  }, [selectedScreen]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Veuillez renseigner votre nom ou entreprise.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Adresse email invalide (ex. nom@entreprise.dz).';
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Numéro de téléphone invalide (9 chiffres minimum).';
    }
    if (!form.campaignType) {
      nextErrors.campaignType = 'Sélectionnez un type de campagne.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        'Précisez votre besoin ou la durée souhaitée (10 caractères min.).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    onClearSelectedScreen();
    setForm({
      name: '',
      email: '',
      phone: '',
      campaignType: CAMPAIGN_TYPES[0],
      message: '',
    });
  };

  const activeOffice =
    OFFICES.find((office) => office.id === activeOfficeId) ?? OFFICES[0];

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0B0B12] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#E6007E]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF47A3]">
            Contact &amp; Devis rapide
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Lancez votre prochaine campagne LED
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Parlez-nous de vos objectifs de visibilité. Nos équipes basées à
            Alger vous répondent sous 24 heures ouvrées avec un plan média
            sur mesure.
          </p>
        </div>

        {/* Split Layout: Left Form / Right Offices + Interactive Map */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Side: Floating-Label Quote Form */}
          <div className="vista-glass rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <div className="vista-gradient flex h-14 w-14 items-center justify-center rounded-2xl text-white">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold text-white">
                  Demande de devis enregistrée
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-300">
                  Merci <span className="font-semibold text-white">{form.name}</span>.
                  Votre demande concernant{' '}
                  <span className="font-medium text-white">
                    {form.campaignType}
                  </span>{' '}
                  a bien été prise en compte. Un conseiller VISTA DIGITAL vous
                  contactera rapidement au{' '}
                  <span className="font-mono text-white">{form.phone}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {selectedScreen && (
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6007E]/40 bg-[#E6007E]/10 px-4 py-3 text-sm text-white">
                    <span>
                      Écran sélectionné :{' '}
                      <strong className="font-semibold">
                        {selectedScreen.name}
                      </strong>{' '}
                      ({selectedScreen.city})
                    </span>
                    <button
                      type="button"
                      onClick={onClearSelectedScreen}
                      className="cursor-pointer text-xs font-medium text-slate-300 underline hover:text-white whitespace-nowrap shrink-0"
                    >
                      Réinitialiser
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Nom ou Entreprise */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder=" "
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className="peer block w-full rounded-xl border border-white/15 bg-[#0B0B12]/70 px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition-colors focus:border-[#E6007E] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-name"
                        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF47A3]"
                      >
                        Nom ou Entreprise
                      </label>
                    </div>
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder=" "
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className="peer block w-full rounded-xl border border-white/15 bg-[#0B0B12]/70 px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition-colors focus:border-[#E6007E] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-email"
                        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF47A3]"
                      >
                        Email professionnel
                      </label>
                    </div>
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Téléphone */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder=" "
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'contact-phone-error' : undefined
                        }
                        className="peer block w-full rounded-xl border border-white/15 bg-[#0B0B12]/70 px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition-colors focus:border-[#E6007E] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-phone"
                        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF47A3]"
                      >
                        Téléphone
                      </label>
                    </div>
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Type de campagne */}
                  <div>
                    <div className="relative">
                      <select
                        id="contact-type"
                        name="campaignType"
                        value={form.campaignType}
                        onChange={(e) =>
                          setForm({ ...form, campaignType: e.target.value })
                        }
                        className="block w-full appearance-none rounded-xl border border-white/15 bg-[#0B0B12]/70 px-4 pb-2.5 pt-6 text-sm text-white transition-colors focus:border-[#E6007E] focus:outline-none"
                      >
                        {CAMPAIGN_TYPES.map((type) => (
                          <option
                            key={type}
                            value={type}
                            className="bg-[#13131E] text-white"
                          >
                            {type}
                          </option>
                        ))}
                      </select>
                      <label
                        htmlFor="contact-type"
                        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-[#FF47A3]"
                      >
                        Type de campagne
                      </label>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <div className="relative">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder=" "
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className="peer block w-full resize-none rounded-xl border border-white/15 bg-[#0B0B12]/70 px-4 pb-3 pt-7 text-sm text-white placeholder-transparent transition-colors focus:border-[#E6007E] focus:outline-none"
                    />
                    <label
                      htmlFor="contact-message"
                      className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FF47A3]"
                    >
                      Message (villes ciblées, durée, format vidéo...)
                    </label>
                  </div>
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="vista-gradient inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-[0_10px_30px_rgba(230,0,126,0.3)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Envoyer ma demande</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Offices + Interactive Algiers Map Placeholder */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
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
                  className={`vista-glass cursor-pointer rounded-2xl p-6 transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#E6007E]/60 bg-[#171728]/90'
                      : 'hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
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

                  <p className="mt-3 text-sm text-slate-300">{office.address}</p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {office.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-[#E6007E]/50 hover:bg-[#E6007E]/15 tabular-nums whitespace-nowrap shrink-0"
                      >
                        <Phone
                          className="h-3.5 w-3.5 text-[#FF47A3]"
                          aria-hidden="true"
                        />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              );
            })}

            {/* Embedded Interactive Map Placeholder */}
            <div
              aria-label="Carte de localisation des sièges VISTA DIGITAL à Alger"
              className="vista-glass relative flex min-h-[190px] flex-1 flex-col justify-between overflow-hidden rounded-2xl p-5"
            >
              {/* Stylized Vector Grid Map of Algiers Bay */}
              <svg
                viewBox="0 0 400 180"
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
                <rect width="400" height="180" fill="url(#algiersGrid)" />
                {/* Stylized Bay Coastline */}
                <path
                  d="M0 70 Q95 45 180 78 T395 55 L400 0 L0 0 Z"
                  fill="rgba(123, 44, 191, 0.14)"
                />
                <path
                  d="M0 70 Q95 45 180 78 T395 55"
                  fill="none"
                  stroke="rgba(230, 0, 126, 0.45)"
                  strokeWidth="1.5"
                />
                {/* Major Road Axes */}
                <path
                  d="M25 140 Q150 95 360 115"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Interactive Map Pins */}
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
                <span className="font-medium text-white">
                  Plan d&apos;implantation · Alger
                </span>
                <span className="font-mono text-slate-400 tabular-nums">
                  {activeOffice.coordinatesLabel}
                </span>
              </div>

              <div className="relative z-10 my-4 h-20 w-full">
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
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-transform duration-150 ${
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

              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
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
