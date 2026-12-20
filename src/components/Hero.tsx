import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/catalog';

interface HeroProps {
  onBrowseHighlights: () => void;
}

export default function Hero({ onBrowseHighlights }: HeroProps) {
  return (
    <section
      id="top"
      className="relative border-b border-hairline bg-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial copy column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] tracking-[0.04em] text-muted mb-5">
              Mirpur Road, Dhaka
              <span className="mx-2 text-blush-deep" aria-hidden="true">
                ·
              </span>
              Nationwide Delivery
            </p>

            <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.06] font-medium tracking-tight text-charcoal text-balance max-w-2xl">
              {BRAND.tagline}
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-muted max-w-[54ch]">
              {BRAND.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-cream bg-rose-accent hover:bg-rose-hover transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
              >
                Shop on Facebook
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#collections"
                onClick={onBrowseHighlights}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-charcoal border border-charcoal/25 hover:border-charcoal bg-transparent hover:bg-blush/50 transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
              >
                Browse Highlights
              </a>
            </div>

            {/* Quiet boutique context line */}
            <div className="mt-12 pt-6 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
              <span>Winter Jackets &amp; Overcoats</span>
              <span className="text-blush-deep" aria-hidden="true">
                /
              </span>
              <span>Shaded Fur Shawls</span>
              <span className="text-blush-deep" aria-hidden="true">
                /
              </span>
              <span>Eid Arrival Capsule</span>
            </div>
          </div>

          {/* Right full-height campaign portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[540px] lg:h-full bg-blush rounded-sm overflow-hidden">
              <img
                src={BRAND.heroImage}
                alt={BRAND.heroImageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/65 via-charcoal/20 to-transparent pointer-events-none"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-[13px] text-cream/95 tracking-wide">
                Seasonal Edit · Winter Coats &amp; Layered Shawls
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
