import { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent } from './data/siteContent';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { CredentialsStrip } from './components/CredentialsStrip';
import { ProductCatalog } from './components/ProductCatalog';
import { SpecificationsSection } from './components/SpecificationsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { SiteFooter } from './components/SiteFooter';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => siteContent.productCategories[0].quoteLabel
  );
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const handleJumpToQuote = useCallback((categoryLabel?: string) => {
    if (categoryLabel) {
      setSelectedCategory(categoryLabel);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }

    focusTimerRef.current = window.setTimeout(
      () => {
        const nameInput = document.getElementById(
          'quote-name'
        ) as HTMLInputElement | null;
        nameInput?.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 50 : 450
    );
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#1A1918]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content">
        <HeroSection onRequestQuote={() => handleJumpToQuote()} />
        <CredentialsStrip />
        <ProductCatalog onSelectCategoryForQuote={handleJumpToQuote} />
        <SpecificationsSection onRequestSpecQuote={handleJumpToQuote} />
        <ReviewsSection />
        <ContactSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
