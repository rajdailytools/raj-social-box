import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { LEGACY_CATEGORY_REDIRECTS } from './data/categories';
import { TOOLS } from './data/tools';
import { HomePage } from './pages/HomePage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { CountriesPage } from './pages/CountriesPage';
import { CountryDetailPage } from './pages/CountryDetailPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* Homepage & Directory Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/tools" element={<ToolsDirectoryPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/category/:slug" element={<CategoryDetailPage />} />

              {/* Legacy Category Slug Redirects (zero broken bookmarks) */}
              {Object.entries(LEGACY_CATEGORY_REDIRECTS).map(([oldSlug, target]) => (
                <Route
                  key={`legacy-${oldSlug}`}
                  path={`/category/${oldSlug}`}
                  element={<Navigate to={target} replace />}
                />
              ))}

              {/* Countries Hub & 10 International Country Routes */}
              <Route path="/countries" element={<CountriesPage />} />
              <Route path="/country/:slug" element={<CountryDetailPage />} />

              {/* Personal Saved Tools Route */}
              <Route path="/saved" element={<SavedToolsPage />} />

              {/* All 34 Published Direct Tool Routes */}
              {TOOLS.map((tool) => (
                <Route
                  key={tool.slug}
                  path={`/${tool.slug}`}
                  element={<ToolDetailPage tool={tool} />}
                />
              ))}

              {/* 5 Trust & Legal Pages */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />

              {/* 404 Catch-All (tools-only: no blog/article routes) */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
