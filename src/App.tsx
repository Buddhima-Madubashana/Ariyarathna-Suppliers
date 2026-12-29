import { useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type QuoteCategory } from './data/siteContent';
import { useMediaPreferences } from './hooks/useMediaPreferences';
import { useFrameSequence } from './hooks/useFrameSequence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CredentialsMarquee } from './components/CredentialsMarquee';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TrackRecord } from './components/TrackRecord';
import { OfferingsSection } from './components/OfferingsSection';
import { FilterMediaShowcase } from './components/FilterMediaShowcase';
import { OtherServicesSection } from './components/OtherServicesSection';
import { QuoteBuilder } from './components/QuoteBuilder';
import { VisitYard } from './components/VisitYard';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<QuoteCategory>('Filter Media');

  const { isMobile, disablePinnedMotion } = useMediaPreferences();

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
      window.scrollTo({ top: y, behavior: disablePinnedMotion ? 'auto' : 'smooth' });
    },
    [disablePinnedMotion]
  );

  const handleJumpToOrder = useCallback(
    (category: QuoteCategory) => {
      setSelectedCategory(category);
      const orderEl = document.getElementById('order');
      if (!orderEl) return;
      orderEl.scrollIntoView({
        behavior: disablePinnedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [disablePinnedMotion]
  );

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F4F6FA]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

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

        <CredentialsMarquee />

        <WhyChooseUs reducedMotion={disablePinnedMotion} />

        <TrackRecord
          onOrderClick={() => handleJumpToOrder('Filter Media')}
          reducedMotion={disablePinnedMotion}
        />

        <OfferingsSection onOrderCategory={handleJumpToOrder} />

        <FilterMediaShowcase
          onQuoteFilterMedia={handleJumpToOrder}
          reducedMotion={disablePinnedMotion}
        />

        <OtherServicesSection onSelectService={handleJumpToOrder} />

        <QuoteBuilder
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <VisitYard />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
