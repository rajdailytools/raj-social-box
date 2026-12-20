import React from 'react';

const PARTICLES = [
  { top: '12%', left: '8%', size: 3, color: '#00E5FF', delay: '0s' },
  { top: '26%', left: '24%', size: 2, color: '#FF1744', delay: '1.8s' },
  { top: '18%', left: '72%', size: 3, color: '#00E5FF', delay: '0.9s' },
  { top: '42%', left: '91%', size: 2.5, color: '#FF6B00', delay: '2.6s' },
  { top: '58%', left: '14%', size: 2, color: '#168BFF', delay: '3.4s' },
  { top: '66%', left: '63%', size: 3, color: '#FF1744', delay: '1.2s' },
  { top: '79%', left: '34%', size: 2, color: '#00E5FF', delay: '4.1s' },
  { top: '86%', left: '82%', size: 2.5, color: '#FF6B00', delay: '2.1s' },
];

export const MidnightBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Light mode subtle clean atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_15%_0%,rgba(255,23,68,0.06),transparent_60%),radial-gradient(ellipse_65%_45%_at_88%_8%,rgba(0,229,255,0.08),transparent_60%)] dark:hidden" />

      {/* Dark mode Midnight Black + Deep Navy layered atmosphere */}
      <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#05070D] via-[#071426]/65 to-[#05070D]" />

      {/* Subtle technical grid */}
      <div className="hidden dark:block absolute inset-0 rsb-bg-grid opacity-70" />

      {/* Animated Electric Red light wave */}
      <div className="hidden dark:block absolute -top-32 -left-32 w-[80vw] h-[75vh] rsb-bg-wave-red blur-3xl" />

      {/* Animated Neon Cyan energy wave */}
      <div className="hidden dark:block absolute -top-24 -right-32 w-[78vw] h-[72vh] rsb-bg-wave-cyan blur-3xl" />

      {/* Soft Performance Orange glow near lower midsections (desktop only for mobile smoothness) */}
      <div className="hidden dark:md:block absolute top-[45%] left-[12%] w-[72vw] h-[60vh] rsb-bg-wave-orange blur-3xl" />

      {/* Moving diagonal neon streaks (desktop-optimized) */}
      <div className="hidden dark:md:block absolute top-[22%] -left-1/4 w-[65vw] h-[1px] rsb-streak opacity-55" />
      <div className="hidden dark:md:block absolute top-[54%] -left-1/4 w-[70vw] h-[1px] rsb-streak-red opacity-45" />
      <div className="hidden dark:md:block absolute top-[80%] -left-1/4 w-[60vw] h-[1px] rsb-streak opacity-35" />

      {/* Floating ambient light particles (desktop only for battery/mobile performance) */}
      <div className="hidden dark:md:block absolute inset-0">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full rsb-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
};
