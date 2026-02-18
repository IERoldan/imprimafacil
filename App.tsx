
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import Features from './components/Features';
import Services from './components/Services';
import Coverage from './components/Coverage';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AIChatSupport from './components/AIChatSupport';
import CookieConsent from './components/CookieConsent';
import PrivacidadPage from './pages/Privacidad';
import TerminosPage from './pages/Terminos';
import { initConsentOnLoad } from './services/cookieConsent';

const HomePage: React.FC = () => (
  <>
    <Hero />
    <LogoCloud />
    <Features />
    <Services />
    <Coverage />
    <Testimonials />
  </>
);

// Scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    initConsentOnLoad();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacidad" element={<PrivacidadPage />} />
          <Route path="/terminos" element={<TerminosPage />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating AI Support Toggle */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-brand-red text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-brand-red-dark transition-all transform hover:scale-110 z-50"
        title="Asistente AI"
      >
        <span className="material-symbols-outlined text-3xl">
          {isChatOpen ? 'close' : 'smart_toy'}
        </span>
      </button>

      {isChatOpen && (
        <AIChatSupport onClose={() => setIsChatOpen(false)} />
      )}

      <CookieConsent />
    </div>
  );
};

export default App;
