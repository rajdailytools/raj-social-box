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
import { GuidesDirectoryPage } from './pages/GuidesDirectoryPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { AboutFounderPage } from './pages/AboutFounderPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { InstagramVideoDownloaderPage } from './pages/InstagramVideoDownloaderPage';
import { InstagramNameUsernameGeneratorPage } from './pages/InstagramNameUsernameGeneratorPage';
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

              {/* Guides Hub & Individual Guide Routes */}
              <Route path="/guides" element={<GuidesDirectoryPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />

              {/* Personal Saved Tools Route */}
              <Route path="/saved" element={<SavedToolsPage />} />

              {/* Dedicated Instagram Video Downloader Route */}
              <Route path="/instagram-video-downloader" element={<InstagramVideoDownloaderPage />} />

              {/* Dedicated Instagram Name & Username Generator Route */}
              <Route
                path="/instagram-name-username-generator"
                element={<InstagramNameUsernameGeneratorPage />}
              />

              {/* All Published Direct Tool Routes */}
              {TOOLS.filter(
                (tool) =>
                  tool.slug !== 'instagram-video-downloader' &&
                  tool.slug !== 'instagram-name-username-generator'
              ).map((tool) => (
                <Route
                  key={tool.slug}
                  path={`/${tool.slug}`}
                  element={<ToolDetailPage tool={tool} />}
                />
              ))}

              {/* Founder, About, Contact & Legal Pages */}
              <Route path="/about-founder" element={<AboutFounderPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />

              {/* 404 Catch-All */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
