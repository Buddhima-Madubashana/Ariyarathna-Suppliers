export type QuoteCategory =
  | 'Filter Media'
  | 'Sand & Aggregates'
  | 'Decorative Stones'
  | 'Civil Construction'
  | 'Machinery & Transport'
  | 'Other / Property Inquiry';

export interface HeroStage {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  shortTag: string;
  ctaLabel: string;
  targetHref: string;
  quoteCategory?: QuoteCategory;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  progressStart: number;
  progressEnd: number;
}

export interface ProofStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface Differentiator {
  id: string;
  icon: 'shield' | 'droplets' | 'truck' | 'ruler' | 'building' | 'clock';
  title: string;
  description: string;
}

export interface TrackRecordItem {
  id: string;
  tag: string;
  title: string;
  meta: string;
  summary: string;
  sourceLabel: string;
}

export interface OfferingItem {
  id: string;
  group: 'Filter Media' | 'Aggregates & Sand' | 'Decorative Stones' | 'Civil & Machinery';
  title: string;
  shortLabel: string;
  overlayTag: string;
  description: string;
  category: QuoteCategory;
  image800: string;
  image1200: string;
  imageAlt: string;
  highlights: readonly string[];
}

export interface OtherServiceItem {
  id: string;
  icon: 'truck' | 'wrench' | 'layers' | 'compass' | 'warehouse' | 'phone';
  title: string;
  description: string;
  category: QuoteCategory;
  ctaLabel: string;
}

export interface FilterLayer {
  id: string;
  order: number;
  name: string;
  sizeRange: string;
  role: string;
  useCase: string;
  depthLabel: string;
  fillColor: string;
}

export const siteContent = {
  company: {
    name: 'Ariyarathna Suppliers & Constructions Pvt Ltd',
    shortName: 'Ariyarathna',
    established: '1994',
    cidaGrade: 'CIDA Grade C7',
    cidaRegNo: '19829',
    facebookUrl: 'https://www.facebook.com/assuppliers.lk',
    facebookFollowers: '682 followers',
    whatsappPrimaryDigits: '94760962574',
    whatsappPrimaryUrl: 'https://wa.me/94760962574',
  },

  nav: [
    { label: 'Why Us', href: '#why-us' },
    { label: 'Track Record', href: '#track-record' },
    { label: 'Products', href: '#offerings' },
    { label: 'Filter Media', href: '#filter-media' },
    { label: 'Services', href: '#services' },
    { label: 'Order', href: '#order' },
  ],

  credentialsTicker: [
    'Established 1994 · Over 30 Years Experience',
    'CIDA Grade C7 Registered (Reg. No. 19829)',
    'NWSDB Registered Water Board Supplier',
    'CEB Lakvijaya Power Plant Tender Award (2025)',
    'Number One Supplier of Filter Media for Water Purification',
    'Heavy Construction Machinery & Equipment Owner',
    'Open 7 Days · Nawagamuwa Yard, Islandwide Delivery',
  ],

  hero: {
    eyebrow: 'Established 1994 · CIDA Grade C7 · NWSDB Registered',
    headline:
      'Water Filter Media, Building Materials & Civil Construction Since 1994',
    subheadline:
      "Sri Lanka's #1 supplier of water-purification filter media alongside bulk construction aggregates, decorative stones, and CIDA Grade C7 contracting — dispatched daily from Nawagamuwa across Sri Lanka.",
    primaryCta: 'Place an Order on WhatsApp',
    secondaryCta: 'Call 076 096 2574',
    tertiaryLabel: 'Explore offerings',
    scrollHint: 'Scroll through our 5 capabilities',
    stages: [
      {
        id: 'heritage',
        eyebrow: 'Since 1994 · Nawagamuwa',
        title: 'Precision Graded From the Single Grain Up',
        body: 'Three decades of reliable screening, testing, and dispatch for homeowners, contractors, and national utilities.',
        shortTag: 'EST. 1994',
        ctaLabel: 'Why choose us',
        targetHref: '#why-us',
        desktopImage: '/images/keyframes/k1-desktop.webp',
        mobileImage: '/images/keyframes/k1-mobile.webp',
        alt: 'Close-up of a golden silica mineral grain against dark slate',
        progressStart: 0,
        progressEnd: 0.17,
      },
      {
        id: 'filter-media',
        eyebrow: 'Core Specialty · NWSDB & CEB Trusted',
        title: '#1 Supplier of Water Purification Filter Media',
        body: 'Engineered silica sand, filter gravel, and support pebbles supplied to gravity sand filters, water boards, and power plants.',
        shortTag: 'Filter Media',
        ctaLabel: 'Inspect filter bed',
        targetHref: '#filter-media',
        quoteCategory: 'Filter Media',
        desktopImage: '/images/keyframes/k2-desktop.webp',
        mobileImage: '/images/keyframes/k2-mobile.webp',
        alt: 'Clear cutaway column demonstrating layered silica sand, gravel, and pebble water filtration',
        progressStart: 0.17,
        progressEnd: 0.4,
      },
      {
        id: 'aggregates',
        eyebrow: 'Bulk Material Supply',
        title: 'Washed Sand & Crushed Metal Aggregates',
        body: 'Dependable tipper-load quantities of river sand, coarse sand, and structural metal ready for residential builds and civil sites.',
        shortTag: 'Aggregates',
        ctaLabel: 'Order aggregates',
        targetHref: '#order',
        quoteCategory: 'Sand & Aggregates',
        desktopImage: '/images/keyframes/k3-desktop.webp',
        mobileImage: '/images/keyframes/k3-mobile.webp',
        alt: 'Crushed granite metal aggregates and graded construction sand in motion',
        progressStart: 0.4,
        progressEnd: 0.64,
      },
      {
        id: 'stones',
        eyebrow: 'Home & Landscape Finishes',
        title: 'Natural Decorative Stones & River Pebbles',
        body: 'Smooth rounded pebbles, polished stones, and landscaping rocks for water features, pathways, courtyards, and planters.',
        shortTag: 'Stones',
        ctaLabel: 'Browse stones',
        targetHref: '#offerings',
        quoteCategory: 'Decorative Stones',
        desktopImage: '/images/keyframes/k4-desktop.webp',
        mobileImage: '/images/keyframes/k4-mobile.webp',
        alt: 'Smooth wet river pebbles lined inside a tropical garden water feature',
        progressStart: 0.64,
        progressEnd: 0.84,
      },
      {
        id: 'construction',
        eyebrow: 'CIDA Grade C7 · Reg. No. 19829',
        title: 'Civil Construction Backed by In-House Supply',
        body: 'Full-service building and infrastructure contracting powered by our own material yard and heavy machinery.',
        shortTag: 'Build',
        ctaLabel: 'Request estimate',
        targetHref: '#order',
        quoteCategory: 'Civil Construction',
        desktopImage: '/images/keyframes/k5-desktop.webp',
        mobileImage: '/images/keyframes/k5-mobile.webp',
        alt: 'Sri Lankan concrete building under construction with stockpiles of graded sand and aggregates',
        progressStart: 0.84,
        progressEnd: 1,
      },
    ] as HeroStage[],
  },

  whyUs: {
    eyebrow: 'Why Choose Ariyarathna',
    heading: 'Built on Proven Compliance, Purity & Delivery',
    subtitle:
      'Whether you are commissioning a power-plant gravity filter, pouring a concrete slab, or finishing a courtyard garden, buyers choose us because the materials, grading, and compliance stand up to institutional scrutiny.',
    stats: [
      {
        id: 'years',
        value: '1994',
        label: 'Established Year',
        detail: '30+ years of continuous supply & construction across Sri Lanka.',
      },
      {
        id: 'cida',
        value: 'C7',
        label: 'CIDA Grade (Reg. 19829)',
        detail: 'Verified contractor and heavy construction machinery owner.',
      },
      {
        id: 'nwsdb',
        value: 'NWSDB',
        label: 'Registered Supplier',
        detail: 'Approved vendor for water-purification filter media.',
      },
      {
        id: 'ceb',
        value: '2.4M+',
        label: 'CEB 2025 Tender (LKR)',
        detail: 'Awarded Lakvijaya Power Plant gravity filter sand contract.',
      },
    ] as ProofStat[],
    reasons: [
      {
        id: 'filter-leader',
        icon: 'droplets',
        title: 'Trusted Filter Media Specialist',
        description:
          'Recognized as the #1 supplier of water-purification filter media — consistently screened silica sand, filter gravel, and support pebbles for utility and industrial systems.',
      },
      {
        id: 'gov-registered',
        icon: 'shield',
        title: 'Vetted Government Credentials',
        description:
          'Registered with both the National Water Supply & Drainage Board (NWSDB) and CIDA (Grade C7, Reg. No. 19829) — meeting rigorous procurement documentation standards.',
      },
      {
        id: 'machinery',
        icon: 'truck',
        title: 'Own Fleet & Heavy Machinery',
        description:
          'Listed on CIDA as a heavy construction machinery & equipment owner, giving our dispatch schedules control over tipper loading and site delivery.',
      },
      {
        id: 'grading',
        icon: 'ruler',
        title: 'Custom Sieve Grading to Spec',
        description:
          'Materials screened from 0.4 mm fine silica up to 16.0 mm+ support pebbles and bulk aggregates — matched accurately to project or tender requirements.',
      },
      {
        id: 'single-source',
        icon: 'building',
        title: 'Supply + Contracting Under One Roof',
        description:
          'Because we supply our own sand, aggregates, and filter media, construction clients get tighter quality control, fewer supply delays, and streamlined ordering.',
      },
      {
        id: 'availability',
        icon: 'clock',
        title: 'Open Every Day, 7:30 AM – 5:00 PM',
        description:
          'Our Nawagamuwa yard operates Monday through Sunday with direct phone and WhatsApp ordering for urgent dispatches and scheduled bulk loads.',
      },
    ] as Differentiator[],
  },

  trackRecord: {
    eyebrow: 'What We Have Delivered',
    heading: 'Institutional Supply & Real Track Record',
    subtitle:
      'Public Sri Lankan procurement awards and official registry listings verify the scale and technical reliability behind every load we dispatch.',
    featured: {
      badge: 'Verified Public Tender Award · June 2025',
      organization: 'Ceylon Electricity Board (CEB)',
      project: 'Lakvijaya Power Plant — Gravity Sand Filters',
      description:
        'Awarded the supply and delivery of high-purity filter sand engineered for the gravity sand filtration beds at Sri Lanka’s largest coal power station, Lakvijaya Power Plant (LVPP).',
      metrics: [
        { label: 'Tender Reference', value: 'LV/Q/2025/0627' },
        { label: 'Awarded Value', value: 'LKR 2,404,660.00' },
        { label: 'Scope', value: 'Supply & Delivery of Filter Sand' },
        { label: 'Source', value: 'ceb.lk Public Award Summary' },
      ],
      imageDesktop: '/images/keyframes/k2-desktop.webp',
      imageMobile: '/images/keyframes/k2-mobile.webp',
      imageAlt: 'Layered water filtration sand and gravel bed representing gravity sand filter supply',
    },
    records: [
      {
        id: 'nwsdb-reg',
        tag: 'Water Infrastructure',
        title: 'National Water Supply & Drainage Board (NWSDB)',
        meta: 'Registered Filter Media & Material Supplier',
        summary:
          'Officially registered vendor qualified to supply graded silica filter sand, filter gravel, and support pebbles to municipal water treatment systems across Sri Lanka.',
        sourceLabel: 'Verified via waterboard.lk',
      },
      {
        id: 'cida-reg',
        tag: 'Civil Construction & Plant',
        title: 'Construction Industry Development Authority (CIDA)',
        meta: 'Grade C7 Contractor · Reg. No. 19829',
        summary:
          'Dual registry standing as both a Grade C7 building/civil construction company and an owner of heavy construction machinery and equipment.',
        sourceLabel: 'Verified via cida.gov.lk',
      },
      {
        id: 'private-supply',
        tag: 'Residential & Commercial',
        title: '30+ Years Serving Sri Lankan Builders & Homeowners',
        meta: 'Nawagamuwa · Ranala · Kaduwela · Islandwide',
        summary:
          'Continuous daily dispatch of washed river sand, concreting aggregates, decorative river pebbles, and construction support since 1994.',
        sourceLabel: 'EST. 1994 · Facebook & Yard Record',
      },
    ] as TrackRecordItem[],
    siteImageDesktop: '/images/keyframes/k5-desktop.webp',
    siteImageMobile: '/images/keyframes/k5-mobile.webp',
    siteImageAlt: 'Sri Lankan reinforced concrete building site with stockpiled sand and crushed metal',
  },

  offerings: {
    eyebrow: 'What We Offer',
    heading: 'Core Materials, Stones & Construction',
    subtitle:
      'Filter by category to explore what we stock and dispatch. Select any item to pre-fill your order request immediately.',
    tabs: [
      'All',
      'Filter Media',
      'Aggregates & Sand',
      'Decorative Stones',
      'Civil & Machinery',
    ] as const,
    items: [
      {
        id: 'offering-filter-media',
        group: 'Filter Media',
        title: 'Water Purification Filter Media',
        shortLabel: 'Filter Media',
        overlayTag: '#1 Specialty · NWSDB & CEB Trusted',
        description:
          'Graded silica sand, fine and coarse filter gravel, and base support pebbles screened to standard and custom sieve sizes for municipal plants, power stations, industrial filters, and residential purifiers.',
        category: 'Filter Media',
        image800: '/images/products/filter-media-800.webp',
        image1200: '/images/products/filter-media-1200.webp',
        imageAlt: 'Graded samples of silica sand and filter gravel sorted by grain size',
        highlights: [
          'Silica filter sand (0.4–0.8 mm & 0.8–1.6 mm)',
          'Graded filter gravel (2.0–4.0 mm & 4.0–8.0 mm)',
          'Base support pebbles (8.0–16.0 mm+)',
          'Custom sieve grading for tenders & systems',
        ],
      },
      {
        id: 'offering-aggregates',
        group: 'Aggregates & Sand',
        title: 'Building Materials, Sand & Aggregates',
        shortLabel: 'Sand & Aggregates',
        overlayTag: 'Bulk Tipper Loads',
        description:
          'Clean washed river sand, coarse plastering and concreting sand, and structural crushed metal aggregates supplied accurately for home builds and large commercial civil works.',
        category: 'Sand & Aggregates',
        image800: '/images/products/aggregates-800.webp',
        image1200: '/images/products/aggregates-1200.webp',
        imageAlt: 'Coarse construction sand alongside crushed blue-grey metal aggregates',
        highlights: [
          'Washed river sand & coarse concreting sand',
          'Crushed metal aggregates for foundations & slabs',
          'Bagged orders or full tipper truck loads',
          'Direct dispatch across Sri Lanka',
        ],
      },
      {
        id: 'offering-stones',
        group: 'Decorative Stones',
        title: 'Decorative Stones for Home & Garden',
        shortLabel: 'Decorative Stones',
        overlayTag: 'Pathways, Ponds & Courtyards',
        description:
          'Natural smooth river pebbles, polished garden stones, and landscaping rocks selected for pathways, water features, courtyard drainage beds, and architectural planters.',
        category: 'Decorative Stones',
        image800: '/images/products/decorative-stones-800.webp',
        image1200: '/images/products/decorative-stones-1200.webp',
        imageAlt: 'Assorted smooth natural river pebbles in grey, sand, and charcoal tones',
        highlights: [
          'Smooth river pebbles in natural earth tones',
          'Polished & landscaping stones for water features',
          'Ideal for gardens, walkways & interior planters',
          'Available in convenient bags or bulk supply',
        ],
      },
      {
        id: 'offering-civil',
        group: 'Civil & Machinery',
        title: 'Civil Construction & Site Contracting',
        shortLabel: 'Civil Construction',
        overlayTag: 'CIDA Grade C7 · Reg. 19829',
        description:
          'Complete building and civil construction services backed directly by our in-house building-material yard and CIDA-registered heavy machinery for dependable timelines and cost clarity.',
        category: 'Civil Construction',
        image800: '/images/products/civil-construction-800.webp',
        image1200: '/images/products/civil-construction-1200.webp',
        imageAlt: 'Commercial concrete and steel building under active construction',
        highlights: [
          'CIDA Grade C7 registered contracting entity',
          'In-house sand, aggregate & material supply chain',
          'Backed by owned heavy construction machinery',
          'Residential, commercial & utility-sector work',
        ],
      },
    ] as OfferingItem[],
  },

  filterMedia: {
    eyebrow: 'Filter Media Engineering',
    heading: 'Inside a Multi-Layer Filtration Bed',
    subtitle:
      'See how our graded silica sand, filter gravel, and rounded support pebbles stack inside gravity sand filters and purification tanks to clarify water smoothly.',
    diagramNote:
      'Illustrative cross-section diagram. Custom sieve sizes and project specifications are available on request.',
    ctaLabel: 'Order Filter Media',
    layers: [
      {
        id: 'fine-silica',
        order: 1,
        name: 'Fine Silica Filter Sand',
        sizeRange: '0.4–0.8 mm',
        role: 'Primary fine filtration layer',
        useCase:
          'Forms the upper filtration zone that captures suspended sediment and turbidity as raw water enters the bed. Supplied in standard and custom sieve sizes.',
        depthLabel: 'Layer 1 · Top Zone',
        fillColor: '#D4B483',
      },
      {
        id: 'coarse-silica',
        order: 2,
        name: 'Coarse Graded Silica Sand',
        sizeRange: '0.8–1.6 mm',
        role: 'Secondary percolation layer',
        useCase:
          'Maintains steady hydraulic flow while preventing finer top-layer grains from migrating downward into the gravel strata.',
        depthLabel: 'Layer 2 · Upper Mid',
        fillColor: '#BA9662',
      },
      {
        id: 'fine-gravel',
        order: 3,
        name: 'Fine Filter Gravel',
        sizeRange: '2.0–4.0 mm',
        role: 'Transition & media support',
        useCase:
          'Stabilizes the silica bed beneath during continuous gravity filtration and backwash cycles across municipal and industrial plants.',
        depthLabel: 'Layer 3 · Transition',
        fillColor: '#64748B',
      },
      {
        id: 'coarse-gravel',
        order: 4,
        name: 'Coarse Filter Gravel',
        sizeRange: '4.0–8.0 mm',
        role: 'Flow distribution layer',
        useCase:
          'Ensures even flow distribution across the chamber for water boards, power-plant gravity sand filters, and large filtration units.',
        depthLabel: 'Layer 4 · Lower Support',
        fillColor: '#334155',
      },
      {
        id: 'support-pebbles',
        order: 5,
        name: 'Base Support Pebbles',
        sizeRange: '8.0–16.0 mm',
        role: 'Underdrain foundation layer',
        useCase:
          'Rounded, hard-wearing pebbles protecting underdrain nozzles and allowing clear water to exit unimpeded.',
        depthLabel: 'Layer 5 · Base Outlet',
        fillColor: '#1E3A8A',
      },
    ] as FilterLayer[],
  },

  otherServices: {
    eyebrow: 'Additional Capabilities',
    heading: 'Other Services We Provide',
    subtitle:
      'Beyond everyday aggregate and filter-media supply, clients rely on Ariyarathna Suppliers & Constructions for transport, machinery, custom screening, and site support.',
    items: [
      {
        id: 'svc-delivery',
        icon: 'truck',
        title: 'Islandwide Bulk Delivery & Transport',
        description:
          'Coordinated tipper-load and bagged transport directly from our Nawagamuwa yard to Colombo suburbs, industrial zones, and project sites nationwide.',
        category: 'Sand & Aggregates',
        ctaLabel: 'Check delivery cost',
      },
      {
        id: 'svc-machinery',
        icon: 'wrench',
        title: 'Heavy Construction Machinery & Equipment',
        description:
          'CIDA-listed heavy construction machinery and equipment ownership supporting site operations, material handling, and civil contract execution.',
        category: 'Machinery & Transport',
        ctaLabel: 'Inquire machinery',
      },
      {
        id: 'svc-screening',
        icon: 'layers',
        title: 'Custom Sieve Grading & Sizing',
        description:
          'Tailored screening of silica sand, filter gravel, and pebbles to match municipal tender documents, laboratory specs, and treatment-plant designs.',
        category: 'Filter Media',
        ctaLabel: 'Send grading spec',
      },
      {
        id: 'svc-contracting',
        icon: 'compass',
        title: 'End-to-End Civil Contracting',
        description:
          'CIDA Grade C7 building and infrastructure contracting backed by direct material supply so projects stay aligned on quality and schedule.',
        category: 'Civil Construction',
        ctaLabel: 'Discuss a project',
      },
      {
        id: 'svc-property',
        icon: 'warehouse',
        title: 'Industrial Land & Warehouse Enquiries',
        description:
          'Periodic commercial factory, workshop, and warehouse space availability in the Ranala / Jalthara area — contact us directly for current openings.',
        category: 'Other / Property Inquiry',
        ctaLabel: 'Ask availability',
      },
      {
        id: 'svc-tender',
        icon: 'phone',
        title: 'Tender & Institutional Supply Quotations',
        description:
          'Formal quotations and verified CIDA / NWSDB registration credentials prepared for water boards, utilities, factories, and corporate procurement teams.',
        category: 'Filter Media',
        ctaLabel: 'Request tender quote',
      },
    ] as OtherServiceItem[],
  },

  order: {
    eyebrow: 'Place an Order',
    heading: 'Get a Fast Quote & Order Direct',
    text: 'Choose your material, share approximate quantities and site location, and send your formatted order inquiry straight to our dispatch team on WhatsApp — or call us directly.',
    steps: [
      {
        num: '1',
        title: 'Choose Material & Size',
        detail: 'Pick filter media, sand & aggregates, decorative stones, or construction.',
      },
      {
        num: '2',
        title: 'Receive Clear Quote',
        detail: 'We confirm unit pricing, grading, and delivery transport from Nawagamuwa.',
      },
      {
        num: '3',
        title: 'Fast Dispatch to Site',
        detail: 'Scheduled delivery across Sri Lanka or direct collection 7 days a week.',
      },
    ],
    categories: [
      { value: 'Filter Media' as QuoteCategory, hint: 'Silica sand, gravel & pebbles' },
      { value: 'Sand & Aggregates' as QuoteCategory, hint: 'River sand & crushed metal' },
      { value: 'Decorative Stones' as QuoteCategory, hint: 'Garden & landscape pebbles' },
      { value: 'Civil Construction' as QuoteCategory, hint: 'CIDA Grade C7 contracting' },
      { value: 'Machinery & Transport' as QuoteCategory, hint: 'Bulk tipper & heavy equipment' },
      { value: 'Other / Property Inquiry' as QuoteCategory, hint: 'Industrial space or tenders' },
    ],
    fields: {
      categoryLabel: 'What do you need?',
      quantityLabel: 'Estimated Quantity / Scope',
      quantityPlaceholder: 'e.g., 4 cubes, 10 tons, 50 bags, or tender details',
      locationLabel: 'Delivery Town / Site Location',
      locationPlaceholder: 'e.g., Kaduwela, Malabe, Colombo 07, or Puttalam',
      nameLabel: 'Name or Company',
      namePlaceholder: 'e.g., Kamal Perera / Perera Builders',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g., 077 123 4567',
    },
    submitButton: 'Send Order Inquiry via WhatsApp',
  },

  contact: {
    eyebrow: 'Visit & Contact',
    heading: 'Nawagamuwa Yard & Dispatch Desk',
    subtitle:
      'Open seven days a week for direct collections, filter media inspections, formal quotations, and islandwide order dispatch.',
    address: 'No. 871, Modarawaththa, Nawagamuwa, Ranala, 10654, Sri Lanka',
    phones: [
      {
        display: '076 096 2574',
        e164: '+94760962574',
        telHref: 'tel:+94760962574',
        waHref: 'https://wa.me/94760962574',
        label: 'Primary Order & WhatsApp Line',
      },
      {
        display: '071 442 5545',
        e164: '+94714425545',
        telHref: 'tel:+94714425545',
        waHref: 'https://wa.me/94714425545',
        label: 'Direct Mobile & WhatsApp',
      },
      {
        display: '077 313 3397',
        e164: '+94773133397',
        telHref: 'tel:+94773133397',
        label: 'Registry / Office Mobile',
      },
      {
        display: '011 240 8413',
        e164: '+94112408413',
        telHref: 'tel:+94112408413',
        label: 'Office Landline',
      },
    ],
    email: 'ariyarathnasuppliers@gmail.com',
    hours: 'Monday to Sunday, 7:30 AM – 5:00 PM',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+871+Modarawaththa+Nawagamuwa+Ranala+10654+Sri+Lanka',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Modarawaththa,+Nawagamuwa,+10654,+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  footer: {
    illustrativeNotice:
      'Imagery note: Material sequences, product visuals, and filtration diagrams on this website are illustrative representations. Public registry and tender references are sourced from cida.gov.lk, waterboard.lk, and ceb.lk.',
    rightsPrefix: 'Ariyarathna Suppliers & Constructions Pvt Ltd. EST. 1994 · Nawagamuwa, Sri Lanka.',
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
    'Hello Ariyarathna Suppliers & Constructions,',
    'I would like to place an order / request a quotation:',
    '',
    `• Name / Company: ${data.name.trim() || '[Not provided]'}`,
    `• Phone / WhatsApp: ${data.phone.trim() || '[Not provided]'}`,
    `• Category: ${data.category}`,
    `• Quantity / Scope: ${data.quantity.trim() || '[Not provided]'}`,
    `• Delivery Town / Site: ${data.location.trim() || '[Not provided]'}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppQuoteUrl(data: QuoteFormData): string {
  const text = encodeURIComponent(buildWhatsAppQuoteMessage(data));
  return `https://wa.me/${siteContent.company.whatsappPrimaryDigits}?text=${text}`;
}
