import React, { createContext, useContext, useEffect, useState } from 'react';
import { CountryDefinition, CountrySlug, getCountryBySlug } from '../data/countries';

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  selectedCountry: CountrySlug | 'all';
  selectedCountryData: CountryDefinition | null;
  setSelectedCountry: (country: CountrySlug | 'all') => void;
  rememberCountry: boolean;
  setRememberCountry: (remember: boolean) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const BOOKMARKS_KEY = 'rsb-bookmarked-tools';
const THEME_KEY = 'rsb-theme';
const COUNTRY_KEY = 'rsb-preferred-country';
const REMEMBER_COUNTRY_KEY = 'rsb-remember-country';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const [rememberCountry, setRememberCountryState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const raw = localStorage.getItem(REMEMBER_COUNTRY_KEY);
      return raw === null ? true : raw === 'true';
    } catch {
      return true;
    }
  });

  const [selectedCountry, setSelectedCountryState] = useState<CountrySlug | 'all'>(() => {
    if (typeof window === 'undefined') return 'all';
    try {
      const shouldRemember = localStorage.getItem(REMEMBER_COUNTRY_KEY);
      if (shouldRemember === 'false') return 'all';
      const saved = localStorage.getItem(COUNTRY_KEY);
      if (saved && getCountryBySlug(saved)) {
        return saved as CountrySlug;
      }
      return 'all';
    } catch {
      return 'all';
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(REMEMBER_COUNTRY_KEY, String(rememberCountry));
      if (!rememberCountry) {
        localStorage.removeItem(COUNTRY_KEY);
      } else if (selectedCountry !== 'all') {
        localStorage.setItem(COUNTRY_KEY, selectedCountry);
      } else {
        localStorage.removeItem(COUNTRY_KEY);
      }
    } catch {
      // ignore
    }
  }, [rememberCountry, selectedCountry]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isBookmarked = (slug: string) => bookmarks.includes(slug);

  const setSelectedCountry = (country: CountrySlug | 'all') => {
    setSelectedCountryState(country);
  };

  const setRememberCountry = (remember: boolean) => {
    setRememberCountryState(remember);
  };

  const selectedCountryData =
    selectedCountry === 'all' ? null : getCountryBySlug(selectedCountry) || null;

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        searchOpen,
        setSearchOpen,
        selectedCountry,
        selectedCountryData,
        setSelectedCountry,
        rememberCountry,
        setRememberCountry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
