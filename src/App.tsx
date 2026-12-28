import { useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type QuoteCategory } from './data/siteContent';
import { useMediaPreferences } from './hooks/useMediaPreferences';
import { useFrameSequence } from './hooks/useFrameSequence';
import { useLenisScroll } from './hooks/useLenisScroll';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MaterialTransition } from './components/MaterialTransition';
import { AboutTrust } from './components/AboutTrust';
import { FilterMediaShowcase } from './components/FilterMediaShowcase';
import { ProductsShowcase } from './components/ProductsShowcase';
import { DecorativeStonesSection } from './components/DecorativeStonesSection';
import { QuoteBuilder } from './components/QuoteBuilder';
import { VisitYard } from './components/VisitYard';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<QuoteCategory>('Filter Media');

  const { isMobile, disablePinnedMotion } = useMediaPreferences();
  const lenisRef = useLenisScroll(disablePinnedMotion);

  // Keep ScrollTrigger geometry synchronized after initial mount and fonts settle.
  // Do NOT depend on preloaderDone (Preloader is position:fixed and does not affect layout).
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready
        .then(() => {
          if (cancelled || window.scrollY > 2) return;
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [isMobile, disablePinnedMotion]);

  const {
    totalFrames,
    firstFrameReady,
    initialProgress,
    setFocus,
    getDecodedFrame,
    getNearestDecodedFrame,
    subscribeFrameReady,
  } = useFrameSequence({
    isMobile,
    disabled: disablePinnedMotion,
    desktopCount: 240,
    mobileCount: 120,
  });

  const scrollToY = useCallback(
    (y: number) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y, { duration: 0.9 });
      } else {
        window.scrollTo({ top: y, behavior: disablePinnedMotion ? 'auto' : 'smooth' });
      }
    },
    [disablePinnedMotion, lenisRef]
  );

  const handleJumpToQuote = useCallback(
    (category: QuoteCategory) => {
      setSelectedCategory(category);
      const quoteEl = document.getElementById('quote');
      if (!quoteEl) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(quoteEl, { offset: -72, duration: 1.05 });
      } else {
        quoteEl.scrollIntoView({ behavior: disablePinnedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [disablePinnedMotion, lenisRef]
  );

  return (
    <div className="min-h-screen bg-[#141312] text-[#F4F0E8]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader
        progress={initialProgress}
        ready={firstFrameReady && initialProgress >= 60}
        disabled={disablePinnedMotion}
      />

      <Navbar />

      <main id="main-content">
        <HeroSection
          onSelectCategory={setSelectedCategory}
          onScrollToY={scrollToY}
          isMobile={isMobile}
          disablePinnedMotion={disablePinnedMotion}
          totalFrames={totalFrames}
          setFocus={setFocus}
          getDecodedFrame={getDecodedFrame}
          getNearestDecodedFrame={getNearestDecodedFrame}
          subscribeFrameReady={subscribeFrameReady}
        />

        <MaterialTransition
          variant="sand-dissolve"
          from="dark"
          to="light"
          reducedMotion={disablePinnedMotion}
        />

        <AboutTrust reducedMotion={disablePinnedMotion} />

        <FilterMediaShowcase
          onQuoteFilterMedia={handleJumpToQuote}
          reducedMotion={disablePinnedMotion}
        />

        <MaterialTransition
          variant="water-wipe"
          from="dark"
          to="light"
          reducedMotion={disablePinnedMotion}
        />

        <ProductsShowcase
          onQuoteProduct={handleJumpToQuote}
          onScrollToY={scrollToY}
          reducedMotion={disablePinnedMotion}
        />

        <DecorativeStonesSection
          onQuoteStones={handleJumpToQuote}
          reducedMotion={disablePinnedMotion}
        />

        <MaterialTransition
          variant="quarry-cut"
          from="light"
          to="dark"
          reducedMotion={disablePinnedMotion}
        />

        <QuoteBuilder
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          reducedMotion={disablePinnedMotion}
        />

        <VisitYard reducedMotion={disablePinnedMotion} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
