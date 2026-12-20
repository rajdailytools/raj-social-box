import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm' }) => {
  const iconSize = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'lg' ? 'text-2xl' : 'text-[1.18rem]';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconSize} relative inline-flex items-center justify-center rounded-xl shrink-0 shadow-[0_0_20px_rgba(255,23,68,0.45)]`}
        style={{
          background: 'linear-gradient(135deg, #FF1744 0%, #EF233C 55%, #FF6B00 100%)',
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={size === 'lg' ? 'w-7 h-7' : 'w-6 h-6'}
        >
          {/* Connected creator network frame */}
          <path
            d="M11 8.5L27.5 18L11 27.5V8.5Z"
            fill="white"
            fillOpacity="0.96"
            stroke="white"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Subtle cyan network node accents */}
          <circle cx="9" cy="11" r="2.1" fill="#00E5FF" />
          <circle cx="9" cy="25" r="2.1" fill="#00E5FF" />
          <circle cx="28" cy="18" r="2" fill="#FFFFFF" />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#0F172A] dark:text-white">RajSocial</span>
        <span className="bg-gradient-to-r from-[#FF1744] to-[#FF6B00] bg-clip-text text-transparent">
          Box
        </span>
      </span>
    </span>
  );
};
