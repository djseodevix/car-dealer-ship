import React from 'react';

interface DoubleRuleProps {
  variant?: 'light' | 'dark' | 'compact';
  className?: string;
}

export const DoubleRule: React.FC<DoubleRuleProps> = ({
  variant = 'light',
  className = '',
}) => {
  const bottomBarColor = variant === 'dark' ? 'bg-inverse-surface' : 'bg-on-surface';
  const bottomHeight = variant === 'compact' ? 'h-[3px] mt-[2px]' : 'h-[4px] mt-[3px]';

  return (
    <div className={`w-full ${className}`} aria-hidden="true">
      <div className="h-[2px] w-full bg-primary-container" />
      <div className={`w-full ${bottomBarColor} ${bottomHeight}`} />
    </div>
  );
};
