import React from 'react';

interface ShowroomSealProps {
  variant?: 'solid' | 'outline';
  className?: string;
}

export const ShowroomSeal: React.FC<ShowroomSealProps> = ({
  variant = 'outline',
  className = '',
}) => {
  const borderClass =
    variant === 'solid'
      ? 'bg-on-surface border border-inverse-on-surface'
      : 'border border-inverse-on-surface/80';

  return (
    <div
      className={`w-28 h-28 shrink-0 rounded-full flex items-center justify-center text-center p-2 ${borderClass} ${className}`}
    >
      <span className="font-mono text-[10px] font-medium uppercase text-inverse-on-surface leading-tight tracking-[0.06em]">
        KM · TRUTH IS OUR WORTH
      </span>
    </div>
  );
};
