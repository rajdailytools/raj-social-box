import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm' }) => {
  const boxSize = size === 'lg' ? 'w-11 h-11 rounded-[14px]' : 'w-9 h-9 rounded-xl';
  const textSize = size === 'lg' ? 'text-2xl' : 'text-[1.15rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${boxSize} brand-gradient-bg inline-flex items-center justify-center shadow-[0_4px_12px_rgba(109,40,217,0.28)] shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'}
        >
          <rect x="4" y="6" width="28" height="24" rx="6" stroke="white" strokeWidth="2.4" fill="white" fillOpacity="0.14" />
          <circle cx="12.5" cy="18" r="3" fill="white" />
          <circle cx="23.5" cy="12.5" r="3" fill="#06B6D4" stroke="white" strokeWidth="1.2" />
          <circle cx="23.5" cy="23.5" r="3" fill="white" />
          <path d="M15.2 16.6L20.8 13.8M15.2 19.4L20.8 22.2" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#24143D] dark:text-white">Raj</span>
        <span className="bg-gradient-to-r from-[#6D28D9] to-[#EC4899] bg-clip-text text-transparent">
          SocialBox
        </span>
      </span>
    </span>
  );
};
