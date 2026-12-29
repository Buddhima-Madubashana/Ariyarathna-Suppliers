import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent, type ProductCategoryId } from '../data/siteContent';

interface ProductCatalogProps {
  onSelectCategoryForQuote: (quoteLabel: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onSelectCategoryForQuote,
}) => {
  const categories = siteContent.productCategories;
  const [activeId, setActiveId] = useState<ProductCategoryId>(categories[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tablistRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    panelRefs.current.forEach((panelEl, idx) => {
      const category = categories[idx];
      if (!panelEl || !category) return;

      const handleBeforeMatch = () => {
        setActiveId(category.id);
      };

      panelEl.addEventListener('beforematch', handleBeforeMatch);
      cleanups.push(() => {
        panelEl.removeEventListener('beforematch', handleBeforeMatch);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [categories]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetCategory = categories[nextIndex];
      setActiveId(targetCategory.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleQuickJump = (categoryId: ProductCategoryId) => {
    setActiveId(categoryId);
    const targetEl = tablistRef.current;
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      if (rect.top < 80) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-24 border-b border-[#DCD7CD] bg-[#F8F7F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B45309]">
            Material Catalogue
          </p>
          <h2
            id="products-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1A1918]"
          >
            Materials, Aggregates &amp; Civil Supply
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#57534E] leading-[1.6]">
            Four specialized supply and contracting divisions dispatched directly
            from our Nawagamuwa yard in bagged quantities and bulk tipper loads.
          </p>
        </div>

        {/* Single-row scrollable architectural category ledger tablist */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Material and service categories"
          className="tablist-scroll mt-10 items-stretch border-b border-[#DCD7CD] scroll-mt-24"
        >
          {categories.map((category, index) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative shrink-0 whitespace-nowrap px-4 sm:px-6 py-4 min-h-[52px] text-left transition-colors cursor-pointer after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:transition-colors ${
                  isActive
                    ? 'text-[#1A1918] font-semibold after:bg-[#1E3F32]'
                    : 'text-[#57534E] font-medium hover:text-[#1A1918] after:bg-transparent hover:after:bg-[#DCD7CD]'
                }`}
              >
                <span
                  className={`font-mono text-xs mr-2.5 ${
                    isActive ? 'text-[#B45309]' : 'text-[#57534E]'
                  }`}
                >
                  {category.index}
                </span>
                <span className="text-sm sm:text-base">{category.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* All 4 panels share one grid cell with hidden="until-found" for native Find-in-Page */}
        <div className="grid grid-cols-1">
          {categories.map((category, index) => {
            const isInactive = category.id !== activeId;
            return (
              <div
                key={category.id}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                id={`panel-${category.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${category.id}`}
                tabIndex={0}
                hidden={isInactive ? ('until-found' as unknown as boolean) : false}
                className="col-start-1 row-start-1 focus:outline-none"
              >
                <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Editorial specifications and applications */}
                  <div className="lg:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B45309]">
                      CATEGORY {category.index} / 0{categories.length}
                    </p>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1A1918]">
                      {category.title}
                    </h3>
                    <p className="mt-4 text-base text-[#57534E] leading-[1.6]">
                      {category.description}
                    </p>

                    {/* 2-column key-value spec grid */}
                    <dl className="mt-8 border-t border-[#DCD7CD] grid grid-cols-1 sm:grid-cols-2">
                      {category.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-3.5 sm:pr-6 border-b border-[#DCD7CD]"
                        >
                          <dt className="text-xs uppercase tracking-[0.08em] text-[#57534E]">
                            {spec.label}
                          </dt>
                          <dd className="mt-1 font-mono text-sm font-medium text-[#1A1918]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Applications list */}
                    <div className="mt-8">
                      <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                        Primary Applications
                      </p>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {category.applications.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#1A1918] leading-[1.55]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 bg-[#1E3F32] shrink-0 mt-2"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectCategoryForQuote(category.quoteLabel)
                        }
                        className="inline-flex items-center justify-center gap-2.5 bg-[#1E3F32] hover:bg-[#163026] text-[#F8F7F4] rounded-[6px] px-6 py-3.5 text-sm font-medium min-h-[48px] transition-colors cursor-pointer"
                      >
                        <span>Request Quote — {category.shortTitle}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Hairline-framed 4:3 material photograph */}
                  <div className="lg:col-span-5">
                    <figure className="border border-[#DCD7CD] rounded-[6px] bg-[#EFECE6] p-2">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DCD7CD]/80 bg-[#DCD7CD]/40">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <figcaption className="mt-2 px-2 py-1.5 flex items-center justify-between gap-3 border-t border-[#DCD7CD]/70 font-mono text-xs text-[#57534E]">
                        <span>{category.imageCaption}</span>
                        <span className="shrink-0 text-[#B45309]">
                          FIG. {category.index}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact 4-row quick-jump overview index */}
        <div className="mt-14 pt-8 border-t border-[#DCD7CD]">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E] mb-4">
            Division Index — Quick Jump
          </p>
          <div className="border border-[#DCD7CD] rounded-[6px] divide-y divide-[#DCD7CD] bg-[#F8F7F4] overflow-hidden">
            {categories.map((category) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleQuickJump(category.id)}
                  className={`w-full text-left px-4 sm:px-5 py-3.5 min-h-[48px] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EFECE6] text-[#1A1918]'
                      : 'bg-[#F8F7F4] hover:bg-[#EFECE6]/60 text-[#1A1918]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isActive ? 'text-[#B45309] font-medium' : 'text-[#57534E]'
                      }`}
                    >
                      {category.index}
                    </span>
                    <span
                      className={`text-sm truncate ${
                        isActive ? 'font-semibold text-[#1A1918]' : 'font-medium text-[#1A1918]'
                      }`}
                    >
                      {category.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {category.specs[0] && (
                      <span className="hidden md:inline font-mono text-xs text-[#57534E]">
                        {category.specs[0].value}
                      </span>
                    )}
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-[#1E3F32] font-medium' : 'text-[#57534E]'
                      }`}
                    >
                      {isActive ? 'Active' : 'View →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
