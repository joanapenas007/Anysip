import React from 'react';
import { MediaAsset } from '../types/anysip';

interface AnysipLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'olive' | 'canvas' | 'lime' | 'blush';
  className?: string;
}

/**
 * Renders the user's exact "anysip" Pops Regular logo via crisp extracted alpha mask.
 */
export const AnysipLogo: React.FC<AnysipLogoProps> = ({
  size = 'md',
  variant = 'canvas',
  className = '',
}) => {
  const colorMap: Record<NonNullable<AnysipLogoProps['variant']>, string> = {
    canvas: '#faf3ec',
    olive: '#3a5615',
    lime: '#acc653',
    blush: '#eda6bf',
  };

  const sizeClass =
    size === 'xl'
      ? 'h-16 sm:h-20 md:h-28'
      : size === 'lg'
        ? 'h-10 md:h-12'
        : size === 'sm'
          ? 'h-6'
          : 'h-8';

  const maskUrl = "url('/assets/anysip-logo-mask.png')";

  return (
    <span
      role="img"
      aria-label="anysip"
      className={`inline-block aspect-[327/153] shrink-0 select-none ${sizeClass} ${className}`}
      style={{
        backgroundColor: colorMap[variant],
        WebkitMaskImage: maskUrl,
        maskImage: maskUrl,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
};

export const MotifVector: React.FC<{ motif: MediaAsset['motif']; className?: string }> = ({
  motif,
  className = 'w-10 h-10',
}) => {
  const stroke = '#3a5615';

  switch (motif) {
    case 'glass-tall':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="21" y="10" width="22" height="44" rx="8" stroke={stroke} strokeWidth="1.2" />
          <line x1="21" y1="24" x2="43" y2="24" stroke={stroke} strokeWidth="1" strokeDasharray="2 2" />
          <rect x="25" y="28" width="6" height="6" rx="2" stroke={stroke} strokeWidth="1" />
          <line x1="36" y1="7" x2="31" y2="34" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'glass-coupe':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 18H50C50 29 42 36 32 36C22 36 14 29 14 18Z" stroke={stroke} strokeWidth="1.2" />
          <line x1="32" y1="36" x2="32" y2="52" stroke={stroke} strokeWidth="1.2" />
          <line x1="22" y1="52" x2="42" y2="52" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M16 23H48" stroke="#acc653" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 34C14 21 23 14 35 14C35 26 27 34 14 34Z"
            fill="#acc653"
            fillOpacity="0.3"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path d="M12 36L28 20" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
};
