export type ProductCategoryId =
  | 'filter-media'
  | 'construction-materials'
  | 'landscaping-stones'
  | 'civil-delivery';

export interface ProductCategory {
  id: ProductCategoryId;
  index: string;
  shortTitle: string;
  title: string;
  description: string;
  quoteLabel: string;
  specs: readonly { label: string; value: string }[];
  applications: readonly string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface CredentialItem {
  id: string;
  index: string;
  value: string;
  label: string;
}

export interface SieveSpecRow {
  grade: string;
  sizeMm: string;
  role: string;
  application: string;
}

export interface PackagingSpecRow {
  unit: string;
  measure: string;
  materials: string;
  dispatch: string;
}

export interface GoogleReview {
  id: string;
  quote: string;
  author: string;
  rating: number;
  source: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  category: string;
  quantity: string;
}

export const siteContent = {
  company: {
    name: 'Ariyarathna Suppliers & Construction (Pvt) Ltd',
    shortName: 'Ariyarathna',
    tagline: 'Suppliers & Construction (Pvt) Ltd',
    established: '1994',
    utilityBarText: 'Est. 1994 • NWSDB & CIDA Registered • Open Daily 7:30 AM – 5:00 PM',
    address: 'No. 871, Modarawaththa, Nawagamuwa, 10654, Sri Lanka',
    hours: 'Monday – Sunday, 7:30 AM – 5:00 PM',
    email: 'ariyarathnasuppliers@gmail.com',
    primaryPhone: '+94 76 096 2574',
    primaryPhoneTel: 'tel:+94760962574',
    secondaryPhone: '+94 77 313 3397',
    secondaryPhoneTel: 'tel:+94773133397',
    whatsappUrl: 'https://wa.me/94760962574',
    whatsappDigits: '94760962574',
    coordinates: {
      lat: 6.9237887,
      lng: 80.0215591,
      display: '6.9238° N, 80.0216° E',
    },
    mapEmbedUrl: 'https://maps.google.com/maps?q=6.9237887,80.0215591&z=16&output=embed',
    mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=6.9237887,80.0215591',
    googleRating: '4.3',
    googleReviewCount: 26,
    cidaMeta: 'CIDA Grade C7 · Reg. No. 19829',
  },

  navLinks: [
    { label: 'Products', href: '#products' },
    { label: 'Specifications', href: '#specifications' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ] as readonly { label: string; href: string }[],

  hero: {
    eyebrow: 'NAWAGAMUWA • SRI LANKA',
    headline: 'Graded Filter Media, Construction Aggregates & Natural Landscape Stone.',
    description:
      'Supplying Sri Lankan water boards, civil contractors, and homeowners since 1994 from our Nawagamuwa yard. NWSDB and CIDA registered with daily dispatch in bulk tipper loads and bagged quantities.',
    primaryCta: 'Request Material Quote',
    secondaryCta: 'Call +94 76 096 2574',
    ratingPill: '4.3 ★ on Google • 26 Verified Reviews',
    image: '/images/hero-yard.webp',
    imageAlt:
      'Clean washed river pebbles, graded silica filter sand bays, and concrete divider walls in warm natural morning light at the Nawagamuwa yard',
    caption: 'Yard Location: Modarawaththa, Nawagamuwa',
  },

  credentials: [
    {
      id: 'years',
      index: '01',
      value: '30+ Years',
      label: 'Supplying Sri Lanka since 1994',
    },
    {
      id: 'nwsdb',
      index: '02',
      value: 'NWSDB',
      label: 'Registered Water Filter Media Supplier',
    },
    {
      id: 'cida',
      index: '03',
      value: 'CIDA',
      label: 'Registered Construction Company',
    },
    {
      id: 'hours',
      index: '04',
      value: '7 Days',
      label: 'Open Mon–Sun, 7:30 AM – 5:00 PM',
    },
  ] as readonly CredentialItem[],

  productCategories: [
    {
      id: 'filter-media',
      index: '01',
      shortTitle: 'Filter Media',
      title: 'Water Purification Filter Media',
      description:
        'Washed and sieve-graded silica filter sand, transition filter gravel, and rounded base support pebbles screened for municipal treatment plants, industrial gravity sand filters, and residential purification chambers.',
      quoteLabel: 'Water Purification Filter Media',
      specs: [
        { label: 'Sieve Range', value: '0.4–16.0 mm' },
        { label: 'Registration', value: 'NWSDB Registered' },
        { label: 'Recent Utility Supply', value: 'CEB Lakvijaya LVPP' },
        { label: 'Supply Format', value: 'Bags & Bulk Loads' },
      ],
      applications: [
        'Municipal rapid and slow gravity sand filtration beds (NWSDB)',
        'Power station and factory industrial water-treatment plants',
        'Multi-media pressure vessels and domestic filtration tanks',
        'Custom sieve grading screened to tender specifications',
      ],
      image: '/images/products/filter-media-1200.webp',
      imageAlt:
        'Graded silica filter sand and rounded filter gravel layers separated by particle size',
      imageCaption: 'Screened Silica Sand & Support Gravel (0.4–16.0 mm)',
    },
    {
      id: 'construction-materials',
      index: '02',
      shortTitle: 'Construction Materials',
      title: 'Bulk & Bagged Construction Materials',
      description:
        'Clean washed river sand and crushed grey granite aggregates stocked for structural concrete, masonry, and plastering work. Available in bulk tipper loads as well as weighed 35kg Large Bags and 16kg Small Bags for tight urban sites.',
      quoteLabel: 'Bulk & Bagged Construction Materials',
      specs: [
        { label: 'Large Bag Unit', value: '35 kg Woven Bag' },
        { label: 'Small Bag Unit', value: '16 kg Woven Bag' },
        { label: 'Bulk Dispatch', value: 'Tipper Truck Loads' },
        { label: 'Yard Availability', value: '7 Days a Week' },
      ],
      applications: [
        'Washed river sand in bulk tipper loads for slabs and foundations',
        '35kg Large Bags for commercial site renovations and concrete mixing',
        '16kg Small Bags for home repairs, plastering, and tight-access deliveries',
        'Structural crushed granite aggregates graded for concreting and roadbase',
      ],
      image: '/images/construction-sand-bags.webp',
      imageAlt:
        'Clean washed river sand stockpiles beside stacked 35kg and 16kg woven sand bags and crushed grey granite aggregates',
      imageCaption: 'Washed River Sand, 35kg / 16kg Bags & Structural Metal',
    },
    {
      id: 'landscaping-stones',
      index: '03',
      shortTitle: 'Landscaping Stones',
      title: 'Decorative & Landscaping Stones',
      description:
        'Sorted natural river pebbles, ornamental stones for indoor and outdoor planters, clean aquarium substrates, and woven geotextile mats for courtyard drainage beds and garden pathways.',
      quoteLabel: 'Decorative & Landscaping Stones',
      specs: [
        { label: 'Stone Finish', value: 'Cleaned River Pebbles' },
        { label: 'Underlayment', value: 'Geotextile Mats' },
        { label: 'Bag Sizes', value: '16 kg / 35 kg / Bulk' },
        { label: 'Substrates', value: 'Planter & Aquarium' },
      ],
      applications: [
        'Cleaned river pebbles for tropical courtyards, walkways, and water features',
        'Ornamental stones sized for indoor pots and outdoor architectural planters',
        'Rinsed natural stone and gravel substrates for freshwater aquariums',
        'Geotextile mats to separate gravel beds from soil and prevent weed growth',
      ],
      image: '/images/products/decorative-stones-1200.webp',
      imageAlt:
        'Assorted cleaned natural river pebbles and ornamental landscaping stones in grey, beige, and charcoal tones',
      imageCaption: 'Cleaned River Pebbles, Ornamental Stones & Geotextile Mats',
    },
    {
      id: 'civil-delivery',
      index: '04',
      shortTitle: 'Civil & Delivery Fleet',
      title: 'Civil Construction & Delivery Fleet',
      description:
        'CIDA-registered civil construction services (Grade C7, Reg. No. 19829) supported directly by our Nawagamuwa material yard, heavy construction machinery, and in-house tipper transport fleet.',
      quoteLabel: 'Civil Construction & Delivery Fleet',
      specs: [
        { label: 'Contractor Grade', value: 'CIDA Grade C7' },
        { label: 'Registration No.', value: 'Reg. No. 19829' },
        { label: 'Transport Fleet', value: 'In-House Tippers' },
        { label: 'Service Area', value: 'Islandwide Sri Lanka' },
      ],
      applications: [
        'Residential and commercial civil building contracting under CIDA Grade C7',
        'Direct material sourcing from our own screened sand and aggregate yard',
        'Scheduled bulk tipper deliveries across Colombo, Kaduwela, and islandwide',
        'Heavy construction machinery and site material handling support',
      ],
      image: '/images/products/civil-construction-1200.webp',
      imageAlt:
        'Reinforced concrete civil construction structure supported by graded building materials',
      imageCaption: 'CIDA Grade C7 Contracting & In-House Transport Fleet',
    },
  ] as readonly ProductCategory[],

  specifications: {
    sieveSchedule: [
      {
        grade: 'Layer 01 · Fine Silica Filter Sand',
        sizeMm: '0.4–0.8 mm',
        role: 'Primary Fine Filtration Zone',
        application: 'Captures fine turbidity and suspended solids at top of gravity sand beds',
      },
      {
        grade: 'Layer 02 · Coarse Graded Silica Sand',
        sizeMm: '0.8–1.6 mm',
        role: 'Secondary Percolation Zone',
        application: 'Maintains hydraulic flow rate and retains fine upper silica media',
      },
      {
        grade: 'Layer 03 · Fine Filter Gravel',
        sizeMm: '2.0–4.0 mm',
        role: 'Upper Transition Support',
        application: 'Stabilizes sand layers during continuous operation and backwash cycles',
      },
      {
        grade: 'Layer 04 · Coarse Filter Gravel',
        sizeMm: '4.0–8.0 mm',
        role: 'Flow Distribution Bed',
        application: 'Distributes treated water and backwash air/water evenly across chambers',
      },
      {
        grade: 'Layer 05 · Base Support Pebbles',
        sizeMm: '8.0–16.0 mm',
        role: 'Underdrain Foundation Layer',
        application: 'Protects underdrain nozzles and collection manifolds in treatment plants',
      },
    ] as readonly SieveSpecRow[],

    packagingSchedule: [
      {
        unit: '16 kg Small Bag',
        measure: '16 kg / woven bag',
        materials: 'Washed river sand, filter silica, ornamental pebbles, aquarium substrates',
        dispatch: 'Yard pickup or multi-bag vehicle delivery',
      },
      {
        unit: '35 kg Large Bag',
        measure: '35 kg / woven bag',
        materials: 'Washed river sand, concreting sand, graded filter media, landscaping stone',
        dispatch: 'Palletized or stacked lorry dispatch to active sites',
      },
      {
        unit: 'Bulk Tipper Loads',
        measure: '1 – 6 Cubes / Tonnage',
        materials: 'Washed river sand, crushed granite metal aggregates, bulk filter sand',
        dispatch: 'In-house tipper fleet from Nawagamuwa yard',
      },
      {
        unit: 'Geotextile Mats',
        measure: 'Cut lengths & full rolls',
        materials: 'Non-woven drainage and weed-barrier fabric for pebble beds and landscaping',
        dispatch: 'Supplied alongside stone orders or direct pickup',
      },
      {
        unit: 'Civil & Fleet Dispatch',
        measure: 'Project / BOQ Scope',
        materials: 'CIDA Grade C7 contracting, heavy equipment, and scheduled utility tenders',
        dispatch: 'Direct coordination across Sri Lanka (Mon–Sun)',
      },
    ] as readonly PackagingSpecRow[],
  },

  reviews: [
    {
      id: 'review-1',
      quote:
        'I highly recommend them for buying any type of ornamental stones and filtering sand.',
      author: 'Google Reviewer',
      rating: 5,
      source: 'Google Reviews',
    },
    {
      id: 'review-2',
      quote:
        'Large collection of different types of stones available, with reliable materials for building construction and filter media.',
      author: 'Google Reviewer',
      rating: 5,
      source: 'Google Reviews',
    },
  ] as readonly GoogleReview[],
} as const;

export function buildWhatsAppQuoteMessage(data: QuoteFormData): string {
  const lines = [
    `Hello ${siteContent.company.name},`,
    'I would like to request a material / project quotation:',
    '',
    `Name / Company: ${data.name.trim() || 'Not provided'}`,
    `Phone / WhatsApp: ${data.phone.trim() || 'Not provided'}`,
    `Material Category: ${data.category.trim() || 'Not specified'}`,
    `Estimated Quantity / Bag Size: ${data.quantity.trim() || 'To be confirmed'}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppQuoteUrl(data: QuoteFormData): string {
  const encoded = encodeURIComponent(buildWhatsAppQuoteMessage(data));
  return `https://wa.me/${siteContent.company.whatsappDigits}?text=${encoded}`;
}
