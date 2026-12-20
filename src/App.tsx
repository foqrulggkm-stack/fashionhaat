import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import QuickLookModal from './components/QuickLookModal';
import Footer from './components/Footer';
import {
  BRAND,
  COLLECTION_TABS,
  PRODUCTS,
  type CollectionCategory,
  type ProductItem,
} from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <Header onSelectCategory={setActiveCategory} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onBrowseHighlights={() => setActiveCategory('All')} />

        {/* 2. Featured Collections & Filterable Demo Product Grid */}
        <section
          id="collections"
          className="scroll-mt-20 py-16 md:py-24 bg-cream border-b border-hairline"
        >
          <div id="winter-arrivals" className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
              <div>
                <p className="text-xs tracking-[0.05em] text-rose-accent font-medium mb-2">
                  Curated Lookbook
                </p>
                <h2 className="font-display text-3xl sm:text-[42px] leading-tight font-medium text-charcoal">
                  Featured Collections
                </h2>
              </div>

              {/* Interactive filter tabs */}
              <div
                role="tablist"
                aria-label="Filter collections"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
              >
                {COLLECTION_TABS.map((tab) => {
                  const isActive = activeCategory === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent ${
                        isActive
                          ? 'bg-charcoal text-cream'
                          : 'bg-transparent text-muted hover:text-charcoal hover:bg-blush/60'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle collection count */}
            <div className="flex items-center justify-between py-5 text-xs sm:text-[13px] text-muted">
              <p className="tabular-nums">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              </p>
              <p className="hidden sm:block">
                Click any piece to view sizing, fabric notes, and color tones
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickLook={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why Shop With Us / Store Info Strip */}
        <section
          id="about"
          className="scroll-mt-20 py-16 md:py-20 bg-cream-soft border-b border-hairline"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.05em] text-rose-accent font-medium mb-2">
                Why Shop With Us
              </p>
              <h2 className="font-display text-3xl sm:text-[38px] leading-tight font-medium text-charcoal text-balance">
                Thoughtful boutique service, delivered to your doorstep across Bangladesh.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pt-8 border-t border-hairline">
              <div className="flex flex-col">
                <Truck
                  className="w-5 h-5 text-rose-accent mb-4"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  Nationwide Delivery
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Fast parcel dispatch from Mirpur Road, Dhaka to all major divisions:
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-charcoal/85">
                  {BRAND.deliveryDivisions.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col md:border-l md:border-hairline md:pl-10">
                <MessageCircle
                  className="w-5 h-5 text-rose-accent mb-4"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  Direct Messenger Confirmation
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Message our Facebook page anytime for live prices, real daylight photos, exact measurements, and instant booking confirmation before dispatch.
                </p>
              </div>

              <div className="flex flex-col md:border-l md:border-hairline md:pl-10">
                <MapPin
                  className="w-5 h-5 text-rose-accent mb-4"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  Always Open Online Support
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Accessible {BRAND.priceTier.toLowerCase()} pricing curated for students, professionals, and festive wardrobes—available online 7 days a week.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Contact & Social Section */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 md:py-24 bg-cream"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Contact details */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs tracking-[0.05em] text-rose-accent font-medium mb-2">
                  Contact &amp; Social
                </p>
                <h2 className="font-display text-3xl sm:text-[42px] leading-tight font-medium text-charcoal text-balance">
                  Reach Fashion Haat directly
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-[50ch]">
                  Have a question about Body 34-44 sizing, China imported fabric thickness, or parcel timing outside Dhaka? Reach out by phone, email, or social.
                </p>

                <dl className="mt-9 divide-y divide-hairline border-t border-b border-hairline">
                  <div className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="w-4 h-4 text-rose-accent mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-muted">Location</dt>
                        <dd className="text-sm sm:text-base font-medium text-charcoal mt-0.5">
                          {BRAND.location}
                        </dd>
                      </div>
                    </div>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Phone
                        className="w-4 h-4 text-rose-accent mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-muted">Phone</dt>
                        <dd className="text-sm sm:text-base font-medium text-charcoal tabular-nums mt-0.5">
                          <a
                            href={BRAND.phoneHref}
                            className="hover:text-rose-accent transition-colors"
                          >
                            {BRAND.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(BRAND.phoneDisplay, 'phone')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-charcoal transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-rose-accent" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <Mail
                        className="w-4 h-4 text-rose-accent mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <dt className="text-xs text-muted">Email</dt>
                        <dd className="text-sm sm:text-base font-medium text-charcoal mt-0.5 truncate">
                          <a
                            href={`mailto:${BRAND.email}`}
                            className="hover:text-rose-accent transition-colors"
                          >
                            {BRAND.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(BRAND.email, 'email')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-charcoal transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-rose-accent" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Instagram
                        className="w-4 h-4 text-rose-accent mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs text-muted">Instagram</dt>
                        <dd className="text-sm sm:text-base font-medium text-charcoal mt-0.5">
                          <a
                            href={BRAND.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-rose-accent transition-colors"
                          >
                            {BRAND.instagramHandle}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-charcoal transition-colors whitespace-nowrap shrink-0"
                    >
                      Follow
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </dl>
              </div>

              {/* Facebook CTA card */}
              <div className="lg:col-span-5 flex">
                <div className="w-full bg-blush border border-hairline rounded-sm p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.05em] text-rose-accent font-medium">
                      Order Online
                    </p>
                    <h3 className="mt-3 font-display text-3xl sm:text-[34px] leading-tight font-semibold text-charcoal">
                      Shop &amp; confirm directly on Facebook Messenger
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      Every order is confirmed personally so you can verify exact shades, measurements, and nationwide delivery charges before your parcel ships.
                    </p>
                  </div>

                  <div className="mt-9 pt-6 border-t border-blush-deep flex flex-col gap-3">
                    <a
                      href={BRAND.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-cream bg-rose-accent hover:bg-rose-hover transition-colors rounded-sm"
                    >
                      Open Fashion Haat on Facebook
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <p className="text-xs text-muted text-center">
                      facebook.com/FashionhaatBangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <QuickLookModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
