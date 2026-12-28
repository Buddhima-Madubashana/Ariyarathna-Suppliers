export type QuoteCategory =
  | 'Filter Media'
  | 'Sand & Aggregates'
  | 'Decorative Stones'
  | 'Construction Inquiry';

export interface HeroStage {
  id: string;
  index: string;
  label: string;
  shortTag: string;
  targetHref: string;
  quoteCategory?: QuoteCategory;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  progressStart: number;
  progressEnd: number;
}

export interface TrustBadge {
  id: string;
  icon: 'experience' | 'water' | 'compliance' | 'grading';
  stat?: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  targetHref: string;
}

export interface ProductItem {
  id: string;
  index: string;
  title: string;
  description: string;
  category: QuoteCategory;
  image800: string;
  image1200: string;
  imageAlt: string;
  accentLabel: string;
  highlights: readonly string[];
}

export interface FilterLayer {
  id: string;
  order: number;
  name: string;
  role: string;
  useCase: string;
  depthLabel: string;
  grainVisual: 'fine-sand' | 'coarse-sand' | 'fine-gravel' | 'coarse-gravel' | 'support-pebbles';
  fillColor: string;
  accentColor: string;
}

export const siteContent = {
  company: {
    name: 'Ariyarathna Suppliers & Construction (Pvt) Ltd',
    shortName: 'Ariyarathna',
    tagline: 'From a single grain to a finished structure',
    whatsappPrimaryDigits: '94760962574',
    whatsappPrimaryUrl: 'https://wa.me/94760962574',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Filter Media', href: '#filter-media' },
    { label: 'Products', href: '#products' },
    { label: 'Decorative Stones', href: '#decorative-stones' },
    { label: 'Quote', href: '#quote' },
    { label: 'Visit Yard', href: '#visit' },
  ],

  hero: {
    eyebrow: 'Nawagamuwa, Sri Lanka · CIDA & NWSDB Registered',
    headline:
      'Trusted Construction Materials, Filter Media & Decorative Stones for Over 30 Years',
    subheadline:
      'Registered supplier with CIDA and the National Water Supply & Drainage Board (NWSDB), delivering graded sand, aggregates, and landscaping pebbles from Nawagamuwa across Sri Lanka.',
    primaryCta: 'Request a Quote on WhatsApp',
    secondaryCta: 'Explore Our Products',
    scrollPrompt: 'Scroll to trace the material journey',
    stages: [
      {
        id: 'grain',
        index: '01',
        label: 'Graded Silica & Sand',
        shortTag: 'The Grain',
        targetHref: '#about',
        desktopImage: '/images/keyframes/k1-desktop.webp',
        mobileImage: '/images/keyframes/k1-mobile.webp',
        alt: 'Illustrative close-up of a single golden silica grain against dark stone',
        progressStart: 0,
        progressEnd: 0.16,
      },
      {
        id: 'filter-bed',
        index: '02',
        label: 'Water Purification Filter Media',
        shortTag: 'Filter Bed',
        targetHref: '#filter-media',
        quoteCategory: 'Filter Media',
        desktopImage: '/images/keyframes/k2-desktop.webp',
        mobileImage: '/images/keyframes/k2-mobile.webp',
        alt: 'Illustrative cross-section of a layered water filtration bed with silica sand, gravel, and pebbles',
        progressStart: 0.16,
        progressEnd: 0.4,
      },
      {
        id: 'aggregates',
        index: '03',
        label: 'Construction Aggregates & Sand',
        shortTag: 'Aggregates',
        targetHref: '#products',
        quoteCategory: 'Sand & Aggregates',
        desktopImage: '/images/keyframes/k3-desktop.webp',
        mobileImage: '/images/keyframes/k3-mobile.webp',
        alt: 'Illustrative view of crushed metal aggregates and graded sand suspended in motion',
        progressStart: 0.4,
        progressEnd: 0.64,
      },
      {
        id: 'decorative',
        index: '04',
        label: 'Decorative Home & Garden Stones',
        shortTag: 'Decorative Stones',
        targetHref: '#decorative-stones',
        quoteCategory: 'Decorative Stones',
        desktopImage: '/images/keyframes/k4-desktop.webp',
        mobileImage: '/images/keyframes/k4-mobile.webp',
        alt: 'Illustrative garden water feature lined with smooth natural river pebbles',
        progressStart: 0.64,
        progressEnd: 0.84,
      },
      {
        id: 'structure',
        index: '05',
        label: 'Civil Construction Services',
        shortTag: 'Structure',
        targetHref: '#quote',
        quoteCategory: 'Construction Inquiry',
        desktopImage: '/images/keyframes/k5-desktop.webp',
        mobileImage: '/images/keyframes/k5-mobile.webp',
        alt: 'Illustrative concrete building structure under construction with piles of sand and aggregates',
        progressStart: 0.84,
        progressEnd: 1,
      },
    ] as HeroStage[],
  },

  about: {
    eyebrow: '01 · Who We Are',
    heading: 'Decades of Reliability in Supply & Construction',
    body: 'Based in Modarawaththa, Nawagamuwa, Ariyarathna Suppliers & Construction (Pvt) Ltd has spent more than three decades supplying high-grade building materials and specialized filtration media to contractors, water-treatment facilities, and homeowners. As an approved supplier registered with both the Construction Industry Development Authority (CIDA) and the National Water Supply & Drainage Board, we provide consistent material grading, custom sizing, and dependable islandwide delivery.',
    trustBadges: [
      {
        id: 'experience',
        icon: 'experience',
        stat: '30+',
        title: '30+ Years Experience',
        description:
          "Proven track record in Sri Lanka's construction and supply sector.",
      },
      {
        id: 'nwsdb',
        icon: 'water',
        title: 'NWSDB Registered',
        description:
          'Approved supplier for water-purification filter media.',
      },
      {
        id: 'cida',
        icon: 'compliance',
        title: 'CIDA Registered',
        description:
          'Verified compliance for commercial and civil construction projects.',
      },
      {
        id: 'grading',
        icon: 'grading',
        title: 'Custom Grading',
        description:
          'Materials screened and tailored to your exact project specifications.',
      },
    ] as TrustBadge[],
  },

  filterMedia: {
    eyebrow: '02 · Water Purification Systems',
    heading: 'Engineered Layers for Clearer Water',
    subtitle:
      'Explore how graded silica sand, filter gravel, and support pebbles work in sequence inside a filtration bed.',
    diagramLabel: 'Illustrative diagram',
    interactionHint: 'Scroll to watch water clarify — hover or tap any layer to inspect',
    ctaLabel: 'Request Filter Media Quote',
    layers: [
      {
        id: 'fine-silica',
        order: 1,
        name: 'Fine Silica Filter Sand',
        role: 'Primary Fine Filtration Layer',
        useCase:
          'Forms the upper filtration zone that traps fine suspended sediment and turbidity as raw water enters the bed. Supplied in standard and custom sieve sizes.',
        depthLabel: 'Layer 01 · Top Zone',
        grainVisual: 'fine-sand',
        fillColor: '#D9B98A',
        accentColor: '#E8CFA7',
      },
      {
        id: 'coarse-silica',
        order: 2,
        name: 'Coarse Graded Silica Sand',
        role: 'Secondary Percolation Layer',
        useCase:
          'Balances steady hydraulic flow while preventing finer top-layer grains from migrating downward into the gravel strata.',
        depthLabel: 'Layer 02 · Upper Mid Zone',
        grainVisual: 'coarse-sand',
        fillColor: '#C2A070',
        accentColor: '#D9B98A',
      },
      {
        id: 'fine-gravel',
        order: 3,
        name: 'Fine Filter Gravel',
        role: 'Transition & Media Support',
        useCase:
          'Acts as a graded barrier beneath the silica sand, stabilizing the filter bed during continuous filtration and backwashing cycles.',
        depthLabel: 'Layer 03 · Transition Zone',
        grainVisual: 'fine-gravel',
        fillColor: '#9C968C',
        accentColor: '#B8B2A8',
      },
      {
        id: 'coarse-gravel',
        order: 4,
        name: 'Coarse Filter Gravel',
        role: 'Flow Distribution Strata',
        useCase:
          'Promotes uniform water collection across the filtration chamber for municipal water boards, industrial systems, and residential purifiers.',
        depthLabel: 'Layer 04 · Lower Support',
        grainVisual: 'coarse-gravel',
        fillColor: '#75726C',
        accentColor: '#9A968E',
      },
      {
        id: 'support-pebbles',
        order: 5,
        name: 'Base Support Pebbles',
        role: 'Underdrain Foundation Layer',
        useCase:
          'Rounded, durable support pebbles seated at the base to protect underdrain nozzles and allow clarified water to exit freely.',
        depthLabel: 'Layer 05 · Base Outlet',
        grainVisual: 'support-pebbles',
        fillColor: '#565552',
        accentColor: '#2FA7A0',
      },
    ] as FilterLayer[],
  },

  services: {
    eyebrow: '03 · Capabilities & Supply',
    heading: 'Materials & Services Built for Every Scale',
    summary: [
      {
        id: 'svc-filter',
        index: '01',
        title: 'Water Purification Filter Media',
        description:
          'Graded silica sand, filter gravel, and pebbles certified for treatment plants.',
        targetHref: '#product-filter-media',
      },
      {
        id: 'svc-bulk',
        index: '02',
        title: 'Bulk Building Materials',
        description:
          'Washed river sand, coarse sand, and crushed metal aggregates for structural work.',
        targetHref: '#product-aggregates',
      },
      {
        id: 'svc-stones',
        index: '03',
        title: 'Home & Garden Decorative Stones',
        description:
          'Natural river pebbles, landscaping boulders, and garden stones in varied sizes.',
        targetHref: '#product-decorative',
      },
      {
        id: 'svc-construction',
        index: '04',
        title: 'Construction & Custom Supply',
        description:
          'End-to-end civil construction support and custom-graded bulk material orders.',
        targetHref: '#product-civil',
      },
    ] as ServiceItem[],
    products: [
      {
        id: 'product-filter-media',
        index: '01',
        title: 'Water Purification Filter Media',
        description:
          'High-purity filter sand, graded gravel, and support pebbles engineered for municipal water boards, industrial filtration systems, and residential water purifiers. Available in standard and custom sieve sizes.',
        category: 'Filter Media',
        image800: '/images/products/filter-media-800.webp',
        image1200: '/images/products/filter-media-1200.webp',
        imageAlt:
          'Illustrative graded samples of silica sand and filter gravel arranged by grain size',
        accentLabel: 'NWSDB Approved Supplier',
        highlights: [
          'High-purity fine & coarse graded silica filter sand',
          'Fine & coarse filter gravel with base support pebbles',
          'Standard and custom sieve sizes screened to specification',
          'Supplied for municipal water boards, industrial systems & residential purifiers',
        ],
      },
      {
        id: 'product-aggregates',
        index: '02',
        title: 'Construction Aggregates & Sand',
        description:
          'Clean river sand, coarse plastering/concreting sand, and crushed metal aggregates supplied in bulk tipper loads for residential builds and large-scale civil works.',
        category: 'Sand & Aggregates',
        image800: '/images/products/aggregates-800.webp',
        image1200: '/images/products/aggregates-1200.webp',
        imageAlt:
          'Illustrative close-up of coarse construction sand and crushed metal aggregates',
        accentLabel: 'Bulk Tipper Loads',
        highlights: [
          'Clean washed river sand',
          'Coarse plastering & concreting sand',
          'Crushed metal aggregates for structural work',
          'Bulk tipper loads delivered for residential builds & civil works',
        ],
      },
      {
        id: 'product-decorative',
        index: '03',
        title: 'Decorative Home & Garden Stones',
        description:
          'A wide collection of smooth natural pebbles, polished stones, and landscaping rocks ideal for pathways, water features, courtyard gardens, and interior planters.',
        category: 'Decorative Stones',
        image800: '/images/products/decorative-stones-800.webp',
        image1200: '/images/products/decorative-stones-1200.webp',
        imageAlt:
          'Illustrative collection of smooth natural river pebbles in earth and charcoal tones',
        accentLabel: 'Pathways & Landscapes',
        highlights: [
          'Smooth natural river pebbles',
          'Polished stones & landscaping boulders',
          'Garden stones in varied sizes',
          'Curated for pathways, water features, courtyard gardens & interior planters',
        ],
      },
      {
        id: 'product-civil',
        index: '04',
        title: 'Civil Construction Services',
        description:
          'Full-service building and infrastructure contracting backed by our in-house material supply chain for better cost control and timely completion.',
        category: 'Construction Inquiry',
        image800: '/images/products/civil-construction-800.webp',
        image1200: '/images/products/civil-construction-1200.webp',
        imageAlt:
          'Illustrative commercial concrete and steel structure under active civil construction',
        accentLabel: 'CIDA Registered Contractor',
        highlights: [
          'CIDA registered building & civil infrastructure contracting',
          'Backed by our in-house material supply chain',
          'Custom-graded bulk material orders for project sites',
          'Dependable islandwide delivery from Nawagamuwa',
        ],
      },
    ] as ProductItem[],
  },

  decorativePlayground: {
    eyebrow: '04 · Natural Tactile Finish',
    heading: 'River Pebbles & Garden Stones',
    body: 'Smooth natural river pebbles, polished stones, and landscaping rocks curated for pathways, water features, courtyard gardens, and interior planters.',
    hintDesktop: 'Move your cursor across the tray to nudge the pebbles',
    hintMobile: 'Tap or glide a finger across the pebbles — page scrolling stays smooth',
    ctaLabel: 'Quote Decorative Stones',
  },

  quote: {
    eyebrow: '05 · Fast Estimate',
    heading: 'Get a Fast Material & Delivery Estimate',
    text: 'Tell us what materials you need and your delivery location. Our team will calculate load volumes and send a transparent quote directly to your phone.',
    categories: [
      {
        value: 'Filter Media' as QuoteCategory,
        hint: 'Silica sand, filter gravel & support pebbles',
      },
      {
        value: 'Sand & Aggregates' as QuoteCategory,
        hint: 'River sand, coarse sand & crushed metal',
      },
      {
        value: 'Decorative Stones' as QuoteCategory,
        hint: 'Natural pebbles, polished & garden stones',
      },
      {
        value: 'Construction Inquiry' as QuoteCategory,
        hint: 'Civil construction & custom bulk supply',
      },
    ],
    fields: {
      nameLabel: 'Name / Company Name',
      namePlaceholder: 'e.g., Kamal Perera / Perera Builders',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g., 077 123 4567',
      categoryLabel: 'Material Category',
      quantityLabel: 'Estimated Quantity (cubes, tons or bags)',
      quantityPlaceholder: 'e.g., 3 cubes, 10 tons, or 25 bags',
      locationLabel: 'Delivery Town / Site Location',
      locationPlaceholder: 'e.g., Kaduwela, Malabe, or Colombo 07',
    },
    submitButton: 'Send Inquiry via WhatsApp',
    truckNote: 'Visual step progress only (not a load calculation)',
  },

  contact: {
    eyebrow: '06 · Yard & Dispatch',
    heading: 'Visit Our Yard in Nawagamuwa',
    address: 'No. 871, Modarawaththa, Nawagamuwa, 10654, Sri Lanka',
    phones: [
      {
        display: '076 096 2574',
        e164: '+94760962574',
        telHref: 'tel:+94760962574',
        waHref: 'https://wa.me/94760962574',
        label: 'Primary Phone & WhatsApp',
      },
      {
        display: '071 442 5545',
        e164: '+94714425545',
        telHref: 'tel:+94714425545',
        waHref: 'https://wa.me/94714425545',
        label: 'Secondary Phone & WhatsApp',
      },
    ],
    email: 'ariyarathnasuppliers@gmail.com',
    hours: 'Monday to Sunday, 7:30 AM to 5:00 PM',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+871+Modarawaththa+Nawagamuwa+10654+Sri+Lanka',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Modarawaththa,+Nawagamuwa,+10654,+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  footer: {
    illustrativeNotice:
      'Illustrative imagery notice: Material sequences, product visuals, and filtration diagrams on this website are illustrative representations and do not depict actual photographs of our Nawagamuwa yard or completed projects.',
    rightsPrefix: 'Ariyarathna Suppliers & Construction (Pvt) Ltd. Nawagamuwa, Sri Lanka.',
  },
} as const;

export interface QuoteFormData {
  category: QuoteCategory;
  quantity: string;
  location: string;
  name: string;
  phone: string;
}

export function buildWhatsAppQuoteMessage(data: QuoteFormData): string {
  const lines = [
    'Hello Ariyarathna Suppliers & Construction,',
    'I would like to request a material & delivery estimate:',
    '',
    `• Name / Company: ${data.name.trim() || '[Not provided]'}`,
    `• Phone / WhatsApp: ${data.phone.trim() || '[Not provided]'}`,
    `• Material Category: ${data.category}`,
    `• Estimated Quantity: ${data.quantity.trim() || '[Not provided]'}`,
    `• Delivery Town / Site: ${data.location.trim() || '[Not provided]'}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppQuoteUrl(data: QuoteFormData): string {
  const text = encodeURIComponent(buildWhatsAppQuoteMessage(data));
  return `https://wa.me/${siteContent.company.whatsappPrimaryDigits}?text=${text}`;
}
