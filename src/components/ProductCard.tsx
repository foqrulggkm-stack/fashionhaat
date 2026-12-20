import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, type ProductItem } from '../data/catalog';

interface ProductCardProps {
  product: ProductItem;
  onQuickLook: (product: ProductItem) => void;
}

export default function ProductCard({ product, onQuickLook }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const showEditorialVisual = !product.image || imgError;
  const isDarkEditorial = product.editorialVisual?.bgClass.includes('#2C2526');

  return (
    <article className="group flex flex-col h-full bg-cream border border-hairline rounded-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blush-deep">
      {/* Visual container — uniform 3:4 aspect ratio across all cards */}
      <button
        type="button"
        onClick={() => onQuickLook(product)}
        aria-label={`View details for ${product.title}`}
        className="relative w-full aspect-[3/4] overflow-hidden bg-blush text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-rose-accent cursor-pointer"
      >
        {!showEditorialVisual && product.image ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col justify-between p-7 transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              product.editorialVisual?.bgClass || 'bg-blush'
            } ${isDarkEditorial ? 'text-cream' : 'text-charcoal'}`}
          >
            <div className="flex items-center justify-between text-xs tracking-[0.06em] opacity-80">
              <span>{product.editorialVisual?.editionNumber || 'Lookbook'}</span>
              <span>Fashion Haat</span>
            </div>

            {/* Minimal bespoke architectural / botanical line motif */}
            <div className="flex flex-col items-center justify-center my-auto text-center">
              {product.editorialVisual?.pattern === 'botanical' ? (
                <svg
                  viewBox="0 0 120 140"
                  className="w-24 h-28 mb-6 opacity-75"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="10"
                    width="100"
                    height="120"
                    rx="50"
                    stroke={product.editorialVisual.accentHex}
                    strokeWidth="0.9"
                  />
                  <path
                    d="M60 112V36M60 92C44 86 38 72 40 58C52 62 59 74 60 92ZM60 76C76 70 82 56 80 42C68 46 61 58 60 76ZM60 56C52 46 53 34 60 28C67 34 68 46 60 56Z"
                    stroke={product.editorialVisual.accentHex}
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 120 140"
                  className="w-24 h-28 mb-6 opacity-75"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18 128V60C18 36.8 36.8 18 60 18C83.2 18 102 36.8 102 60V128H18Z"
                    stroke={product.editorialVisual?.accentHex || '#A04E5F'}
                    strokeWidth="0.9"
                  />
                  <path
                    d="M32 128V62C32 46.5 44.5 34 60 34C75.5 34 88 46.5 88 62V128"
                    stroke={product.editorialVisual?.accentHex || '#A04E5F'}
                    strokeWidth="0.9"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="60"
                    cy="70"
                    r="10"
                    stroke={product.editorialVisual?.accentHex || '#A04E5F'}
                    strokeWidth="0.9"
                  />
                </svg>
              )}

              <p className="font-display text-3xl leading-tight font-medium">
                {product.title}
              </p>
              <p className="mt-2 text-xs opacity-75">
                {product.editorialVisual?.subtitle || product.categoryLabel}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-current/15 text-[11px] opacity-80">
              <span>Live photos on Messenger</span>
              <span className="flex items-center gap-1.5" aria-hidden="true">
                {product.colorSwatches.slice(0, 3).map((swatch) => (
                  <span
                    key={swatch.name}
                    className="w-2.5 h-2.5 rounded-full border border-current/25"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </span>
            </div>
          </div>
        )}
      </button>

      {/* Card copy & action — strict zero-pill unboxed metadata */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span>{product.availability}</span>
          <span aria-hidden="true" className="text-blush-deep">
            ·
          </span>
          <span>{product.sizeNote}</span>
          {product.lengthNote && (
            <>
              <span aria-hidden="true" className="text-blush-deep">
                ·
              </span>
              <span>{product.lengthNote}</span>
            </>
          )}
        </div>

        <h3 className="mt-2.5 font-display text-[24px] leading-snug font-semibold text-charcoal">
          <button
            type="button"
            onClick={() => onQuickLook(product)}
            className="text-left hover:text-rose-accent transition-colors cursor-pointer"
          >
            {product.title}
          </button>
        </h3>

        <p className="mt-2 text-sm text-muted leading-relaxed">
          {product.fabricNote}
        </p>

        {/* Bottom baseline aligned row */}
        <div className="mt-auto pt-5 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-hairline">
            <div className="flex items-center gap-1.5" aria-label="Available tones">
              {product.colorSwatches.map((swatch) => (
                <span
                  key={swatch.name}
                  title={swatch.name}
                  className="w-3 h-3 rounded-full border border-charcoal/15"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => onQuickLook(product)}
              className="text-charcoal font-medium hover:text-rose-accent transition-colors cursor-pointer"
            >
              View details
            </button>
          </div>

          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-[13px] font-medium text-charcoal bg-blush hover:bg-rose-accent hover:text-cream transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
          >
            Order via Facebook / Messenger
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
