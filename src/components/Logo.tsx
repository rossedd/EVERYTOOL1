import React from 'react';

interface ZyvoriaLogoProps {
  size?: number;
  className?: string;
}

export const ZyvoriaLogo: React.FC<ZyvoriaLogoProps> = ({ size = 32, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="zv-bg-grad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7652D6" />
          <stop offset="58%" stopColor="#4F63F3" />
          <stop offset="100%" stopColor="#397BFA" />
        </linearGradient>
        <linearGradient id="zv-ribbon-mid" x1="47" y1="17" x2="17" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="55%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFD166" />
        </linearGradient>
        <linearGradient id="zv-glow" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF75B5" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#43C6B7" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#zv-bg-grad)" />
      <rect width="64" height="64" rx="16" fill="url(#zv-glow)" />
      <rect x="16" y="15" width="32" height="9.2" rx="4.6" fill="#FFFFFF" />
      <rect x="16" y="39.8" width="32" height="9.2" rx="4.6" fill="#FFFFFF" />
      <path
        d="M43.4 19.6L20.6 44.4"
        stroke="url(#zv-ribbon-mid)"
        strokeWidth="9.2"
        strokeLinecap="round"
      />
      <circle cx="19.8" cy="19.6" r="2.7" fill="#EF75B5" />
      <circle cx="44.2" cy="44.4" r="2.7" fill="#43C6B7" />
    </svg>
  );
};
