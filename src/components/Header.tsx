import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, type CollectionCategory } from '../data/catalog';

interface HeaderProps {
  onSelectCategory: (category: CollectionCategory) => void;
}

export default function Header({ onSelectCategory }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (category?: CollectionCategory) => {
    if (category) {
      onSelectCategory(category);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-charcoal whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: Four single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          <a
            href="#collections"
            onClick={() => handleNavClick('All')}
            className="hover:text-charcoal transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-rose-accent"
          >
            Collections
          </a>
          <a
            href="#collections"
            onClick={() => handleNavClick('Winter Jackets & Coats')}
            className="hover:text-charcoal transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-rose-accent"
          >
            Winter Arrivals
          </a>
          <a
            href="#about"
            onClick={() => handleNavClick()}
            className="hover:text-charcoal transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-rose-accent"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => handleNavClick()}
            className="hover:text-charcoal transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-rose-accent"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium text-cream bg-rose-accent hover:bg-rose-hover transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
          >
            Message on Facebook
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-charcoal hover:text-rose-accent transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-rose-accent"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-cream px-5 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-3 text-base font-medium text-charcoal">
            <a
              href="#collections"
              onClick={() => handleNavClick('All')}
              className="py-2 border-b border-hairline/70 hover:text-rose-accent transition-colors"
            >
              Collections
            </a>
            <a
              href="#collections"
              onClick={() => handleNavClick('Winter Jackets & Coats')}
              className="py-2 border-b border-hairline/70 hover:text-rose-accent transition-colors"
            >
              Winter Arrivals
            </a>
            <a
              href="#about"
              onClick={() => handleNavClick()}
              className="py-2 border-b border-hairline/70 hover:text-rose-accent transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => handleNavClick()}
              className="py-2 border-b border-hairline/70 hover:text-rose-accent transition-colors"
            >
              Contact
            </a>
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-cream bg-rose-accent hover:bg-rose-hover transition-colors rounded-sm"
            >
              Message on Facebook
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
