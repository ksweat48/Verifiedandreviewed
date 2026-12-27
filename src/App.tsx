import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import { AuthProvider } from './hooks/useAuth';
import { getSiteSettings, DEFAULT_SETTINGS } from './services/content';
import type { SiteSettings } from './types';
import Footer from './components/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const GetFeaturedPage = lazy(() => import('./pages/GetFeaturedPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="h-8 w-8 border-2 border-coral-400 border-t-transparent rounded-full animate-spin-slow" />
    </div>
  );
}

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <AuthProvider>
      <ScrollManager />
      {!isAdminRoute && <Navigation />}
      <div className={`flex flex-col ${isAdminRoute ? '' : 'min-h-screen bg-cream'}`}>
        <Suspense fallback={<PageLoader />}>
          <div key={location.pathname} className="page-transition">
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/reviews/:slug" element={<ArticlePage />} />
            <Route path="/category/:slug" element={<ReviewsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/get-featured" element={<GetFeaturedPage />} />
            <Route path="/order/:packageSlug" element={<OrderPage />} />
            <Route path="/order/confirmation/:orderId" element={<OrderConfirmationPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </Suspense>
        {!isAdminRoute && (
          <FooterWithSettings />
        )}
      </div>
    </AuthProvider>
  );
}

function FooterWithSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  useEffect(() => {
    getSiteSettings().then(setSettings).catch(() => {});
  }, []);
  return <Footer settings={settings} />;
}

export default App;
