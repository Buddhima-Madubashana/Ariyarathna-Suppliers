import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export const ReviewsSection: React.FC = () => {
  const { company, reviews } = siteContent;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-24 border-b border-[#DCD7CD] bg-[#F8F7F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B45309]">
              Client Feedback
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1A1918]"
            >
              Verified Google Reviews
            </h2>
          </div>

          <div className="border border-[#DCD7CD] rounded-[6px] bg-[#EFECE6] px-5 py-3.5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xl font-bold text-[#1A1918] leading-none">
                {company.googleRating}
              </span>
              <Star
                size={18}
                fill="#B45309"
                stroke="#B45309"
                aria-hidden="true"
              />
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block w-px h-8 bg-[#DCD7CD]"
            />

            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-xs font-medium text-[#1A1918]">
                {company.googleReviewCount} Google Reviews
              </span>
              <a
                href={company.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3F32] hover:underline"
              >
                <span>View on Google Maps</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="border border-[#DCD7CD] rounded-[6px] bg-[#F8F7F4] flex flex-col justify-between overflow-hidden"
            >
              <div className="p-8">
                <div
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                  className="flex items-center gap-1"
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      fill="#B45309"
                      stroke="#B45309"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-lg text-[#1A1918] leading-[1.6]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="border-t border-[#DCD7CD] bg-[#EFECE6] px-8 py-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#1A1918]">
                  {review.author}
                </span>
                <span className="font-mono text-xs text-[#57534E]">
                  {review.rating.toFixed(1)} ★ · Verified Google Review
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
