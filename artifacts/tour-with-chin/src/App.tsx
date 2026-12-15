import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingWhatsapp, Footer, Intro, Nav, ScrollProgress } from '@/components/site/Shell';
import { lenisRef } from '@/lib/motion';
import { prefersReducedMotion } from '@/lib/site';

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Tours = lazy(() => import('@/pages/Tours'));
const TourDetail = lazy(() => import('@/pages/TourDetail'));
const Destinations = lazy(() => import('@/pages/Destinations'));
const DestinationDetail = lazy(() => import('@/pages/DestinationDetail'));
const Planner = lazy(() => import('@/pages/Planner'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Reviews = lazy(() => import('@/pages/Reviews'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function PageSkeleton() {
  return (
    <div className="min-h-[100dvh] bg-charcoal">
      <div className="mx-auto max-w-[1600px] px-5 pt-48 md:px-10">
        <div className="h-3 w-40 animate-pulse bg-sand/10" />
        <div className="mt-8 h-24 w-3/4 animate-pulse bg-sand/10" />
        <div className="mt-4 h-24 w-1/2 animate-pulse bg-sand/10" />
      </div>
    </div>
  );
}

function Shell() {
  const location = useLocation();
  const [intro, setIntro] = useState(() => {
    try { return location.pathname === '/' && !sessionStorage.getItem('twc-intro') && !prefersReducedMotion(); } catch { return false; }
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location.pathname]);

  const endIntro = () => {
    try { sessionStorage.setItem('twc-intro', '1'); } catch { /* ignore */ }
    setIntro(false);
  };

  return (
    <div className="grain">
      <AnimatePresence>{intro && <Intro onDone={endIntro} />}</AnimatePresence>
      <ScrollProgress />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ember focus:px-4 focus:py-2 focus:text-soft">Skip to content</a>
      <Nav />
      <AnimatePresence mode="wait">
        <motion.main id="main" key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <Suspense fallback={<PageSkeleton />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/tours" element={<Tours />} />
              <Route path="/tours/:slug" element={<TourDetail />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:slug" element={<DestinationDetail />} />
              <Route path="/plan-your-trip" element={<Planner />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
