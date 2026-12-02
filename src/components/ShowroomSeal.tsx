import React from 'react';

interface ShowroomSealProps {
  variant?: 'solid' | 'outline';
  className?: string;
  sizeClass?: string;
}

export const ShowroomSeal: React.FC<ShowroomSealProps> = ({
  variant = 'outline',
  className = '',
  sizeClass = 'w-28 h-28',
}) => {
  const borderClass =
    variant === 'solid'
      ? 'border-2 border-inverse-on-surface shadow-lg'
      : 'border border-inverse-on-surface/80';

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-full overflow-hidden bg-white flex items-center justify-center ${borderClass} ${className}`}
    >
      <img
        src="/assets/Monogram.jfif"
        alt="Kmaal Moters Monogram — Truth Is Our Worth"
        className="w-full h-full object-cover scale-[1.35]"
      />
    </div>
  );
};
