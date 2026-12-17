// ============================================================================
// EVELYN ROSE WEDDINGS — CENTRALIZED CONTENT & BRAND PLACEHOLDERS
// Edit SITE_CONFIG below to customize business name, city, contact details,
// packages, portfolio photos, real weddings, venues, testimonials, and blog.
// ============================================================================

export const IMAGES = {
  ceremonyGarden: '/src/assets/images/hero_ceremony_garden_1797529341533.jpg',
  receptionCandlelit: '/src/assets/images/hero_reception_candlelit_1797529343058.jpg',
  coupleGolden: '/src/assets/images/couple_portrait_golden_1797529343129.jpg',
  founderStudio: '/src/assets/images/founder_portrait_studio_1797529345148.jpg',
  floralBouquet: '/src/assets/images/floral_bouquet_editorial_1797529344514.jpg',
  venueEstate: '/src/assets/images/venue_historic_estate_1797529344385.jpg',
} as const;

export const SITE_CONFIG = {
  businessName: 'Evelyn Rose Weddings',
  shortWordmark: 'Evelyn Rose',
  tagline: 'Your Love Story, Beautifully Told.',
  cityState: 'Austin, TX',
  serviceArea: 'Austin, Texas Hill Country & Destination Weddings Across the United States',
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@evelynroseweddings.com',
  instagramHandle: '@evelynroseweddings',
  instagramUrl: '#instagram',
  studioAddress: '1408 South Congress Ave, Suite 210, Austin, TX 78704',
  officeHours: [
    { days: 'Tuesday – Friday', hours: '9:30 AM – 6:00 PM CST' },
    { days: 'Saturday', hours: '10:00 AM – 4:00 PM (By Appointment)' },
    { days: 'Sunday – Monday', hours: 'Reserved for Wedding Weekends & Rest' },
  ],
  founder: {
    name: 'Evelyn Montgomery',
    title: 'Founder & Creative Director',
    yearsExperience: 12,
    weddingsProduced: 240,
    bio: 'After a decade producing estate celebrations across Texas, California, and New England, Evelyn founded Evelyn Rose Weddings to bring calm logistics, heirloom floral artistry, and heartfelt hospitality to modern American couples.',
    quote: 'A truly unforgettable wedding feels unhurried—where every candle, song, and quiet glance between you feels completely your own.',
    image: IMAGES.founderStudio,
  },
  awards: [
    { label: 'The Knot Best of Weddings', detail: '2021 – 2026 Hall of Fame' },
    { label: 'Zola Couples’ Choice Award', detail: 'Top 2% US Planners' },
    { label: '185+ Five-Star Reviews', detail: 'Verified Couples Across 14 States' },
    { label: '12+ Years Experience', detail: '240+ Bespoke Celebrations' },
  ],
  featuredIn: [
    'Martha Stewart Weddings',
    'The Knot',
    'Zola',
    'Style Me Pretty',
    'Brides',
    'Over The Moon',
  ],
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  location: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: IMAGES.ceremonyGarden,
    alt: 'Outdoor garden wedding ceremony beneath live oak trees with ivory and dusty rose floral arch',
    eyebrow: 'Full-Service Wedding Planning & Design',
    headline: 'Your Love Story, Beautifully Told.',
    subheadline: 'Bespoke wedding planning, floral artistry, and seamless celebration direction in Austin, TX and destination estates nationwide.',
    location: 'Austin, Texas',
  },
  {
    id: 'slide-2',
    image: IMAGES.receptionCandlelit,
    alt: 'Candlelit glass conservatory reception table dressed with dusty rose garden roses and plum linens',
    eyebrow: 'Heirloom Tablescapes & Florals',
    headline: 'Timeless Gatherings Crafted With Warmth.',
    subheadline: 'From rehearsal dinner welcome to the final sparkler farewell, every detail is thoughtfully orchestrated around your guests.',
    location: 'Napa Valley & Hill Country',
  },
  {
    id: 'slide-3',
    image: IMAGES.venueEstate,
    alt: 'Historic limestone estate and glass pavilion illuminated at twilight for an evening wedding reception',
    eyebrow: 'Private Estates & Destination Weekends',
    headline: 'Effortless Celebrations From Yes to Forever.',
    subheadline: 'Trusted by 240+ couples for calm timeline management, transparent USD budgeting, and editorial visual storytelling.',
    location: 'Charleston, Hudson Valley & Aspen',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  idealFor: string;
  startingAt: string;
  image: string;
  imagePosition?: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-planning',
    number: '01',
    title: 'Full-Service Planning & Design',
    summary: 'Complete end-to-end stewardship from venue scouting and vendor curation to custom aesthetic design and multi-day weekend execution.',
    idealFor: 'Couples planning 9–18 months out or hosting a multi-day destination weekend.',
    startingAt: '$14,500',
    image: IMAGES.ceremonyGarden,
    deliverables: [
      'Venue scouting, contract review, and site walk-throughs',
      'Custom visual design deck, floor plans, and linen/tabletop curation',
      'Full vendor sourcing, negotiation, and payment schedule tracking',
      'Master wedding weekend timeline, rehearsal dinner coordination, and full-day team',
    ],
  },
  {
    id: 'partial-planning',
    number: '02',
    title: 'Partial Planning & Styling',
    summary: 'Collaborative guidance for couples who have secured their venue and core date, but want expert design refinement and trusted vendor pairing.',
    idealFor: 'Couples 5–9 months before their wedding who want design cohesion and logistical peace of mind.',
    startingAt: '$8,500',
    image: IMAGES.receptionCandlelit,
    deliverables: [
      'Bespoke design polish, palette harmonization, and rental selection',
      'Targeted vendor recommendations for remaining open categories',
      'Two in-person or studio planning milestones plus final floor plan audit',
      'Complete 60-day transition into full wedding week management',
    ],
  },
  {
    id: 'day-of-coordination',
    number: '03',
    title: 'Month-Of & Wedding Day Direction',
    summary: 'Seamless logistical takeover starting 6–8 weeks prior so you, your fiancé, and your bridal party can be wholly present on your wedding day.',
    idealFor: 'Organized couples who planned their vendor team and want polished professional execution.',
    startingAt: '$4,800',
    image: IMAGES.coupleGolden,
    imagePosition: 'object-top',
    deliverables: [
      'Vendor contract audit and 45-day confirmation outreach',
      'Detailed minute-by-minute ceremony & reception production schedule',
      'Rehearsal direction for family and bridal party',
      'Lead planner + 2 on-site coordinators for up to 12 hours on wedding day',
    ],
  },
  {
    id: 'decor-florals',
    number: '04',
    title: 'Bespoke Florals & Decor Studio',
    summary: 'In-house botanical artistry featuring garden roses, seasonal ranunculus, ceremony installations, and candlelit tablescapes.',
    idealFor: 'Couples seeking cohesive, sculptural floral arrangements paired with curated rentals.',
    startingAt: '$5,200',
    image: IMAGES.floralBouquet,
    deliverables: [
      'Bridal bouquet, bridal party florals, and boutonnieres',
      'Ceremony arches, meadow aisles, and suspended greenery installations',
      'Reception compotes, bud vases, taper candles, and textile styling',
      'Dedicated studio setup, room flip, and late-night floral breakdown',
    ],
  },
  {
    id: 'photography',
    number: '05',
    title: 'Editorial Photography & Film',
    summary: 'Light-filled film and digital storytelling capturing quiet emotional glances, heirloom portraits, and the joyful energy of the dance floor.',
    idealFor: 'Couples who value natural, timeless imagery without stiff posing.',
    startingAt: '$6,400',
    image: IMAGES.coupleGolden,
    imagePosition: 'object-center',
    deliverables: [
      'Complimentary 90-minute engagement session in Austin or destination',
      '8–10 hours of dual-photographer coverage on wedding day',
      'Curated online gallery within 6 weeks plus fine-art heirloom print album',
      'Optional Super 8mm or 4K highlight film pairing',
    ],
  },
  {
    id: 'venue-hire',
    number: '06',
    title: 'Private Estate & Venue Curation',
    summary: 'Access to our exclusive Austin glasshouse pavilion and vetted historic estates across Texas, California, and the Carolinas.',
    idealFor: 'Couples seeking architectural beauty, garden ceremony lawns, and indoor rain-plan elegance.',
    startingAt: '$9,200',
    image: IMAGES.venueEstate,
    deliverables: [
      'Private full-day estate access for up to 220 seated reception guests',
      'Separate bridal suite, groom’s lounge, and catering prep kitchen',
      'Garden courtyard ceremony lawn plus climate-controlled conservatory',
      'Valet coordination, security, and cross-back wooden guest seating included',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    subtitle: 'Vision, Date & Priorities',
    description: 'We meet over espresso or video call to learn your story, review realistic USD investment ranges, and confirm availability for your wedding weekend.',
  },
  {
    step: '02',
    title: 'Planning',
    subtitle: 'Venues, Vendors & Budget',
    description: 'Together we establish your master budget, book vetted local and destination partners, and keep every milestone calm and ahead of schedule.',
  },
  {
    step: '03',
    title: 'Design',
    subtitle: 'Florals, Textiles & Atmosphere',
    description: 'From custom mood boards and floral mockups to napkin folds and lighting plans, we translate your personal taste into a cohesive sensory experience.',
  },
  {
    step: '04',
    title: 'Wedding Day',
    subtitle: 'Unhurried Presence',
    description: 'Our producers manage every delivery, cue, toast, and room transition silently behind the scenes so you savor every moment with the people you love.',
  },
];

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  recommended?: boolean;
  timelineStart: string;
  summary: string;
  inclusions: string[];
  addOns: string[];
}

export const PACKAGES: PackageTier[] = [
  {
    id: 'essential',
    name: 'Essential Coordination',
    subtitle: 'Month-Of Management & Rehearsal Direction',
    price: 4800,
    priceLabel: '$4,800',
    timelineStart: 'Starts 8 weeks prior',
    summary: 'Built for thoughtful couples who have booked their venue and vendors and want an experienced lead team to run the entire wedding weekend seamlessly.',
    inclusions: [
      'Comprehensive vendor contract review & 45-day confirmation handoff',
      'Custom master production timeline & seating chart layout check',
      '1-hour ceremony rehearsal direction for bridal party & family',
      'Lead Coordinator + 1 Assistant for 10 hours on wedding day',
      'Full ceremony cueing, vendor load-in supervision & decor placement',
      'Emergency bridal suite kit & end-of-night gift/personal item pack-up',
    ],
    addOns: ['Rehearsal Dinner Coverage (+$950)', 'Extra Production Assistant (+$550)'],
  },
  {
    id: 'signature',
    name: 'Signature Planning & Design',
    subtitle: 'Partial Planning, Styling & Full Execution',
    price: 8500,
    priceLabel: '$8,500',
    recommended: true,
    timelineStart: 'Starts 6–9 months prior',
    summary: 'Our most loved partnership—combining bespoke aesthetic design direction, strategic vendor sourcing, and dedicated wedding week orchestration.',
    inclusions: [
      'Custom visual design concept board, floral direction & linen palette',
      'Curated matching for up to 5 remaining key wedding vendors',
      '4 structured studio planning sessions + venue walk-through',
      'Guest RSVP & room-block tracking support plus floor plan drafting',
      'Rehearsal dinner styling & ceremony rehearsal direction',
      'Lead Planner + 2 Coordinators for 12 hours on wedding day',
    ],
    addOns: ['In-House Bouquet & Centerpiece Package (+$3,800)', 'Sunday Farewell Brunch (+$1,200)'],
  },
  {
    id: 'luxury',
    name: 'Luxury Full-Service Atelier',
    subtitle: 'Complete Planning, Bespoke Design & Multi-Day Weekend',
    price: 14500,
    priceLabel: '$14,500+',
    timelineStart: 'Starts 12–18 months prior',
    summary: 'White-glove concierge planning from engagement celebration to post-wedding brunch—crafted for estate weekends and destination weddings nationwide.',
    inclusions: [
      'Unlimited studio consultations, venue scouting & contract negotiation',
      'Dedicated USD budget stewarding with monthly itemized reconciliation',
      'Full creative direction: custom stationery suite, tabletop & floral blueprint',
      'Welcome party, rehearsal dinner & farewell brunch logistics',
      'Private travel, hotel block & VIP guest concierge coordination',
      'Lead Planner + 3 Production Specialists throughout the entire weekend',
    ],
    addOns: ['Custom Tenting & Architectural Lighting (+Custom)', 'Destination Travel Stipend (At Cost)'],
  },
];

export type GalleryCategory = 'All' | 'Ceremony' | 'Reception' | 'Decor' | 'Florals' | 'Portraits';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  photographer: string;
  image: string;
  imagePosition?: string;
  aspect: 'tall' | 'wide' | 'square';
  caption: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Live Oak Garden Vows',
    category: 'Ceremony',
    location: 'Dripping Springs, TX',
    photographer: 'Evelyn Rose Studio',
    image: IMAGES.ceremonyGarden,
    aspect: 'wide',
    caption: 'An asymmetrical arch of ivory garden roses and blush ranunculus framing golden-hour vows beneath 200-year-old live oaks.',
  },
  {
    id: 'port-2',
    title: 'Conservatory Taper Candle Dinner',
    category: 'Reception',
    location: 'Austin, TX',
    photographer: 'Clara Vance Film',
    image: IMAGES.receptionCandlelit,
    aspect: 'wide',
    caption: 'Long banquet tables dressed in raw ivory gauze, deep plum cloth napkins, and clusters of garden blooms inside the glasshouse.',
  },
  {
    id: 'port-3',
    title: 'Meadow Golden Hour Portraits',
    category: 'Portraits',
    location: 'Texas Hill Country',
    photographer: 'Evelyn Rose Studio',
    image: IMAGES.coupleGolden,
    imagePosition: 'object-top',
    aspect: 'tall',
    caption: 'Post-ceremony portraits among spring wildflowers before joining guests for champagne cocktails on the terrace.',
  },
  {
    id: 'port-4',
    title: 'Heirloom Rose & Ranunculus Bouquet',
    category: 'Florals',
    location: 'Austin Design Studio',
    photographer: 'Evelyn Rose Studio',
    image: IMAGES.floralBouquet,
    aspect: 'square',
    caption: 'Hand-tied garden roses, sweet peas, and olive sprigs finished with hand-dyed dusty rose silk ribbon.',
  },
  {
    id: 'port-5',
    title: 'Twilight Courtyard Pavilion',
    category: 'Decor',
    location: 'Fredericksburg, TX',
    photographer: 'Julian Mercer Photo',
    image: IMAGES.venueEstate,
    aspect: 'wide',
    caption: 'Limestone garden walls strung with warm café lighting welcoming 160 guests from cocktail hour into dinner.',
  },
  {
    id: 'port-6',
    title: 'Studio Floral Sculpting',
    category: 'Florals',
    location: 'South Congress Studio',
    photographer: 'Evelyn Rose Studio',
    image: IMAGES.founderStudio,
    imagePosition: 'object-top',
    aspect: 'tall',
    caption: 'Morning floral preparation pairing soft peach-blush blooms with eucalyptus for an intimate estate celebration.',
  },
  {
    id: 'port-7',
    title: 'Deep Plum Place Settings',
    category: 'Decor',
    location: 'Napa Valley, CA',
    photographer: 'Clara Vance Film',
    image: IMAGES.receptionCandlelit,
    imagePosition: 'object-bottom',
    aspect: 'square',
    caption: 'Bespoke letterpress dinner menus tucked into deep plum linen napkins with vintage crystal stemware.',
  },
  {
    id: 'port-8',
    title: 'Garden Aisle Processional',
    category: 'Ceremony',
    location: 'Charleston, SC',
    photographer: 'Julian Mercer Photo',
    image: IMAGES.ceremonyGarden,
    imagePosition: 'object-center',
    aspect: 'square',
    caption: 'Cross-back oak chairs lined with hurricane pillar candles leading toward the floral ceremony canopy.',
  },
];

export interface RealWedding {
  slug: string;
  couple: string;
  title: string;
  date: string;
  location: string;
  venue: string;
  guestCount: number;
  season: string;
  coverImage: string;
  storyLead: string;
  storyBody: string[];
  palette: string[];
  vendors: { role: string; name: string }[];
  gallery: { image: string; caption: string; position?: string }[];
  testimonial: {
    quote: string;
    author: string;
  };
}

export const REAL_WEDDINGS: RealWedding[] = [
  {
    slug: 'claire-and-benjamin-austin',
    couple: 'Claire & Benjamin',
    title: 'An Oak-Canopy Garden Celebration in Austin',
    date: 'October 18, 2025',
    location: 'Austin, TX',
    venue: 'Villa Del Lago Conservatory',
    guestCount: 165,
    season: 'Autumn',
    coverImage: IMAGES.ceremonyGarden,
    storyLead: 'Claire and Benjamin dreamed of an unhurried outdoor ceremony beneath Texas live oaks followed by a candlelit conservatory dinner.',
    storyBody: [
      'When Claire and Benjamin first visited our South Congress studio, they knew two things immediately: they wanted their 165 guests from Boston and Houston to feel genuinely cared for, and they loved the interplay of soft blush florals with deep plum linen accents.',
      'Over 11 months of planning, we curated a weekend beginning with a welcoming Hill Country taco and margarita courtyard social on Friday evening, culminating in Saturday afternoon vows under a sculptural floral arch.',
      'As twilight fell, guests stepped inside the glass conservatory where rows of tall taper candles, crystal coupes, and lush low floral compotes set the tone for five hours of heartfelt toasts and live jazz.',
    ],
    palette: ['Soft Ivory', 'Dusty Rose', 'Deep Plum', 'Sage Eucalyptus'],
    vendors: [
      { role: 'Planning & Florals', name: 'Evelyn Rose Weddings' },
      { role: 'Venue', name: 'Villa Del Lago Conservatory, Austin' },
      { role: 'Photography', name: 'Evelyn Rose Photography Collective' },
      { role: 'Catering', name: 'Rosemary & Rye Hospitality' },
      { role: 'Live Band', name: 'The Barton Springs Octet' },
      { role: 'Stationery', name: 'Copper & Linen Press' },
    ],
    gallery: [
      { image: IMAGES.ceremonyGarden, caption: 'Vows beneath the ancient oak canopy and asymmetrical floral arch.' },
      { image: IMAGES.receptionCandlelit, caption: 'Long wooden banquet tables glowing inside the conservatory.' },
      { image: IMAGES.floralBouquet, caption: 'Claire’s garden rose, ranunculus, and sweet pea bridal bouquet.' },
      { image: IMAGES.coupleGolden, caption: 'Quiet golden hour portraits just after the ceremony.', position: 'object-top' },
    ],
    testimonial: {
      quote: 'Evelyn and her team anticipated every detail before we even thought to ask. Walking into the candlelit conservatory felt like stepping inside a dream we didn’t have to manage for a single second.',
      author: 'Claire & Benjamin R.',
    },
  },
  {
    slug: 'hannah-and-lucas-hill-country',
    couple: 'Hannah & Lucas',
    title: 'Limestone Courtyard Romance at Dusk',
    date: 'April 12, 2025',
    location: 'Fredericksburg, TX',
    venue: 'The Mercer Limestone Estate',
    guestCount: 130,
    season: 'Spring',
    coverImage: IMAGES.venueEstate,
    storyLead: 'A spring wildflower weekend merging historic Texas limestone architecture with heirloom Italian-inspired courtyard dining.',
    storyBody: [
      'Hannah and Lucas wanted a three-day retreat where their closest friends and family could slow down over local wine, acoustic strings, and long communal meals.',
      'We designed an ivory and dusty rose floral palette echoed across the estate’s lavender garden beds, bringing guests from an intimate courtyard cocktail hour into the timber-and-glass pavilion as dusk settled over the cypress trees.',
    ],
    palette: ['Warm Ivory', 'Blush Silk', 'Limestone Taupe', 'Olive Sage'],
    vendors: [
      { role: 'Full Planning & Design', name: 'Evelyn Rose Weddings' },
      { role: 'Venue', name: 'The Mercer Limestone Estate' },
      { role: 'Catering & Wine', name: 'Pedernales Table Co.' },
      { role: 'Rentals', name: 'Marquee Event Rentals' },
    ],
    gallery: [
      { image: IMAGES.venueEstate, caption: 'String lights glowing across the limestone courtyard at dusk.' },
      { image: IMAGES.coupleGolden, caption: 'Wildflower meadow portraits at sunset.', position: 'object-top' },
      { image: IMAGES.floralBouquet, caption: 'Heirloom bridal florals resting on travertine stone.' },
    ],
    testimonial: {
      quote: 'Our guests are still talking about how relaxed and personal the entire weekend felt. Hiring Evelyn Rose was easily our best wedding decision.',
      author: 'Hannah & Lucas M.',
    },
  },
  {
    slug: 'olivia-and-nathan-napa',
    couple: 'Olivia & Nathan',
    title: 'Candlelit Glasshouse Dinner & Wildflower Vows',
    date: 'September 6, 2025',
    location: 'St. Helena, CA',
    venue: 'Conservatory at Meadowbrook',
    guestCount: 110,
    season: 'Late Summer',
    coverImage: IMAGES.receptionCandlelit,
    storyLead: 'Destination planning for an Austin couple celebrating among northern California’s gardens and glasshouse pavilions.',
    storyBody: [
      'Planning from Texas for a California celebration required meticulous logistics, vendor vetting, and travel concierge coordination for 110 out-of-state guests.',
      'Our team produced every floral recipe, linen pairing, and lighting cue remotely before flying in three days early to oversee studio setup and rehearsal dinner hospitality.',
    ],
    palette: ['Cream', 'Mauve Rose', 'Plum Velvet', 'Garden Green'],
    vendors: [
      { role: 'Destination Planning', name: 'Evelyn Rose Weddings' },
      { role: 'Floral Design', name: 'Evelyn Rose Florals & Local Growers' },
      { role: 'Strings & Jazz', name: 'Sonoma Quartet' },
    ],
    gallery: [
      { image: IMAGES.receptionCandlelit, caption: 'Candlelit banquet seating beneath hanging garden florals.' },
      { image: IMAGES.ceremonyGarden, caption: 'Afternoon vows surrounded by roses and eucalyptus.' },
      { image: IMAGES.floralBouquet, caption: 'Soft mauve sweet peas and ranunculus for the bridal party.' },
    ],
    testimonial: {
      quote: 'Planning a destination wedding from two states away could have been overwhelming, yet every call with Evelyn left us energized and completely at ease.',
      author: 'Olivia & Nathan K.',
    },
  },
];

export interface VenuePartner {
  id: string;
  name: string;
  location: string;
  type: string;
  seatedCapacity: number;
  cocktailCapacity: number;
  startingRental: string;
  image: string;
  highlights: string[];
  description: string;
  spaces: { name: string; capacity: string; notes: string }[];
}

export const VENUES: VenuePartner[] = [
  {
    id: 'mercer-estate',
    name: 'The Mercer Limestone Estate & Glass Pavilion',
    location: 'Austin / Hill Country, TX',
    type: 'Flagship Private Estate (Exclusive Hire)',
    seatedCapacity: 220,
    cocktailCapacity: 275,
    startingRental: '$9,200',
    image: IMAGES.venueEstate,
    highlights: ['Rain-Plan Glass Pavilion', 'Manicured Lavender Courtyard', 'Private Bridal & Groom Suites', 'Midnight Curfew'],
    description: 'Our premier Austin partner estate combines sunlit limestone architecture, formal European-inspired gardens, and a climate-controlled timber-and-glass reception pavilion.',
    spaces: [
      { name: 'Cypress Courtyard Lawn', capacity: 'Up to 220 guests', notes: 'Ceremony seating with stone archway backdrop & shade oaks.' },
      { name: 'Timber & Glass Pavilion', capacity: 'Up to 220 seated', notes: 'Floor-to-ceiling windows, crystal chandeliers, built-in dance floor.' },
      { name: 'Limestone Terrace Lounge', capacity: 'Up to 250 standing', notes: 'Twilight cocktail hour with fire bowls and string lights.' },
    ],
  },
  {
    id: 'villa-conservatory',
    name: 'Villa Del Lago Conservatory',
    location: 'Westlake, Austin, TX',
    type: 'Botanical Glasshouse & Oak Lawn',
    seatedCapacity: 180,
    cocktailCapacity: 210,
    startingRental: '$8,400',
    image: IMAGES.receptionCandlelit,
    highlights: ['Hanging Floral Rigging Points', '200-Year-Old Live Oaks', 'On-Site Catering Kitchen', 'Valet Circle'],
    description: 'An airy conservatory wrapped in heritage glass panes, ideal for candlelit evening receptions and lush suspended botanical installations.',
    spaces: [
      { name: 'North Oak Meadow', capacity: 'Up to 200 guests', notes: 'Golden-hour garden vows framed by ancient live oaks.' },
      { name: 'Main Conservatory Hall', capacity: 'Up to 180 seated', notes: 'Accommodates long banquet tables and live reception band.' },
    ],
  },
  {
    id: 'charleston-garden',
    name: 'Magnolia Manor Courtyard (Destination Partner)',
    location: 'Charleston, SC · Napa, CA · Aspen, CO',
    type: 'Curated Destination Estates',
    seatedCapacity: 160,
    cocktailCapacity: 200,
    startingRental: '$10,500',
    image: IMAGES.ceremonyGarden,
    highlights: ['Weekend Buyout Options', 'On-Site Guest Cottages', 'Full Travel Concierge', 'Custom Tenting'],
    description: 'Through our national partner network, we bring full Austin planning and design teams to historic garden estates across South Carolina, California, Colorado, and New York.',
    spaces: [
      { name: 'Estate Garden Lawn', capacity: 'Up to 160 seated', notes: 'Ideal for sailcloth tented receptions and weekend welcome dinners.' },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  couple: string;
  weddingDate: string;
  venue: string;
  service: string;
  rating: number;
  image: string;
  imagePosition?: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    couple: 'Claire & Benjamin R.',
    weddingDate: 'October 2025',
    venue: 'Villa Del Lago Conservatory, Austin',
    service: 'Full-Service Planning & Florals',
    rating: 5,
    image: IMAGES.coupleGolden,
    imagePosition: 'object-top',
    quote: 'Evelyn Rose Weddings turned 11 months of planning into something genuinely joyful. Our budget stayed exact to the dollar, our florals took our breath away, and our parents actually got to relax and dance all night.',
  },
  {
    id: 'test-2',
    couple: 'Hannah & Lucas M.',
    weddingDate: 'April 2025',
    venue: 'The Mercer Limestone Estate',
    service: 'Signature Planning & Design',
    rating: 5,
    image: IMAGES.ceremonyGarden,
    quote: 'We had a vision board and zero idea how to coordinate 14 vendors. Evelyn pulled everything together with calm elegance, kept our bridal party laughing, and saved the day when wind shifted our ceremony start by 15 minutes.',
  },
  {
    id: 'test-3',
    couple: 'Olivia & Nathan K.',
    weddingDate: 'September 2025',
    venue: 'St. Helena Glasshouse, CA',
    service: 'Destination Full Planning',
    rating: 5,
    image: IMAGES.receptionCandlelit,
    quote: 'Every single vendor Evelyn recommended was extraordinary. Seeing the conservatory glowing with taper candles and dusty rose blooms when the doors opened is a memory we will carry forever.',
  },
  {
    id: 'test-4',
    couple: 'Sophia & Daniel T.',
    weddingDate: 'November 2025',
    venue: 'Austin Historic Courtyard',
    service: 'Essential Month-Of Coordination',
    rating: 5,
    image: IMAGES.floralBouquet,
    quote: 'Even with our month-of package, their attention to detail felt white-glove. They caught two catering timeline gaps we had missed and ran our rehearsal with warmth and poise.',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Planning Advice' | 'Budget & Timelines' | 'Floral & Design' | 'Real Inspiration';
  date: string;
  readTime: string;
  author: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'realistic-us-wedding-budget-guide-2026',
    title: 'How to Build a Realistic US Wedding Budget Without Hidden Surprises',
    category: 'Budget & Timelines',
    date: 'November 14, 2026',
    readTime: '6 min read',
    author: 'Evelyn Montgomery',
    coverImage: IMAGES.receptionCandlelit,
    excerpt: 'From catering service charges and sales tax to smart contingency buffers, here is how modern couples allocate every dollar cleanly.',
    content: [
      'The most common frustration newly engaged couples share during their first studio consultation is how quickly online wedding estimates miss real-world service charges, delivery fees, and state taxes.',
      'In markets like Austin, Charleston, and Napa Valley, venue and catering typically account for 42% to 48% of your total investment. Keeping a dedicated 7% contingency reserve prevents last-minute weather tenting or guest-count adjustments from causing financial stress.',
      'Before signing your first contract, decide on your non-negotiable guest experience priorities—whether that is live music, abundant candlelight and florals, or photography that feels like heirloom cinema—and let those three pillars guide your allocation.',
    ],
    takeaways: [
      'Reserve 7%–8% of total budget for weather backups, overtime, and final RSVP additions.',
      'Confirm whether catering quotes include 20%–24% service charge and local sales tax.',
      'Book your venue and full-service planner first so contract dates and load-in rules align.',
    ],
  },
  {
    slug: 'seasonal-floral-palette-ivory-dusty-rose-plum',
    title: 'Designing With Soft Ivory, Dusty Rose & Deep Plum Across Every Season',
    category: 'Floral & Design',
    date: 'October 28, 2026',
    readTime: '5 min read',
    author: 'Camille Laurent, Lead Floral Director',
    coverImage: IMAGES.floralBouquet,
    excerpt: 'Why romantic tonal layering with garden roses, sweet peas, and sage foliage photographs effortlessly in morning sun and candlelight alike.',
    content: [
      'Timeless wedding palettes rely on texture and depth rather than flat matching colors. Pairing warm ivory ranunculus with muted dusty rose garden roses and velvety deep plum accents creates natural contrast that flatters every skin tone.',
      'In spring and early summer, sweet peas and olive branches lend effortless movement to bridal bouquets. In autumn and winter, we weave in scabiosa, chocolate cosmos, and plum-toned silk table runners to ground candlelit dining halls.',
    ],
    takeaways: [
      'Mix at least three petal textures (ruffled garden roses, delicate sweet peas, airy greenery).',
      'Use deep plum strictly in focal textiles or stem accents so rooms stay luminous and airy.',
      'Repurpose ceremony aisle meadows behind the head table or band stage during cocktail hour.',
    ],
  },
  {
    slug: 'golden-hour-timeline-secret-for-relaxed-portraits',
    title: 'The Golden Hour Timeline Secret for Unhurried Couple Portraits',
    category: 'Planning Advice',
    date: 'September 19, 2026',
    readTime: '4 min read',
    author: 'Evelyn Montgomery',
    coverImage: IMAGES.coupleGolden,
    excerpt: 'How shifting your ceremony 30 minutes earlier unlocks warm sunset portraits without missing cocktail hour with your favorite people.',
    content: [
      'Couples often worry that stepping away for sunset portraits means missing the laughter and hors d’oeuvres of cocktail hour. The answer lives in the ceremony start time.',
      'By scheduling your ceremony 90 minutes before local sunset—and considering a private First Look earlier in the afternoon—you can greet guests at cocktail hour for 40 minutes, then slip out for just 15 quiet minutes of golden light before dinner begins.',
    ],
    takeaways: [
      'Check exact local sunset time for your wedding date before printing invitations.',
      'Build a 15-minute quiet buffer right after the recessional for a private champagne toast together.',
      'Share your family formal shot list with your photographer 30 days ahead so portraits stay brisk.',
    ],
  },
];

export interface TeamMember {
  name: string;
  role: string;
  tenure: string;
  bio: string;
  image: string;
  imagePosition?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Evelyn Montgomery',
    role: 'Founder & Lead Creative Director',
    tenure: '12 Years · Austin & Nationwide',
    bio: 'Leads overall design direction, luxury estate logistics, and client stewardship from initial consultation through wedding morning.',
    image: IMAGES.founderStudio,
    imagePosition: 'object-top',
  },
  {
    name: 'Camille Laurent',
    role: 'Director of Floral Artistry',
    tenure: '8 Years · Botanical Studio',
    bio: 'Specializes in sculptural ceremony arches, sustainable foam-free installations, and heirloom garden rose bouquets.',
    image: IMAGES.floralBouquet,
    imagePosition: 'object-center',
  },
  {
    name: 'Julian Mercer',
    role: 'Senior Production & Photography Lead',
    tenure: '9 Years · Timeline & Visuals',
    bio: 'Oversees production timelines, lighting design, and editorial wedding imagery that feels intimate, luminous, and timeless.',
    image: IMAGES.coupleGolden,
    imagePosition: 'object-top',
  },
];

export interface FaqItem {
  id: string;
  category: 'Planning & Booking' | 'Pricing & Payments' | 'Destination & Logistics' | 'Florals & Design';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Planning & Booking',
    question: 'How far in advance should we book Evelyn Rose Weddings?',
    answer: 'For Full-Service Planning & Design, most couples reach out 10 to 18 months ahead of their preferred date—especially for peak spring (March–May) and autumn (September–November) weekends. For Month-Of Coordination, we recommend inquiring 4 to 8 months out, though we occasionally hold last-minute openings.',
  },
  {
    id: 'faq-2',
    category: 'Pricing & Payments',
    question: 'What is your typical US payment schedule and do prices include tax?',
    answer: 'We keep payments simple and predictable: a 35% retainer reserves your wedding date upon signing, 35% is due at the midpoint of planning, and the final 30% is due 30 days prior to your celebration. Package investments are listed in USD; Texas sales tax applies only to physical floral or rental goods.',
  },
  {
    id: 'faq-3',
    category: 'Destination & Logistics',
    question: 'Do you travel outside Austin, TX for destination weddings?',
    answer: 'Yes. Roughly 35% of our calendar each year takes us across the United States—including Napa Valley, Charleston, Aspen, Hudson Valley, and coastal Florida. Travel is billed transparently at actual coach airfare and lodging cost with zero markup.',
  },
  {
    id: 'faq-4',
    category: 'Planning & Booking',
    question: 'How is Month-Of Coordination different from a venue’s on-site manager?',
    answer: 'A venue manager protects the property and oversees venue staff, whereas your Evelyn Rose Coordinator works exclusively for you. We manage your outside florist, photographer, band, transportation, rehearsal, bridal party cues, personal heirlooms, and minute-by-minute run of show.',
  },
  {
    id: 'faq-5',
    category: 'Florals & Design',
    question: 'Can we book your Floral & Decor Studio even if we already have another planner?',
    answer: 'Absolutely. While many couples pair planning and florals under one roof for cohesive design, our Floral & Decor Studio accepts standalone bookings in Central Texas with a $5,200 floral minimum.',
  },
  {
    id: 'faq-6',
    category: 'Destination & Logistics',
    question: 'How do you handle outdoor weather backups?',
    answer: 'Every outdoor garden or courtyard ceremony we produce includes a pre-approved Plan B built into your floor plan from month one—whether shifting into a glass conservatory or ordering a clear-span sailcloth tent—so a surprise Texas shower never feels improvised.',
  },
];

export interface ChecklistTask {
  id: string;
  phase: '12+ Months Out' | '9–6 Months Out' | '5–3 Months Out' | '1–2 Months Out' | 'Wedding Week';
  title: string;
  note: string;
}

export const DEFAULT_CHECKLIST: ChecklistTask[] = [
  { id: 't1', phase: '12+ Months Out', title: 'Establish total USD wedding budget & top 3 guest priorities', note: 'Include family contributions and a 7% contingency buffer.' },
  { id: 't2', phase: '12+ Months Out', title: 'Draft initial guest list & confirm ideal wedding season', note: 'Check local hotel availability and holiday weekends.' },
  { id: 't3', phase: '12+ Months Out', title: 'Tour ceremony & reception venues and lock in your date', note: 'Verify rain plan options and noise curfews.' },
  { id: 't4', phase: '9–6 Months Out', title: 'Book photographer, caterer, floral studio & band/DJ', note: 'These four vendors book earliest for spring and fall.' },
  { id: 't5', phase: '9–6 Months Out', title: 'Schedule engagement photos & send Save-the-Dates', note: 'Send 8–10 months ahead for destination guests.' },
  { id: 't6', phase: '9–6 Months Out', title: 'Shop for wedding attire & reserve hotel room blocks', note: 'Allow 6–8 months for gown tailoring and alterations.' },
  { id: 't7', phase: '5–3 Months Out', title: 'Approve floral mood board, linens & reception floor plan', note: 'Finalize table counts and centerpiece heights.' },
  { id: 't8', phase: '5–3 Months Out', title: 'Book rehearsal dinner venue, officiant & transportation', note: 'Coordinate shuttle timing between hotels and estate.' },
  { id: 't9', phase: '1–2 Months Out', title: 'Mail formal invitations & track RSVP meal selections', note: 'Set RSVP deadline 4 weeks before wedding day.' },
  { id: 't10', phase: '1–2 Months Out', title: 'Apply for marriage license & complete final dress fitting', note: 'Check your county’s waiting period requirements.' },
  { id: 't11', phase: 'Wedding Week', title: 'Share master production timeline & vendor gratuity envelopes', note: 'Delegate tip distribution to your lead coordinator.' },
  { id: 't12', phase: 'Wedding Week', title: 'Lead bridal party rehearsal & pack emergency day-of kit', note: 'Rest, hydrate, and enjoy every moment of your weekend.' },
];
