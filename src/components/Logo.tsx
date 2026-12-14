import React from 'react';

interface EverytoolLogoProps {
  size?: number;
  className?: string;
}

export const EverytoolLogo: React.FC<EverytoolLogoProps> = ({ size = 32, className = '' }) => {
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
        <linearGradient id="et-logo-grad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7957E8" />
          <stop offset="100%" stopColor="#263653" />
        </linearGradient>
        <linearGradient id="et-teal-grad" x1="20" y1="16" x2="52" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#20C9C3" />
          <stop offset="100%" stopColor="#5EEAD4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#et-logo-grad)" />
      {/* Top-left modular document / grid block */}
      <rect x="13" y="13" width="16" height="16" rx="4.5" fill="#FFFFFF" />
      {/* Top-right turquoise precision dial / gear */}
      <circle cx="43" cy="21" r="8" fill="url(#et-teal-grad)" />
      <circle cx="43" cy="21" r="3" fill="#263653" />
      {/* Bottom-left lavender converter bar */}
      <rect x="13" y="35" width="16" height="16" rx="4.5" fill="#F3B7FF" />
      <path d="M17 43H25M22.5 40.5L25 43L22.5 45.5" stroke="#263653" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bottom-right coral action / spark tile */}
      <rect x="35" y="35" width="16" height="16" rx="4.5" fill="#FF718B" />
      <path d="M43 39V47M39 43H47" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
};
