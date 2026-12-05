import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  size?: 'header' | 'footer';
}

export const LOGO_SRC = '/assets/aistudio/ChatGPT_Image_Dec_5__2026__01_34_05_PM_25ef46ba.webp';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'header',
}) => {
  const heightClass = size === 'footer' ? 'h-20 sm:h-24 w-auto' : 'h-12 sm:h-14 w-auto';

  if (variant === 'light') {
    return (
      <span
        className={`inline-flex items-center bg-white rounded-xl px-3 py-2 shrink-0 ${className}`}
      >
        <img
          src={LOGO_SRC}
          alt="Eclipse Adventures — Life Is a Safari, Let's Conquer It Together"
          className={`${heightClass} object-contain`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={LOGO_SRC}
        alt="Eclipse Adventures — Life Is a Safari, Let's Conquer It Together"
        className={`${heightClass} object-contain`}
      />
    </span>
  );
};
