export type CollectionCategory =
  | 'All'
  | 'Winter Jackets & Coats'
  | 'Shawls'
  | 'Eid Arrivals';

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<CollectionCategory, 'All'>;
  categoryLabel: string;
  availability: string;
  sizeNote: string;
  lengthNote?: string;
  fabricNote: string;
  priceRange: string;
  description: string;
  stylingTip: string;
  colorSwatches: { name: string; hex: string }[];
  /**
   * Replace this path with your own product photo URL (e.g. from /public/images/...)
   * whenever you are ready to swap in live boutique photography.
   */
  image?: string;
  imageAlt?: string;
  /**
   * Used for curated editorial lookbook cards when no photograph is attached yet.
   */
  editorialVisual?: {
    editionNumber: string;
    subtitle: string;
    bgClass: string;
    accentHex: string;
    pattern: 'arch' | 'botanical';
  };
  isWinterHighlight?: boolean;
}

export const BRAND = {
  name: 'Fashion Haat',
  tagline: 'Where Every Look Becomes a Statement.',
  subheadline:
    'Thoughtfully designed fashion with elegance, confidence, and a touch of individuality. Latest, cutest & trendiest winter and festive picks across Bangladesh.',
  facebookUrl: 'https://www.facebook.com/FashionhaatBangladesh',
  instagramHandle: '@fashion_haat_',
  instagramUrl: 'https://www.instagram.com/fashion_haat_/',
  phoneDisplay: '01990-860338',
  phoneHref: 'tel:+8801990860338',
  email: 'miftahuljannat310@gmail.com',
  location: 'Mirpur Road, Dhaka, Bangladesh',
  heroImage: '/src/assets/images/hero_fashion_haat_1797780430029.jpg',
  heroImageAlt:
    'Young Bangladeshi woman wearing a tailored dusty-rose long wool-blend overcoat layered over a warm ivory knit and blush shawl.',
  priceTier: '$$ Mid-range boutique',
  deliveryDivisions: [
    'Dhaka',
    'Chattogram',
    'Sylhet',
    'Rajshahi',
    'Khulna',
    'Rangpur',
    'Barishal',
  ],
} as const;

export const COLLECTION_TABS: CollectionCategory[] = [
  'All',
  'Winter Jackets & Coats',
  'Shawls',
  'Eid Arrivals',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'china-winter-jacket',
    title: 'China Imported Winter Jackets',
    category: 'Winter Jackets & Coats',
    categoryLabel: 'Winter Jackets & Coats',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    fabricNote: 'China imported quilted fabric',
    priceRange: 'Price on Messenger',
    description:
      'Lightweight yet warm diamond-quilted silhouette with soft matte buttons and gentle blush piping. Tailored for crisp Dhaka mornings and effortless layering.',
    stylingTip: 'Pair with high-waist charcoal trousers or denim and minimal gold hoops.',
    colorSwatches: [
      { name: 'Warm Ivory', hex: '#F3EAE0' },
      { name: 'Soft Blush', hex: '#E3C3C4' },
      { name: 'Charcoal', hex: '#3B3435' },
    ],
    image: '/src/assets/images/product_winter_jacket_1797780430068.jpg',
    imageAlt:
      'Woman wearing a warm-ivory and blush quilted China imported cropped winter jacket.',
    isWinterHighlight: true,
  },
  {
    id: 'premium-overcoat',
    title: 'Premium Overcoats',
    category: 'Winter Jackets & Coats',
    categoryLabel: 'Winter Jackets & Coats',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    lengthNote: 'Long 44-45',
    fabricNote: 'China imported wool-blend fabric',
    priceRange: 'Price on Messenger',
    description:
      'A classic longline drape featuring relaxed tailored lapels and a matching waist tie belt. Cut generously to fall smoothly over knits, kurtis, or western separates.',
    stylingTip: 'Wear open over a cream turtleneck or cinched at the waist for evening gatherings.',
    colorSwatches: [
      { name: 'Camel Rose', hex: '#C6937E' },
      { name: 'Dusty Rose', hex: '#AD7279' },
      { name: 'Espresso', hex: '#4B3A38' },
    ],
    image: '/src/assets/images/product_premium_overcoat_1797780430006.jpg',
    imageAlt:
      'Woman wearing a longline camel-rose premium winter overcoat with a tie waist belt.',
    isWinterHighlight: true,
  },
  {
    id: 'china-fur-shawl',
    title: 'China Sleeve Shaded Fur Shawls',
    category: 'Shawls',
    categoryLabel: 'Shawls',
    availability: 'Limited Pieces',
    sizeNote: 'Free Size · Body 34-44',
    fabricNote: 'China imported plush fur trim',
    priceRange: 'Price on Messenger',
    description:
      'Ombré blush-to-ivory wrap shawl bordered with cloud-soft faux fur along the sleeves and hem. Designed to add warmth and polish to both festive and winter outfits.',
    stylingTip: 'Drape cleanly over solid charcoal, ivory, or maroon evening wear.',
    colorSwatches: [
      { name: 'Blush Ivory', hex: '#E9CBC9' },
      { name: 'Warm Cream', hex: '#F3EAE1' },
      { name: 'Rose Taupe', hex: '#B49193' },
    ],
    image: '/src/assets/images/product_fur_shawl_1797780430095.jpg',
    imageAlt:
      'Young woman draped in a shaded blush-pink to ivory winter shawl with plush faux fur trim.',
    isWinterHighlight: true,
  },
  {
    id: 'knit-cardigans-coords',
    title: 'Knit Cardigans & Co-ords',
    category: 'Winter Jackets & Coats',
    categoryLabel: 'Winter Jackets & Coats',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    fabricNote: 'Soft-touch ribbed China knit',
    priceRange: 'Price on Messenger',
    description:
      'Breathable medium-weight matching ribbed cardigan and relaxed wide-leg trousers. Soft against the skin with an easy drape suited for travel and weekend coffee runs.',
    stylingTip: 'Style as a complete monochrome set or layer the open cardigan over denim.',
    colorSwatches: [
      { name: 'Oatmeal Blush', hex: '#D8BBAE' },
      { name: 'Warm Sand', hex: '#DFD2C7' },
      { name: 'Muted Rose', hex: '#B88488' },
    ],
    image: '/src/assets/images/product_knit_coord_1797780430263.jpg',
    imageAlt:
      'Woman wearing a matching dusty-blush and oatmeal ribbed knit cardigan and trouser co-ord set.',
    isWinterHighlight: true,
  },
  {
    id: 'eid-arrival-1',
    title: 'Eid Arrival 1',
    category: 'Eid Arrivals',
    categoryLabel: 'Eid Arrivals',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    lengthNote: 'Long 44-45',
    fabricNote: 'Soft embroidered blend & organza dupatta',
    priceRange: 'Price on Messenger',
    description:
      'Our signature blush-rose festive ensemble finished with delicate ivory threadwork across the neckline, sleeves, and hem, paired with a sheer scalloped organza dupatta.',
    stylingTip: 'Complete the look with pearl jhumkas and low champagne block heels.',
    colorSwatches: [
      { name: 'Rose Blush', hex: '#DEB7B4' },
      { name: 'Ivory Thread', hex: '#F6F0EA' },
    ],
    image: '/src/assets/images/product_eid_arrival_1797780431480.jpg',
    imageAlt:
      'Woman wearing a blush-rose embroidered Eid festive salwar kameez with ivory threadwork and organza dupatta.',
  },
  {
    id: 'eid-arrival-2',
    title: 'Eid Arrival 2',
    category: 'Eid Arrivals',
    categoryLabel: 'Eid Arrivals',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    lengthNote: 'Long 44-45',
    fabricNote: 'Printed silk-cotton & sheer border dupatta',
    priceRange: 'Price on Messenger',
    description:
      'A graceful daytime Eid silhouette pairing warm cream tones with muted rose botanical motifs and clean pintuck detailing. Live close-up photos available on Messenger.',
    stylingTip: 'Swap in a live boutique photo here anytime via src/data/catalog.ts.',
    colorSwatches: [
      { name: 'Warm Cream', hex: '#EFE5DC' },
      { name: 'Antique Rose', hex: '#B56E78' },
      { name: 'Sage Mist', hex: '#C6CCC1' },
    ],
    editorialVisual: {
      editionNumber: 'Edition 02',
      subtitle: 'Cream & Antique Rose Edit',
      bgClass: 'bg-[#F5ECE8]',
      accentHex: '#A04E5F',
      pattern: 'arch',
    },
  },
  {
    id: 'eid-arrival-3',
    title: 'Eid Arrival 3',
    category: 'Eid Arrivals',
    categoryLabel: 'Eid Arrivals',
    availability: 'Limited Pieces',
    sizeNote: 'Body 34-44',
    lengthNote: 'Long 44-45',
    fabricNote: 'Sheer tissue-organza & tonal lining',
    priceRange: 'Price on Messenger',
    description:
      'An understated evening festive piece crafted in deep dusty rose and soft charcoal accents with minimal zari piping. Message our Facebook page for real-time stock and video.',
    stylingTip: 'Swap in a live boutique photo here anytime via src/data/catalog.ts.',
    colorSwatches: [
      { name: 'Dusty Berry', hex: '#8F515E' },
      { name: 'Soft Charcoal', hex: '#3B3435' },
      { name: 'Petal Cream', hex: '#F3E7E3' },
    ],
    editorialVisual: {
      editionNumber: 'Edition 03',
      subtitle: 'Evening Festive Capsule',
      bgClass: 'bg-[#2C2526]',
      accentHex: '#E3C3C4',
      pattern: 'botanical',
    },
  },
];
