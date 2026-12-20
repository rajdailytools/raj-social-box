import React, { useState } from 'react';
import type { CategoryDefinition } from '../data/categories';

interface CategoryOrbVisualProps {
  category: CategoryDefinition;
  size?: 'sm' | 'md' | 'card' | 'lg';
  active?: boolean;
  float?: boolean;
  floatDelay?: number;
}

const SIZE_MAP = {
  sm: 'w-16 h-16',
  md: 'w-[86px] h-[86px] sm:w-[98px] sm:h-[98px]',
  card: 'w-[88px] h-[88px] sm:w-[116px] sm:h-[116px]',
  lg: 'w-24 h-24 sm:w-32 sm:h-32',
};

const renderUniqueSvg = (variant: CategoryDefinition['orbVariant'], accent: string) => {
  switch (variant) {
    case 'facebook':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-fb-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3DA4FF" />
              <stop offset="100%" stopColor="#0C56D0" />
            </linearGradient>
          </defs>
          <rect x="26" y="24" width="48" height="52" rx="14" fill="url(#orb-fb-g)" />
          <path
            d="M55 76V52h8l1.2-9.5H55V37c0-2.7.8-4.5 4.7-4.5h5V24a62 62 0 0 0-7.2-.4c-7.2 0-12.1 4.4-12.1 12.4v6.5h-8.1V52h8.1v24H55Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <path
            d="M58 26c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V26h8.7Z"
            fill="#FF1744"
            transform="translate(-2.2, 1.8)"
            opacity="0.9"
          />
          <path
            d="M58 26c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V26h8.7Z"
            fill="#00E5FF"
            transform="translate(2.2, -1.6)"
            opacity="0.9"
          />
          <path
            d="M58 26c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V26h8.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'reels':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-reel-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9E00" />
              <stop offset="100%" stopColor="#FF1744" />
            </linearGradient>
          </defs>
          <rect x="26" y="16" width="48" height="68" rx="13" fill="url(#orb-reel-g)" />
          <polygon points="44,44 63,55 44,66" fill="#FFFFFF" />
        </svg>
      );

    case 'design':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect x="19" y="26" width="44" height="38" rx="10" fill="#111D3B" stroke="#5B7CFA" strokeWidth="2.4" />
          <rect x="37" y="36" width="44" height="38" rx="10" fill="#5B7CFA" />
          <circle cx="51" cy="49" r="5" fill="#00E5FF" />
        </svg>
      );

    case 'video':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect x="16" y="28" width="48" height="40" rx="10" fill="#FF1744" />
          <path d="M64 41l20-11v36l-20-11V41Z" fill="#FF6B00" />
          <circle cx="40" cy="48" r="11" fill="#05070D" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'scheduling':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="24" width="60" height="54" rx="12" fill="#111827" stroke="#FF6B00" strokeWidth="2.5" />
          <circle cx="71" cy="69" r="12" fill="#05070D" stroke="#00E5FF" strokeWidth="2.4" />
        </svg>
      );

    case 'seo':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-seo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#168BFF" />
            </linearGradient>
            <radialGradient id="orb-seo-lens" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#168BFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#050C1B" />
            </radialGradient>
          </defs>
          <circle cx="44" cy="43" r="24" fill="url(#orb-seo-lens)" stroke="url(#orb-seo-g)" strokeWidth="5.5" />
          <circle cx="44" cy="43" r="14" fill="none" stroke="#00E5FF" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.85" />
          <path d="M35 48l6-7 4 4 8-10" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="53" cy="35" r="2.8" fill="#00E5FF" />
          <rect x="61" y="57" width="24" height="9" rx="4.5" transform="rotate(45 61 57)" fill="url(#orb-seo-g)" />
          <circle cx="77" cy="24" r="3.5" fill="#FF6B00" opacity="0.9" />
        </svg>
      );

    case 'profile':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-pro-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9E00" />
              <stop offset="55%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#FF1744" />
            </linearGradient>
            <radialGradient id="orb-pro-bg" cx="50%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#261426" />
              <stop offset="100%" stopColor="#070A14" />
            </radialGradient>
          </defs>
          <rect x="19" y="17" width="62" height="66" rx="15" fill="url(#orb-pro-bg)" stroke="url(#orb-pro-g)" strokeWidth="2.8" />
          <circle cx="50" cy="40" r="12" fill="url(#orb-pro-g)" />
          <path d="M29 66c0-9.5 9.2-15.5 21-15.5s21 6 21 15.5" fill="url(#orb-pro-g)" />
          <rect x="34" y="72" width="32" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.88" />
          <circle cx="72" cy="28" r="6" fill="#00E5FF" />
          <path d="M69.5 28l1.8 1.8 3.4-3.6" stroke="#05070D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'marketing':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-mkt-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE57A" />
              <stop offset="55%" stopColor="#F5B400" />
              <stop offset="100%" stopColor="#FF6B00" />
            </linearGradient>
          </defs>
          <path d="M21 44l49-20v46L21 52V44Z" fill="url(#orb-mkt-g)" />
          <path d="M21 44l49-20v12L21 50V44Z" fill="#FFFFFF" fillOpacity="0.22" />
          <rect x="15" y="42" width="10" height="16" rx="4.5" fill="#FFFFFF" />
          <path d="M27 54l6 20h10l-5.5-18" fill="#F5B400" />
          <path d="M77 35c5.5 4.5 7 18.5 0 25" stroke="#00E5FF" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M84 29c7.5 6.5 9.5 29 0 38" stroke="#FFE16A" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.78" />
        </svg>
      );

    case 'productivity':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-prod-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00E6A8" />
              <stop offset="100%" stopColor="#00B8FF" />
            </linearGradient>
            <radialGradient id="orb-prod-bg" cx="40%" cy="25%" r="80%">
              <stop offset="0%" stopColor="#0B2D33" />
              <stop offset="100%" stopColor="#060E18" />
            </radialGradient>
          </defs>
          <rect x="21" y="17" width="58" height="66" rx="14" fill="url(#orb-prod-bg)" stroke="url(#orb-prod-g)" strokeWidth="2.8" />
          <path d="M32 36l5 5 11-11" stroke="#00E6A8" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="54" y="33.5" width="17" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.9" />
          <path d="M32 52l5 5 11-11" stroke="#00E5FF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="54" y="49.5" width="17" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.75" />
          <rect x="32" y="66" width="39" height="5.5" rx="2.75" fill="url(#orb-prod-g)" fillOpacity="0.82" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <circle cx="50" cy="50" r="24" fill={accent} />
        </svg>
      );
  }
};

export const CategoryOrbVisual: React.FC<CategoryOrbVisualProps> = ({
  category,
  size = 'md',
  active = false,
  float = false,
  floatDelay = 0,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const useImg = Boolean(category.image) && !imgFailed;
  const imgZoomClass =
    category.slug === 'reels-shorts-tools' || category.slug === 'social-media-productivity-tools'
      ? 'scale-[1.2] group-hover:scale-[1.26]'
      : 'scale-[1.06] group-hover:scale-[1.14]';

  return (
    <div
      className={`relative ${SIZE_MAP[size]} shrink-0 ${float ? 'rsb-orb-float' : ''}`}
      style={float ? { animationDelay: `${floatDelay}s` } : undefined}
    >
      {/* Ambient pulsing neon glow halo */}
      <div
        aria-hidden="true"
        className="rsb-ring-pulse absolute -inset-1.5 rounded-full pointer-events-none blur-md transition-opacity duration-300 opacity-65 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle, ${category.glowHex} 0%, transparent 72%)`,
        }}
      />

      {/* Outer Circular Border (Border #1) with subtle rotating specular light arc */}
      <div
        className="relative w-full h-full rounded-full p-[3.5px] transition-transform duration-300 group-hover:scale-[1.03]"
        style={{
          border: `1.5px solid ${active ? '#00E5FF' : `${category.accentHex}75`}`,
          boxShadow: active
            ? `0 0 26px ${category.glowHex}, 0 0 10px ${category.accentHex}`
            : `0 0 18px ${category.glowHex}`,
        }}
      >
        {/* Subtle rotating light reflection around outer ring */}
        <div
          aria-hidden="true"
          className="rsb-ring-reflect pointer-events-none absolute -inset-[1.5px] rounded-full opacity-70"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 275deg, ${category.accentHex} 320deg, #FFFFFF 345deg, transparent 360deg)`,
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1.5px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 1.5px))',
          }}
        />

        {/* Spaced Midnight Navy Gap separating the two circular borders */}
        <div className="relative w-full h-full rounded-full p-[2.5px] bg-[#071426] dark:bg-[#05070D]">
          {/* Inner Bright Circular Neon Border (Border #2) */}
          <div
            className="relative w-full h-full rounded-full p-[2px]"
            style={{
              background: `linear-gradient(135deg, ${category.accentHex} 0%, rgba(255,255,255,0.85) 38%, ${category.accentHex} 72%, #00E5FF 100%)`,
            }}
          >
            {/* Circularly cropped inner image/emblem */}
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#05070D] flex items-center justify-center">
              {useImg ? (
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgZoomClass}`}
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center p-2 transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle at 50% 38%, ${category.accentHex}38 0%, #071426 62%, #05070D 100%)`,
                  }}
                >
                  {renderUniqueSvg(category.orbVariant, category.accentHex)}
                </div>
              )}

              {/* Glossy dome specular reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-1 h-[34%] rounded-full"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 72%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
