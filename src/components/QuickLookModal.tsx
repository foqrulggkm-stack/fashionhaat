import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { BRAND, type ProductItem } from '../data/catalog';

interface QuickLookModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export default function QuickLookModal({ product, onClose }: QuickLookModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isDarkEditorial = product.editorialVisual?.bgClass.includes('#2C2526');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-look-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-cream border border-hairline rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-cream/90 text-charcoal hover:text-rose-accent border border-hairline rounded-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left visual */}
        <div className="md:col-span-6 bg-blush aspect-[3/4] md:aspect-auto md:min-h-[440px]">
          {product.image ? (
            <img
              src={product.image}
              alt={product.imageAlt || product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div
              className={`w-full h-full flex flex-col items-center justify-center p-8 text-center ${
                product.editorialVisual?.bgClass || 'bg-blush'
              } ${isDarkEditorial ? 'text-cream' : 'text-charcoal'}`}
            >
              <span className="text-xs tracking-[0.06em] opacity-75 mb-3">
                {product.editorialVisual?.editionNumber}
              </span>
              <p className="font-display text-4xl font-medium">{product.title}</p>
              <p className="mt-2 text-sm opacity-75">
                {product.editorialVisual?.subtitle}
              </p>
              <p className="mt-8 text-xs opacity-70 max-w-[26ch]">
                Message our Facebook page for real-time photos, color options, and stock confirmation.
              </p>
            </div>
          )}
        </div>

        {/* Right details */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs text-muted">
              {product.categoryLabel}
              <span className="mx-2 text-blush-deep" aria-hidden="true">
                ·
              </span>
              {product.availability}
            </p>

            <h2
              id="quick-look-title"
              className="mt-2 font-display text-3xl leading-tight font-semibold text-charcoal"
            >
              {product.title}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            <dl className="mt-6 pt-5 border-t border-hairline space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Size</dt>
                <dd className="text-charcoal font-medium text-right">
                  {product.sizeNote}
                  {product.lengthNote ? `, ${product.lengthNote}` : ''}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Fabric</dt>
                <dd className="text-charcoal font-medium text-right">
                  {product.fabricNote}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Pricing</dt>
                <dd className="text-charcoal font-medium text-right">
                  {product.priceRange}
                </dd>
              </div>
            </dl>

            <div className="mt-5 pt-5 border-t border-hairline">
              <p className="text-xs text-muted mb-2.5">Curated tones</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal">
                {product.colorSwatches.map((swatch) => (
                  <span key={swatch.name} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full border border-charcoal/20"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    {swatch.name}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs text-muted leading-relaxed">
              <span className="font-medium text-charcoal">Styling note:</span>{' '}
              {product.stylingTip}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-cream bg-rose-accent hover:bg-rose-hover transition-colors rounded-sm"
            >
              Order via Facebook / Messenger
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-[11px] text-center text-muted">
              Nationwide delivery across Bangladesh · Price &amp; real photo confirmation on Messenger
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
