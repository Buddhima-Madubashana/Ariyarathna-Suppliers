import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteContent, type ProductItem, type QuoteCategory } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface ProductsShowcaseProps {
  onQuoteProduct: (category: QuoteCategory) => void;
  onScrollToY?: (y: number) => void;
  reducedMotion?: boolean;
}

interface TiltCardProps {
  product: ProductItem;
  onQuoteProduct: (category: QuoteCategory) => void;
  reducedMotion: boolean;
  isDesktopHorizontal?: boolean;
}

const ProductCard: React.FC<TiltCardProps> = ({
  product,
  onQuoteProduct,
  reducedMotion,
  isDesktopHorizontal = false,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-ny * 4.5).toFixed(2);
    const ry = (nx * 5.5).toFixed(2);
    cardRef.current.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <article
      ref={cardRef}
      id={product.id}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`group rounded-[6px] overflow-hidden border border-[#141312]/16 bg-[#141312] text-[#F4F0E8] flex flex-col justify-between shadow-lg shadow-black/15 will-change-transform ${
        isDesktopHorizontal
          ? 'lg:w-[72vw] lg:max-w-[880px] lg:shrink-0 lg:flex-row'
          : ''
      }`}
    >
      {/* Product Image with Parallax Container */}
      <div
        className={`relative overflow-hidden bg-[#1E1C1A] ${
          isDesktopHorizontal
            ? 'aspect-[16/10] lg:aspect-auto lg:w-[52%] lg:min-h-[420px]'
            : 'aspect-[16/10] w-full'
        }`}
      >
        <img
          data-parallax-img
          src={product.image800}
          srcSet={`${product.image800} 800w, ${product.image1200} 1200w`}
          sizes="(max-width: 1023px) 100vw, 520px"
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          width={800}
          height={800}
          className="w-[114%] h-full -ml-[7%] max-w-none object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141312]/80 via-transparent to-[#141312]/25 lg:bg-gradient-to-r lg:from-transparent lg:to-[#141312]/45"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-[2px] bg-[#141312]/88 text-[#D9B98A] border border-[#D9B98A]/35">
            {product.index} / 04
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-[2px] bg-[#141312]/82 text-[#F4F0E8]/92">
            {product.accentLabel}
          </span>
        </div>
      </div>

      {/* Panel Body */}
      <div
        className={`p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 ${
          isDesktopHorizontal ? 'lg:w-[48%] lg:p-10' : ''
        }`}
      >
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2FA7A0]">
            Material Line {product.index}
          </span>
          <h3 className="mt-2 font-display-tight text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold uppercase text-[#F4F0E8]">
            {product.title}
          </h3>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F4F0E8]/80">
            {product.description}
          </p>
        </div>

        <div className="pt-5 border-t border-[#2E2B27] flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8A85]">
            Category: <span className="text-[#D9B98A]">{product.category}</span>
          </span>
          <button
            type="button"
            onClick={() => onQuoteProduct(product.category)}
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#2FA7A0] px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-[#141312] hover:bg-[#38b8b0] transition-colors cursor-pointer shrink-0"
          >
            <span>Quote this</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  onQuoteProduct,
  onScrollToY,
  reducedMotion = false,
}) => {
  const scrollRegionRef = useRef<HTMLDivElement | null>(null);
  const stickyViewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const horizontalSTRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackProgress, setTrackProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || !scrollRegionRef.current || !stickyViewportRef.current || !trackRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const region = scrollRegionRef.current!;
      const viewport = stickyViewportRef.current!;
      const track = trackRef.current!;

      const getMaxTranslate = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth + 48);

      const tween = gsap.to(track, {
        x: () => -getMaxTranslate(),
        ease: 'none',
        scrollTrigger: {
          trigger: region,
          start: 'top 80px',
          end: 'bottom bottom',
          scrub: 0.45,
          refreshPriority: -1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!self.isActive) return;
            setTrackProgress((prev) => (Math.abs(prev - self.progress) < 0.004 ? prev : self.progress));
            const idx = Math.min(
              siteContent.services.products.length - 1,
              Math.floor(self.progress * siteContent.services.products.length)
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });
      horizontalSTRef.current = tween.scrollTrigger ?? null;

      // Counter-parallax on inner product images along horizontal track
      const imgs = track.querySelectorAll<HTMLElement>('[data-parallax-img]');
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -5 },
          {
            xPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      horizontalSTRef.current = null;
      mm.revert();
    };
  }, [reducedMotion]);

  const scrollToProductIndex = (index: number) => {
    const viewport = stickyViewportRef.current;
    const track = trackRef.current;
    const st = horizontalSTRef.current;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (!reducedMotion && isDesktop && st && viewport && track) {
      const maxTranslate = Math.max(1, track.scrollWidth - viewport.clientWidth + 48);
      const cards = track.querySelectorAll<HTMLElement>('article');
      const cardEl = cards[index];
      const desiredOffset = cardEl ? cardEl.offsetLeft : 0;
      const progress = Math.max(0, Math.min(1, desiredOffset / maxTranslate));
      const targetY = st.start + (st.end - st.start) * progress;
      if (onScrollToY) {
        onScrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      return;
    }
    const target = document.getElementById(siteContent.services.products[index].id);
    if (target) {
      const targetY = window.scrollY + target.getBoundingClientRect().top - 84;
      if (onScrollToY) onScrollToY(targetY);
      else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain pt-20 sm:pt-28 lg:pt-32 pb-20 sm:pb-28"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 lg:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36] font-medium mb-3">
            {siteContent.services.eyebrow}
          </p>
          <h2
            id="products-heading"
            className="font-display-tight text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold uppercase text-[#141312]"
          >
            {siteContent.services.heading}
          </h2>
        </div>

        {/* Compact 4-item Service Summary architectural ledger */}
        <div
          aria-label="Service Summary"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#141312]/16 divide-y sm:divide-y-0 sm:divide-x divide-[#141312]/12 mb-14 lg:mb-16 bg-[#EAE3D5]/55"
        >
          {siteContent.services.summary.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-service-jump={idx}
              onClick={() => scrollToProductIndex(idx)}
              className="group p-5 sm:p-6 text-left flex flex-col justify-between gap-3 hover:bg-[#EAE3D5] transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-xs text-[#1C7570] font-semibold">
                    {item.index}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#8C8A85] group-hover:text-[#141312] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display-tight text-2xl font-bold uppercase text-[#141312]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4844]">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native CSS Sticky Outer Region for Zero-Overlap Horizontal Desktop Scroll */}
      <div
        ref={scrollRegionRef}
        className={`relative z-10 ${reducedMotion ? '' : 'lg:h-[310vh]'}`}
      >
        <div
          ref={stickyViewportRef}
          className={`mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 ${
            reducedMotion
              ? ''
              : 'lg:sticky lg:top-[84px] lg:overflow-hidden lg:py-4'
          }`}
        >
          {!reducedMotion && (
            <div className="hidden lg:flex items-center justify-between mb-6 pb-4 border-b border-[#141312]/14">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#52504C]">
                <span className="text-[#1C7570] font-bold">
                  0{activeIndex + 1} / 0{siteContent.services.products.length}
                </span>
                <span>·</span>
                <span>Scroll to explore all four core material &amp; service lines</span>
              </div>
              <div className="w-48 h-1.5 rounded-full bg-[#141312]/12 overflow-hidden">
                <div
                  className="h-full bg-[#1C7570] transition-[width] duration-75"
                  style={{ width: `${Math.max(12, Math.round(trackProgress * 100))}%` }}
                />
              </div>
            </div>
          )}

          <div
            ref={trackRef}
            className={`flex flex-col gap-8 ${
              reducedMotion
                ? 'lg:grid lg:grid-cols-2 lg:gap-10'
                : 'lg:flex-row lg:flex-nowrap lg:gap-8 lg:pr-12 will-change-transform'
            }`}
          >
            {siteContent.services.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuoteProduct={onQuoteProduct}
                reducedMotion={reducedMotion}
                isDesktopHorizontal={!reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
