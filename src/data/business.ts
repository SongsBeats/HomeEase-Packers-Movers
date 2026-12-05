export const business = {
  name: 'HomeEase Packers & Movers',
  shortName: 'HomeEase',
  tagline: 'Packers & Movers',
  phoneDisplay: '+91 77994 51430',
  phoneTel: 'tel:+917799451430',
  phoneRaw: '917799451430',
  whatsappUrl: 'https://wa.me/917799451430',
  email: null as string | null,
  address: {
    line1: 'H.No. 12-1-526/3, Anand Nagar, Bandlaguda',
    line2: 'Nagole, Hyderabad, Telangana – 500068',
    country: 'India',
    full: 'H.No. 12-1-526/3, Anand Nagar, Bandlaguda, Nagole, Hyderabad, Telangana – 500068, India.',
  },
  city: 'Hyderabad',
  locality: 'Bandlaguda, Nagole',
  state: 'Telangana',
  postalCode: '500068',
  country: 'IN',
  description:
    'Packing and moving services for home and office relocation in Hyderabad, based in Anand Nagar, Bandlaguda, Nagole.',
  // Replace with the Google Business Profile share link once the listing is live.
  mapEmbedUrl:
    'https://www.google.com/maps?q=H.No.+12-1-526/3,+Anand+Nagar,+Bandlaguda,+Nagole,+Hyderabad,+Telangana+500068&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=H.No.+12-1-526/3,+Anand+Nagar,+Bandlaguda,+Nagole,+Hyderabad,+Telangana+500068',
} as const;

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'Contact', path: '/contact' },
] as const;

export const serviceAreas = [
  'Bandlaguda, Nagole',
  'Nagole',
  'Anand Nagar',
  'Mansoorabad',
  'LB Nagar',
  'Uppal',
  'Kothapet',
  'Dilsukhnagar',
  'Habsiguda',
  'Boduppal',
] as const;

export type ServiceItem = {
  id: string;
  number: string;
  title: string;
  description: string;
  whatsappMessage: string;
  image?: string;
  featured?: boolean;
};

export const services: ServiceItem[] = [
  {
    id: 'home-shifting',
    number: '01',
    title: 'Home Shifting',
    description:
      'Help with planning the movement of household belongings, furniture, and appliances to your next home.',
    whatsappMessage:
      'Hello, I would like to discuss a home shifting enquiry with HomeEase Packers & Movers.',
    image: '/images/home-shifting.jpg',
    featured: true,
  },
  {
    id: 'office-relocation',
    number: '02',
    title: 'Office Relocation',
    description:
      'Moving support for office furniture, equipment, and business belongings within Hyderabad.',
    whatsappMessage:
      'Hello, I would like to discuss an office relocation enquiry with HomeEase Packers & Movers.',
    image: '/images/office-relocation.jpg',
    featured: true,
  },
  {
    id: 'local-moving',
    number: '03',
    title: 'Local Moving',
    description:
      'Relocation services within Hyderabad and nearby areas served from Bandlaguda, Nagole.',
    whatsappMessage:
      'Hello, I would like to discuss a local moving enquiry within Hyderabad.',
  },
  {
    id: 'long-distance',
    number: '04',
    title: 'Long-Distance Moving',
    description:
      'Transportation support for moves between cities, subject to service availability for your route.',
    whatsappMessage:
      'Hello, I would like to discuss a long-distance moving enquiry and check if my route is covered.',
  },
  {
    id: 'packing-unpacking',
    number: '05',
    title: 'Packing & Unpacking',
    description:
      'Packing assistance to help prepare belongings for transportation, with unpacking support as needed.',
    whatsappMessage:
      'Hello, I would like to discuss packing and unpacking support for my move.',
  },
  {
    id: 'loading-unloading',
    number: '06',
    title: 'Loading & Unloading',
    description:
      'Assistance with moving packed goods between the property and the transport vehicle.',
    whatsappMessage:
      'Hello, I would like to discuss loading and unloading assistance for my relocation.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Tell Us About Your Move',
    description:
      'Share the current location, destination, moving date, and requirements.',
  },
  {
    number: '02',
    title: 'Discuss Your Requirements',
    description:
      'Explain the items to be moved and the type of service needed.',
  },
  {
    number: '03',
    title: 'Receive a Quote',
    description:
      'Discuss the expected costs and scope of service with the business.',
  },
  {
    number: '04',
    title: 'Schedule Your Move',
    description:
      'Confirm the date and arrangements directly with the business.',
  },
] as const;

export const whyChoosePoints = [
  {
    title: 'Thoughtful Handling',
    description:
      'Careful attention to belongings during packing, loading, and relocation.',
  },
  {
    title: 'Practical Moving Support',
    description:
      'Clear guidance to help you understand the services your move may need.',
  },
  {
    title: 'Clear Communication',
    description:
      'Straightforward discussion of requirements, timing, and next steps.',
  },
  {
    title: 'Convenient Enquiries',
    description:
      'Reach out easily by phone or WhatsApp to discuss your relocation.',
  },
] as const;

export const trustItems = [
  'Home & Office Relocation',
  'Packing & Moving',
  'Local Transportation',
  'Enquiry Support',
] as const;

// ---------------------------------------------------------------------------
// Business hours (confirmed by the owner): open all 7 days, 6:00 AM - 10:00 PM.
// Everything on the site (footer, contact page, JSON-LD schema) reads from here.
// ---------------------------------------------------------------------------

export const businessHours = {
  /** Human readable rows shown on the site. */
  rows: [{ days: 'Monday - Sunday', hours: '6:00 AM - 10:00 PM' }],
  /** Machine readable rows used for schema.org openingHoursSpecification. */
  schema: [
    {
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '06:00',
      closes: '22:00',
    },
  ],
} as const;

/**
 * TODO(owner): exact latitude/longitude of the office from Google Maps. Until
 * `confirmed` is true, geo is left out of the structured data.
 */
export const geo = {
  confirmed: false,
  latitude: 0,
  longitude: 0,
} as const;

/** Live website URL (no trailing slash). Used for canonical, og:url, schema and sitemap. */
export const siteUrl =
  'https://homeease-packers-movers.vercel.app';

/** Pre-filled WhatsApp opening message used by the floating button and Call/WhatsApp buttons. */
export const whatsappDefaultMessage =
  'Hello, I would like to enquire about packing and moving services with HomeEase Packers & Movers.';
