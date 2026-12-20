import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, type CollectionCategory } from '../data/catalog';

interface FooterProps {
  onSelectCategory: (category: CollectionCategory) => void;
}

export default function Footer({ onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream border-t border-charcoal-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-medium tracking-tight text-cream"
            >
              {BRAND.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-cream/75 max-w-[38ch]">
              {BRAND.location}. Thoughtfully selected winter coats, shawls, and festive picks with nationwide delivery across Bangladesh.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-rose-accent text-cream hover:bg-rose-hover transition-colors rounded-sm whitespace-nowrap"
              >
                Visit Facebook Page
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-cream border border-cream/25 hover:border-cream/60 transition-colors rounded-sm whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.06em] text-cream/60 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li>
                <a
                  href="#collections"
                  onClick={() => onSelectCategory('All')}
                  className="hover:text-blush-deep transition-colors"
                >
                  All Collections
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  onClick={() => onSelectCategory('Winter Jackets & Coats')}
                  className="hover:text-blush-deep transition-colors"
                >
                  Winter Jackets &amp; Coats
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  onClick={() => onSelectCategory('Shawls')}
                  className="hover:text-blush-deep transition-colors"
                >
                  Shaded Fur Shawls
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  onClick={() => onSelectCategory('Eid Arrivals')}
                  className="hover:text-blush-deep transition-colors"
                >
                  Eid Arrivals
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-blush-deep transition-colors"
                >
                  About &amp; Delivery
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.06em] text-cream/60 mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li>{BRAND.location}</li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="tabular-nums hover:text-blush-deep transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="break-all hover:text-blush-deep transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="pt-1 text-cream/65 text-xs">
                {BRAND.priceTier} · Always open online
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cream/60">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p>Demo boutique storefront · Easy to update product photos in catalog data.</p>
        </div>
      </div>
    </footer>
  );
}
