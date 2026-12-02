import { SITE_BRAND } from '../data/vistaData';

interface BrandLogoProps {
  showSubtitle?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Displays the official VISTA DIGITAL logo with its legacy bottom subtitle cropped
 * cleanly at row 58/90, optionally followed by "Affichage digital LED".
 */
export function BrandLogo({ showSubtitle = false, size = 'sm' }: BrandLogoProps) {
  const widthClass = size === 'md' ? 'w-44 sm:w-48' : 'w-36 sm:w-40';

  return (
    <div className="inline-flex flex-col items-start">
      <div className="inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
        <div className={`relative overflow-hidden aspect-[512/57] ${widthClass}`}>
          <img
            src={SITE_BRAND.logo}
            alt={SITE_BRAND.name}
            className="block h-auto w-full max-w-none"
          />
        </div>
      </div>
      {showSubtitle && (
        <span className="mt-2 text-xs font-medium tracking-wide text-slate-300">
          {SITE_BRAND.subtitle}
        </span>
      )}
    </div>
  );
}
