import { useState } from 'react';
import { Tv } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  fallbackTitle = 'Écran LED VISTA DIGITAL',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#19142A] via-[#10101A] to-[#231026] p-6 text-center ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        />
        <Tv className="relative mb-2 h-8 w-8 text-[#E6007E]" aria-hidden="true" />
        <span className="relative text-sm font-medium text-white/85">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
