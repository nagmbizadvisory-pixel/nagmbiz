import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactPopup from './components/ContactPopup';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Grants from './pages/Grants';
import Loans from './pages/Loans';
import Technology from './pages/Technology';
import DigitalMarketing from './pages/DigitalMarketing';
import VisaAssistance from './pages/VisaAssistance';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const POPUP_SESSION_KEY = 'nagmbiz_enquiry_popup_shown';

function AppShell() {
  const location = useLocation();
  const [popupOpen, setPopupOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  const markSessionSeen = useCallback(() => {
    try {
      sessionStorage.setItem(POPUP_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const hasSeenInSession = useCallback(() => {
    try {
      return sessionStorage.getItem(POPUP_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }, []);

  // User-triggered open (via CTA buttons)
  const handleOpenConsultation = useCallback(
    (serviceName) => {
      if (serviceName) {
        setPreselectedService(serviceName);
      }
      setPopupOpen(true);
      markSessionSeen();
    },
    [markSessionSeen]
  );

  // Triggered once per session when homepage visitor scrolls beyond hero
  const handleHeroScrolledPast = useCallback(() => {
    if (!hasSeenInSession() && !popupOpen) {
      setPopupOpen(true);
      markSessionSeen();
    }
  }, [hasSeenInSession, popupOpen, markSessionSeen]);

  // Triggered once per session when visitor opens any non-home website page
  useEffect(() => {
    if (isLoading) return;
    if (location.pathname === '/') return;
    if (hasSeenInSession()) return;

    const timer = setTimeout(() => {
      if (!hasSeenInSession()) {
        setPopupOpen(true);
        markSessionSeen();
      }
    }, 650);

    return () => clearTimeout(timer);
  }, [location.pathname, isLoading, hasSeenInSession, markSessionSeen]);

  const handleClosePopup = useCallback(() => {
    setPopupOpen(false);
    markSessionSeen();
  }, [markSessionSeen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FC] text-[#02024A]">
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <ScrollToTop />
      <Navbar onOpenConsultation={handleOpenConsultation} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <Home
                    onOpenConsultation={handleOpenConsultation}
                    onHeroScrolledPast={handleHeroScrolledPast}
                  />
                }
              />
              <Route
                path="/about"
                element={<About onOpenConsultation={handleOpenConsultation} />}
              />
              <Route
                path="/services"
                element={<Services onOpenConsultation={handleOpenConsultation} />}
              />
              <Route
                path="/grants"
                element={<Grants onOpenConsultation={handleOpenConsultation} />}
              />
              <Route
                path="/loans"
                element={<Loans onOpenConsultation={handleOpenConsultation} />}
              />
              <Route
                path="/technology"
                element={
                  <Technology onOpenConsultation={handleOpenConsultation} />
                }
              />
              <Route
                path="/digital-marketing"
                element={
                  <DigitalMarketing
                    onOpenConsultation={handleOpenConsultation}
                  />
                }
              />
              <Route
                path="/visa-assistance"
                element={
                  <VisaAssistance onOpenConsultation={handleOpenConsultation} />
                }
              />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenConsultation={handleOpenConsultation} />
      <WhatsAppButton />

      <ContactPopup
        isOpen={popupOpen}
        onClose={handleClosePopup}
        preselectedService={preselectedService}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppShell />
    </MotionConfig>
  );
}
