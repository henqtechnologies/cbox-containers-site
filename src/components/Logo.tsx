import React from 'react';
import logoOfficialSvg from '../assets/logos/nova-logo3.png';

interface LogoProps {
  className?: string;
  variant?: 'vertical' | 'horizontal';
  theme?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  theme = 'dark',
}) => {
  return (
    <div className={`flex items-center justify-center select-none group ${className}`}>
      <img
        src={logoOfficialSvg}
        alt="CBOX Containers Logo Oficial"
        className={`h-24 sm:h-36 w-auto max-h-44 object-contain transition-transform duration-200 group-hover:scale-105 ${theme === 'light' ? 'brightness-0 invert' : ''
          }`}
      />
    </div>
  );
};
