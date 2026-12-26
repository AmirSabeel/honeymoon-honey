export type ProductBrand = 'Honeymoon' | 'KĀRE Mānuka'
export type CurrencyCode = 'QAR' | 'USD'

export interface ProductVariant {
  id: string
  label: string
  weightLabel: string
  priceQAR: number
  badge?: string
  note?: string
}

export interface HoneyProduct {
  id: string
  name: string
  arabicName: string
  brand: ProductBrand
  origin: string
  tag: string
  badgeColor: 'gold' | 'green' | 'crimson'
  rating: number
  image: string
  imageFit: 'contain' | 'cover'
  defaultVariantId: string
  variants: ProductVariant[]
  shortDescription: string
  fullDescription: string
  tastingNotes: string[]
  highlights: string[]
  careNote: string
  umf?: string
  mgo?: string
  potencyPercent?: number
}

export interface JournalArticle {
  id: string
  title: string
  arabicSubtitle: string
  excerpt: string
  category: string
  date: string
  readTime: string
  image: string
  imageFit: 'contain' | 'cover'
  content: string[]
}

// Central store & contact configuration — update numbers/email here once for the entire site
export const STORE_CONFIG = {
  brandName: 'Honeymoon',
  arabicBrandName: 'شهر العسل',
  whatsappNumber: '97452844911', // International digits without '+' (from Sidr jar label: 52844911)
  phoneDisplay: '+974 5284 4911',
  email: 'hello@honeymoonhoney.com',
  location: 'Doha, Qatar',
  instagramHandle: '@honeymoonhoney.qa',
  qarPerUsd: 3.64, // Official Qatar Central Bank fixed peg
  freeDeliveryThresholdQAR: 300,
  standardDeliveryFeeQAR: 20,
  promoCodes: {
    HONEY10: 0.1,
  } as Record<string, number>,
}

export const DOHA_DELIVERY_AREAS = [
  'West Bay / Corniche',
  'The Pearl-Qatar',
  'Lusail City',
  'Al Sadd / Bin Mahmoud',
  'Al Dafna / Onaiza',
  'Msheireb / Old Doha',
  'Al Rayyan / Education City',
  'Al Wakrah / Al Wukair',
  'Umm Salal',
  'Al Khor',
  'Other Area in Qatar',
]

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    arabicLabel: 'الدفع عند الاستلام',
    description: 'Pay in cash when your honey arrives.',
  },
  {
    id: 'card-pos',
    label: 'Card on Delivery (POS)',
    arabicLabel: 'بطاقة عند الاستلام',
    description: 'Tap Visa / Mastercard / Himyan at your door.',
  },
  {
    id: 'fawran',
    label: 'Fawran / Bank Transfer',
    arabicLabel: 'فوراً / تحويل بنكي',
    description: 'Receive instant Fawran alias details on WhatsApp.',
  },
] as const

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id']

export function convertFromQAR(amountQAR: number, currency: CurrencyCode): number {
  if (currency === 'QAR') return Math.round(amountQAR)
  return amountQAR / STORE_CONFIG.qarPerUsd
}

export function formatPrice(amountQAR: number, currency: CurrencyCode): string {
  if (currency === 'QAR') {
    return `${Math.round(amountQAR).toLocaleString('en-US')} QAR`
  }
  const usd = amountQAR / STORE_CONFIG.qarPerUsd
  return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`
}

export const HONEY_PRODUCTS: HoneyProduct[] = [
  {
    id: 'sidr-honey',
    name: 'Royal Sidr Honey',
    arabicName: 'عسل السدر الملكي',
    brand: 'Honeymoon',
    origin: 'Pure Sidr Harvest',
    tag: 'Royal Sidr',
    badgeColor: 'gold',
    rating: 5.0,
    image: '/images/sidr-honey.png',
    imageFit: 'contain',
    defaultVariantId: 'sidr-1kg',
    variants: [
      { id: 'sidr-250g', label: '250g', weightLabel: '250g Jar', priceQAR: 85 },
      { id: 'sidr-500g', label: '500g', weightLabel: '500g Jar', priceQAR: 155, badge: 'Popular' },
      { id: 'sidr-1kg', label: '1kg', weightLabel: '1kg Signature Jar', priceQAR: 275, badge: 'Best Value' },
    ],
    shortDescription:
      'Rich, dark-amber Sidr honey prized for its silky depth, warm caramel notes, and royal heritage.',
    fullDescription:
      'Among the most coveted honeys in the region, our Royal Sidr Honey (عسل السدر) is bottled pure and unheated. Its luminous reddish-amber glow, velvety thickness, and unmistakable butterscotch-floral aroma make it a cherished centerpiece for gifting and daily wellness.',
    tastingNotes: ['Rich Dark Amber', 'Warm Dates & Caramel', 'Silky Herbal Finish'],
    highlights: [
      'Available in 250g, 500g, and signature 1kg glass jars',
      'Deep, rich amber Sidr nectar — pure & unheated',
      'Authentic Honeymoon · شهر العسل sealed jar',
      'Ideal for luxury gifting and daily spoonfuls',
    ],
    careNote:
      'Store at room temperature away from direct sunlight. Not suitable for children under 1 year old.',
  },
  {
    id: 'wildflower-honey',
    name: 'Pure Wild Flower Honey',
    arabicName: 'عسل أزهار برية نقي',
    brand: 'Honeymoon',
    origin: 'Made in Türkiye',
    tag: 'Signature Harvest',
    badgeColor: 'gold',
    rating: 4.9,
    image: '/images/wildflower-honey.jpg',
    imageFit: 'contain',
    defaultVariantId: 'wf-850g',
    variants: [
      { id: 'wf-250g', label: '250g', weightLabel: '250g Jar', priceQAR: 45 },
      { id: 'wf-500g', label: '500g', weightLabel: '500g Jar', priceQAR: 85 },
      { id: 'wf-850g', label: '850g', weightLabel: '850g Classic Jar', priceQAR: 135, badge: 'Original' },
      { id: 'wf-1kg', label: '1kg', weightLabel: '1kg Family Jar', priceQAR: 155, badge: 'Best Value' },
    ],
    shortDescription:
      'Golden Turkish wildflower honey dressed in a kraft paper lid with a hand-turned wooden honey dipper.',
    fullDescription:
      'Harvested from sunlit Anatolian meadows bursting with seasonal wildflowers, our Pure Wild Flower Honey is bottled raw and unheated to preserve its rich floral bouquet, enzymes, and luminous amber clarity. Natural honey may crystallize over time — a reassuring hallmark of genuine purity.',
    tastingNotes: ['Warm Blossom', 'Soft Caramel', 'Light Citrus Finish'],
    highlights: [
      '100% pure natural wildflower honey from Türkiye',
      'Classic 850g kraft-lid jar includes wooden honey dipper',
      'Available in 250g, 500g, 850g, and 1kg sizes',
      'May crystallize naturally over time (sign of purity)',
    ],
    careNote:
      'Store at room temperature away from direct sunlight. Not suitable for children under 1 year old.',
  },
  {
    id: 'natural-raw',
    name: 'Natural Raw Honey',
    arabicName: 'عسل طبيعي',
    brand: 'Honeymoon',
    origin: 'Pure Natural Origin',
    tag: '100% Natural',
    badgeColor: 'green',
    rating: 4.8,
    image: '/images/natural-honey.jpg',
    imageFit: 'contain',
    defaultVariantId: 'nat-500g',
    variants: [
      { id: 'nat-250g', label: '250g', weightLabel: '250g Jar', priceQAR: 35 },
      { id: 'nat-500g', label: '500g', weightLabel: '500g Jar', priceQAR: 65, badge: 'Popular' },
      { id: 'nat-1kg', label: '1kg', weightLabel: '1kg Family Jar', priceQAR: 115, badge: 'Best Value' },
    ],
    shortDescription:
      'Creamy, delicate everyday raw honey with soft floral sweetness and a naturally airy golden crown.',
    fullDescription:
      'Our Natural Honey (عسل طبيعي) brings the comforting softness of fresh honeycomb straight to your breakfast table. Pale gold, gently textured, and rich in natural goodness, it spreads effortlessly over warm flatbread, swirls seamlessly into morning tea, and sweetens yogurt or oats without refined sugars.',
    tastingNotes: ['Sweet Honeycomb', 'Butterscotch Cream', 'Meadow Flora'],
    highlights: [
      '100% pure natural unheated honey',
      'Velvety pale-gold texture rich in natural pollen',
      'Choose 250g, 500g, or generous 1kg family size',
      'Ideal for daily wellness, tea, toast & baking',
    ],
    careNote:
      'Keep tightly sealed in a cool, dry place away from sunlight. Not suitable for children under 1 year old.',
  },
  {
    id: 'manuka-umf20',
    name: 'KĀRE Mānuka Honey UMF 20+',
    arabicName: 'عسل مانوكا كاري UMF 20+',
    brand: 'KĀRE Mānuka',
    origin: '100% Pure New Zealand',
    tag: 'UMF 20+ Certified',
    badgeColor: 'crimson',
    rating: 5.0,
    image: '/images/manuka-umf20.jpg',
    imageFit: 'cover',
    defaultVariantId: 'm20-250g',
    variants: [
      { id: 'm20-250g', label: '250g', weightLabel: '250g Jar', priceQAR: 430, badge: 'Certified' },
      { id: 'm20-500g', label: '500g (2×250g)', weightLabel: '2 × 250g Duo', priceQAR: 820, badge: 'Save 40 QAR' },
    ],
    shortDescription:
      'Independently certified UMF 20+ New Zealand Mānuka honey in a protective dark jar.',
    fullDescription:
      'Sourced exclusively from the pristine native Mānuka forests of New Zealand, KĀRE Mānuka Honey UMF 20+ offers extraordinary potency and earthy depth. Each batch is independently tested and sealed to protect its bioactive compounds, delivering thick, dark-amber luxury by the spoonful.',
    tastingNotes: ['Deep Herbal Amber', 'Roasted Toffee', 'Velvety Mineral'],
    highlights: [
      'Independently certified UMF™ 20+ potency (MGO 829+ eq.)',
      '100% Pure New Zealand origin — 250g sealed jar',
      'Available as single 250g or value 500g (2×250g) duo',
      'Protective UV-shielding dark amber-black jar',
    ],
    careNote:
      'Store below 25°C away from direct sunlight. Not suitable for infants under 12 months.',
    umf: '20+',
    mgo: '829+',
    potencyPercent: 82,
  },
  {
    id: 'manuka-umf25',
    name: 'KĀRE Mānuka Honey UMF 25+',
    arabicName: 'عسل مانوكا كاري UMF 25+',
    brand: 'KĀRE Mānuka',
    origin: '100% Pure New Zealand',
    tag: 'Rare Reserve · 25+',
    badgeColor: 'crimson',
    rating: 5.0,
    image: '/images/manuka-umf25.jpg',
    imageFit: 'cover',
    defaultVariantId: 'm25-130g',
    variants: [
      { id: 'm25-130g', label: '130g', weightLabel: '130g Collector Jar', priceQAR: 525, badge: 'Rare' },
      { id: 'm25-260g', label: '260g (2×130g)', weightLabel: '2 × 130g Reserve Duo', priceQAR: 995, badge: 'Save 55 QAR' },
    ],
    shortDescription:
      'Ultra-rare UMF 25+ Mānuka reserve harvest — our highest-grade 100% Pure New Zealand elixir.',
    fullDescription:
      'Harvested only during brief seasonal blooms in remote New Zealand valleys, KĀRE Mānuka Honey UMF 25+ stands at the pinnacle of natural honey rarity. Dense, richly aromatic, and prized for its extraordinary UMF™ grade, this collector’s jar is meant to be savored slowly each morning.',
    tastingNotes: ['Intense Dark Blossom', 'Warm Spice', 'Rich Molasses Finish'],
    highlights: [
      'Rare ultra-high UMF™ 25+ certified grade (MGO 1200+ eq.)',
      '100% Pure New Zealand harvest — imported for Doha',
      'Choose single 130g jar or 260g (2×130g) reserve duo',
      'Presented in UV-protective collector’s jar',
    ],
    careNote:
      'Store below 25°C away from direct sunlight. Not suitable for infants under 12 months.',
    umf: '25+',
    mgo: '1200+',
    potencyPercent: 98,
  },
]

export function getDefaultVariant(product: HoneyProduct): ProductVariant {
  return (
    product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0]
  )
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'crystallization-guide',
    title: 'Why Real Raw Honey Naturally Crystallizes',
    arabicSubtitle: 'سرّ تبلور العسل الطبيعي النقي',
    excerpt:
      'Noticed your wildflower honey turning thick or frosty? It isn’t spoiled — it’s actually the clearest proof your jar is pure and unheated.',
    category: 'Purity Guide',
    date: 'Dec 12, 2026',
    readTime: '4 min',
    image: '/images/wildflower-honey.jpg',
    imageFit: 'contain',
    content: [
      'One of the most common questions honey lovers ask is why a smooth golden jar slowly thickens or forms delicate sugar crystals after a few weeks on the pantry shelf. On our Pure Wild Flower Honey label, we note this proudly: crystallization is a natural quality of genuine honey.',
      'Raw honey is a naturally supersaturated nectar of glucose and fructose. When kept away from industrial overheating and ultra-filtration, tiny natural pollen grains encourage glucose to bind into fine, creamy crystals over time.',
      'To gently return crystallized honey to a pourable amber sheen, simply set the closed glass jar in a bowl of warm (not boiling) water for 10–15 minutes. Avoid microwaving so the delicate floral aroma and enzymes remain completely intact.',
    ],
  },
  {
    id: 'umf-explained',
    title: 'UMF 20+ vs UMF 25+: Understanding KĀRE Mānuka',
    arabicSubtitle: 'الفرق بين مانوكا UMF 20+ و UMF 25+',
    excerpt:
      'Explore what sets New Zealand’s UMF™ grading system apart and how to choose between our 250g UMF 20+ and rare 130g UMF 25+ reserve jars.',
    category: 'Mānuka Reserve',
    date: 'Nov 28, 2026',
    readTime: '5 min',
    image: '/images/manuka-umf25.jpg',
    imageFit: 'cover',
    content: [
      'The Unique Mānuka Factor (UMF™) grading system measures the signature natural compounds found exclusively in genuine New Zealand Mānuka honey. Higher numbers signify rarer seasonal harvests and greater natural concentration.',
      'KĀRE Mānuka UMF 20+ (250g) is ideal as a generous daily ritual — rich, dark, and deeply soothing taken straight from a wooden spoon each morning or paired with warm herbal tea once cooled slightly.',
      'KĀRE Mānuka UMF 25+ (130g) represents an exceptionally scarce high-grade harvest. Enjoy a half teaspoon straight on the palate when you want the purest expression of New Zealand’s wild Mānuka blossom.',
    ],
  },
  {
    id: 'morning-honey-rituals',
    title: 'Golden Morning Rituals with Wooden Dippers',
    arabicSubtitle: 'طقوس الصباح الذهبية مع العسل',
    excerpt:
      'Simple, soothing ways to pair Turkish wildflower honey, creamy raw honey, and warm lemon chamomile in your daily kitchen rhythm.',
    category: 'Rituals',
    date: 'Nov 14, 2026',
    readTime: '4 min',
    image: '/images/journal-ritual.jpg',
    imageFit: 'cover',
    content: [
      'Start slowly: steep chamomile blossoms or fresh ginger in hot water, then wait until the mug is comfortably warm before swirling in a spoonful of Honeymoon Pure Wild Flower Honey. Gentle warmth protects every bright floral note.',
      'For breakfast, drizzle Natural Raw Honey over warm sourdough toast, tahini, or thick labneh with crushed pistachios. The airy, creamy sweetness balances savory morning plates effortlessly.',
      'Always dip with a clean, dry wooden honey dipper rather than a wet spoon. Keeping moisture out ensures your golden jar stays fresh, aromatic, and luminous right down to the last drop.',
    ],
  },
]
