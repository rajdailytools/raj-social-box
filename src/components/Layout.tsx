import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MidnightBackground } from './MidnightBackground';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileBottomNav } from './MobileBottomNav';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F7FC] dark:bg-[#05070D] text-[#0F172A] dark:text-white transition-colors">
      <MidnightBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pb-24 md:pb-0">{children}</main>
        <Footer />
      </div>
      <MobileBottomNav />
    </div>
  );
};
