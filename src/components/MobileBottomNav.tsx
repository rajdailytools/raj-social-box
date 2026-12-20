import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();
  const { bookmarks } = useAppContext();

  const items = [
    { label: 'Home', to: '/', icon: Home, active: pathname === '/' },
    { label: 'Tools', to: '/tools', icon: Wrench, active: pathname === '/tools' },
    {
      label: 'Categories',
      to: '/categories',
      icon: LayoutGrid,
      active: pathname === '/categories' || pathname.startsWith('/category/'),
    },
    {
      label: 'Countries',
      to: '/countries',
      icon: Globe,
      active: pathname === '/countries' || pathname.startsWith('/country/'),
    },
    {
      label: 'Saved',
      to: '/saved',
      icon: Bookmark,
      active: pathname === '/saved',
      count: bookmarks.length,
    },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-2 inset-x-3 z-40 pb-safe rounded-2xl bg-white/95 dark:bg-[#07101F]/92 backdrop-blur-xl border border-slate-200 dark:border-[#00E5FF]/30 shadow-[0_-4px_28px_rgba(0,0,0,0.35),0_0_20px_rgba(0,229,255,0.12)]"
    >
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`relative flex flex-col items-center justify-center h-full min-h-[44px] rounded-xl transition-all duration-200 active:scale-95 ${
                item.active
                  ? 'text-[#FF1744] dark:text-white bg-[#FF1744]/8 dark:bg-white/[0.06]'
                  : 'text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#00E5FF]'
              }`}
            >
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 w-8 h-1 rounded-full bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF] shadow-[0_0_12px_rgba(255,23,68,0.85)] transition-all duration-300"
                />
              )}
              <span className="relative transition-transform duration-200">
                <Icon className="w-5 h-5" strokeWidth={item.active ? 2.4 : 2} aria-hidden="true" />
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#FF1744] text-white text-[9px] font-bold inline-flex items-center justify-center tabular-nums shadow-[0_0_8px_rgba(255,23,68,0.6)]">
                    {item.count > 99 ? '99+' : item.count}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-semibold mt-1 tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
