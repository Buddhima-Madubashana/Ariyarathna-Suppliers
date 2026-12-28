import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { siteContent, type QuoteCategory } from '../data/siteContent';
import { EditorialReveal } from './EditorialReveal';

interface ProductsShowcaseProps {
  onQuoteProduct: (category: QuoteCategory) => void;
  onScrollToY?: (y: number) => void;
  reducedMotion?: boolean;
}

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  onQuoteProduct,
  onScrollToY,
  reducedMotion = false,
}) => {
  const scrollToProduct = (productId: string) => {
    const target = document.getElementById(productId);
    if (!target) return;
    const targetY = window.scrollY + target.getBoundingClientRect().top - 84;
    if (onScrollToY) {
      onScrollToY(targetY);
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative bg-[#F4F0E8] text-[#141312] mineral-grain py-28 sm:py-36 lg:py-44"
    >
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Oversized Editorial Statement Heading with one highlighted word */}
        <EditorialReveal reducedMotion={reducedMotion} as="header" className="max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8F6B36] font-medium mb-6 sm:mb-8">
            {siteContent.services.eyebrow}
          </p>
          <h2 id="products-heading" className="editorial-statement text-[#141312]">
            Materials Built for{' '}
            <span className="text-[#1C7570]">Every</span>{' '}
            Scale.
          </h2>
        </EditorialReveal>

        {/* Services as Clean Typographic Columns (no icon cards or boxed tiles) */}
        <div
          aria-label="Service Summary"
          className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12"
        >
          {siteContent.services.summary.map((item, idx) => {
            const productId = siteContent.services.products[idx]?.id ?? item.targetHref.replace('#', '');
            return (
              <EditorialReveal
                key={item.id}
                reducedMotion={reducedMotion}
                delayMs={idx * 65}
                className="border-t border-[#141312]/22 pt-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36] block mb-4">
                    {item.index}
                  </span>
                  <h3 className="font-display-tight text-3xl font-bold uppercase text-[#141312]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#464440]">
                    {item.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    data-service-jump={idx}
                    onClick={() => scrollToProduct(productId)}
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#141312] hover:text-[#1C7570] transition-colors cursor-pointer"
                  >
                    <span>Explore line</span>
                    <ArrowDownRight
                      className="w-4 h-4 text-[#1C7570] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Products: Large Photographs Paired with Type-Led Lists */}
        <div className="mt-24 sm:mt-32 lg:mt-36 border-t border-[#141312]/16 divide-y divide-[#141312]/16">
          {siteContent.services.products.map((product, idx) => {
            const imageOnRight = idx % 2 === 1;
            return (
              <article
                key={product.id}
                id={product.id}
                className="py-16 sm:py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
              >
                {/* Large Unobstructed Product Photograph */}
                <EditorialReveal
                  reducedMotion={reducedMotion}
                  className={`lg:col-span-7 ${imageOnRight ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <figure className="group overflow-hidden rounded-[4px] bg-[#EAE3D5]">
                    <div className="aspect-[16/10] sm:aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={product.image800}
                        srcSet={`${product.image800} 800w, ${product.image1200} 1200w`}
                        sizes="(max-width: 1023px) 100vw, 58vw"
                        alt={product.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width={1200}
                        height={750}
                        className="w-full h-full object-cover object-center transition-transform duration-700 motion-safe-only group-hover:scale-[1.025]"
                      />
                    </div>
                  </figure>
                </EditorialReveal>

                {/* Type-Led Editorial Column + Ruled List */}
                <EditorialReveal
                  reducedMotion={reducedMotion}
                  delayMs={80}
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    imageOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-[#8F6B36]">
                      <span>{product.index} / 04</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1C7570]">{product.accentLabel}</span>
                    </div>

                    <h3 className="mt-4 font-display-tight text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold uppercase text-[#141312]">
                      {product.title}
                    </h3>

                    <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3A3834]">
                      {product.description}
                    </p>

                    {/* Type-Led Ruled Supply List */}
                    <ul
                      aria-label={`${product.title} details`}
                      className="mt-8 border-y border-[#141312]/16 divide-y divide-[#141312]/12"
                    >
                      {product.highlights.map((detail) => (
                        <li
                          key={detail}
                          className="py-3.5 text-sm sm:text-[0.95rem] leading-snug text-[#141312] font-medium"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52504C]">
                      {product.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => onQuoteProduct(product.category)}
                      className="group inline-flex items-center gap-2.5 rounded-[4px] bg-[#141312] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-[#F4F0E8] hover:bg-[#1C7570] transition-colors cursor-pointer"
                    >
                      <span>Quote this</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#D9B98A] group-hover:text-[#F4F0E8] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </EditorialReveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
