import React, { useState } from 'react';
import type { CategoryDefinition } from '../data/categories';

interface CategoryOrbVisualProps {
  category: CategoryDefinition;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

const SIZE_MAP = {
  sm: 'w-16 h-16',
  md: 'w-[86px] h-[86px] sm:w-[98px] sm:h-[98px]',
  lg: 'w-24 h-24 sm:w-28 sm:h-28',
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
          <rect x="26" y="24" width="48" height="52" rx="14" fill="none" stroke="#8BD0FF" strokeWidth="1.5" strokeOpacity="0.65" />
          <path
            d="M55 76V52h8l1.2-9.5H55V37c0-2.7.8-4.5 4.7-4.5h5V24a62 62 0 0 0-7.2-.4c-7.2 0-12.1 4.4-12.1 12.4v6.5h-8.1V52h8.1v24H55Z"
            fill="#FFFFFF"
          />
          <circle cx="76" cy="24" r="5" fill="#00E5FF" opacity="0.85" />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect x="22" y="18" width="56" height="64" rx="16" fill="#0A1628" stroke="#00E5FF" strokeWidth="2" strokeOpacity="0.7" />
          <path
            d="M58 29c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V29h8.7Z"
            fill="#FF1744"
            transform="translate(-2.2, 1.8)"
            opacity="0.9"
          />
          <path
            d="M58 29c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V29h8.7Z"
            fill="#00E5FF"
            transform="translate(2.2, -1.6)"
            opacity="0.9"
          />
          <path
            d="M58 29c1.2 6.8 6.4 11.4 13 12v8.4a21 21 0 0 1-12.6-4.2v18.4c0 9.8-8 17.8-17.8 17.8-9.9 0-17.9-8-17.9-17.8 0-9.6 7.6-17.4 17.1-17.8v9.1a8.8 8.8 0 0 0-8.1 8.7 8.8 8.8 0 0 0 17.6 0V29h8.7Z"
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
              <stop offset="55%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#FF1744" />
            </linearGradient>
          </defs>
          <rect x="26" y="16" width="48" height="68" rx="13" fill="url(#orb-reel-g)" />
          <rect x="26" y="16" width="48" height="68" rx="13" fill="none" stroke="#FFD08A" strokeWidth="1.6" strokeOpacity="0.6" />
          <path d="M26 32h48M36 16l8 16M52 16l8 16" stroke="#05070D" strokeOpacity="0.45" strokeWidth="3.2" />
          <polygon points="44,44 63,55 44,66" fill="#FFFFFF" />
          <rect x="34" y="74" width="32" height="3.2" rx="1.6" fill="#FFFFFF" fillOpacity="0.7" />
        </svg>
      );

    case 'design':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-des-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8AA5FF" />
              <stop offset="100%" stopColor="#3B53D6" />
            </linearGradient>
          </defs>
          <rect x="19" y="26" width="44" height="38" rx="10" fill="#111D3B" stroke="#5B7CFA" strokeWidth="2.4" />
          <rect x="37" y="36" width="44" height="38" rx="10" fill="url(#orb-des-g)" fillOpacity="0.92" />
          <circle cx="51" cy="49" r="5" fill="#00E5FF" />
          <path d="M41 68l10-11 8 7 11-12 7 16H41Z" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="77" cy="24" r="5" fill="#FF6B00" />
          <circle cx="24" cy="74" r="4" fill="#00E5FF" />
        </svg>
      );

    case 'video':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-vid-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF3B5C" />
              <stop offset="100%" stopColor="#B80D32" />
            </linearGradient>
          </defs>
          <rect x="16" y="28" width="48" height="40" rx="10" fill="url(#orb-vid-g)" />
          <path d="M64 41l20-11v36l-20-11V41Z" fill="#FF6B00" />
          <circle cx="40" cy="48" r="11" fill="#05070D" fillOpacity="0.55" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="40" cy="48" r="4.5" fill="#00E5FF" />
          <rect x="20" y="74" width="60" height="5" rx="2.5" fill="#1E293B" />
          <rect x="20" y="74" width="38" height="5" rx="2.5" fill="#00E5FF" />
        </svg>
      );

    case 'scheduling':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-cal-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9E00" />
              <stop offset="100%" stopColor="#FF4522" />
            </linearGradient>
          </defs>
          <rect x="20" y="24" width="60" height="54" rx="12" fill="#111827" stroke="#FF6B00" strokeWidth="2.5" />
          <path d="M20 38h60v-4a10 10 0 0 0-10-10H30a10 10 0 0 0-10 10v4Z" fill="url(#orb-cal-g)" />
          <rect x="34" y="17" width="6" height="14" rx="3" fill="#FFFFFF" />
          <rect x="60" y="17" width="6" height="14" rx="3" fill="#FFFFFF" />
          {[30, 44, 58].map((x) =>
            [48, 61].map((y) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="9" height="8" rx="2.5" fill={x === 44 && y === 48 ? '#00E5FF' : '#FFB070'} fillOpacity={x === 44 && y === 48 ? '1' : '0.8'} />
            ))
          )}
          <circle cx="71" cy="69" r="12" fill="#05070D" stroke="#00E5FF" strokeWidth="2.4" />
          <path d="M71 63v6.5l4.5 2.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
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
          </defs>
          <circle cx="44" cy="43" r="23" fill="#0A1B33" stroke="url(#orb-seo-g)" strokeWidth="5.5" />
          <circle cx="44" cy="43" r="13" fill="none" stroke="#00E5FF" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.85" />
          <path d="M36 47l5-6 4 4 7-9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="61" y="57" width="22" height="8.5" rx="4.25" transform="rotate(45 61 57)" fill="url(#orb-seo-g)" />
        </svg>
      );

    case 'profile':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-pro-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6B00" />
              <stop offset="100%" stopColor="#FF1744" />
            </linearGradient>
          </defs>
          <rect x="20" y="18" width="60" height="64" rx="14" fill="#131926" stroke="url(#orb-pro-g)" strokeWidth="2.5" />
          <circle cx="50" cy="40" r="11" fill="url(#orb-pro-g)" />
          <path d="M31 66c0-9 8.5-15 19-15s19 6 19 15" fill="url(#orb-pro-g)" />
          <rect x="34" y="72" width="32" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="72" cy="28" r="5" fill="#00E5FF" />
        </svg>
      );

    case 'marketing':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="orb-mkt-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE16A" />
              <stop offset="55%" stopColor="#F5B400" />
              <stop offset="100%" stopColor="#FF6B00" />
            </linearGradient>
          </defs>
          <path d="M24 44l46-18v42L24 52V44Z" fill="url(#orb-mkt-g)" />
          <rect x="18" y="42" width="10" height="16" rx="4" fill="#FFFFFF" />
          <path d="M28 54l6 19h9l-5-17" fill="#F5B400" opacity="0.9" />
          <path d="M77 36c5 4 7 18 0 24" stroke="#00E5FF" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M84 30c7 6 9 28 0 36" stroke="#FFE16A" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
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
          </defs>
          <rect x="22" y="18" width="56" height="64" rx="13" fill="#0B1926" stroke="url(#orb-prod-g)" strokeWidth="2.5" />
          <path d="M33 36l5 5 10-10" stroke="#00E6A8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="54" y="34" width="16" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M33 52l5 5 10-10" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="54" y="50" width="16" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="33" y="66" width="37" height="5" rx="2.5" fill="#00E6A8" fillOpacity="0.55" />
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
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const useImg = Boolean(category.image) && !imgFailed;

  return (
    <div
      className={`relative ${SIZE_MAP[size]} rounded-full p-[2.5px] transition-transform duration-300 ${
        active ? 'scale-105' : 'group-hover:scale-105'
      }`}
      style={{
        background: `linear-gradient(135deg, ${category.accentHex} 0%, #FFFFFF80 35%, ${category.accentHex} 70%, #00E5FF80 100%)`,
        boxShadow: active
          ? `0 0 28px ${category.glowHex}, 0 0 8px ${category.accentHex}`
          : `0 0 18px ${category.glowHex}`,
      }}
    >
      {/* Inner dark reflective sphere */}
      <div className="relative w-full h-full rounded-full overflow-hidden bg-[#05070D] flex items-center justify-center">
        {useImg ? (
          <img
            src={category.image}
            alt={category.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-105 transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center p-2"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${category.accentHex}2A 0%, #071426 60%, #05070D 100%)`,
            }}
          >
            {renderUniqueSvg(category.orbVariant, category.accentHex)}
          </div>
        )}

        {/* Glossy top-dome specular glass reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-1 h-[36%] rounded-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 70%, transparent 100%)',
          }}
        />
      </div>
    </div>
  );
};
