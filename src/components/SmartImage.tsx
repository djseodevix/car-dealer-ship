import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkSurface?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  darkSurface = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center ${
          darkSurface
            ? 'bg-inverse-surface text-inverse-on-surface'
            : 'bg-surface-container-high text-on-surface'
        }`}
        role="img"
        aria-label={alt}
      >
        <Car className="w-8 h-8 text-primary-container opacity-80" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
};
