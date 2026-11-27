export type BookingMode = 'hostelry' | 'flights' | 'bus' | 'cars';

export type ExploreCategory =
  | 'Popular destination'
  | 'Islands'
  | 'Surfing'
  | 'Nation parks'
  | 'Lake'
  | 'Beach'
  | 'Camp';

export interface Destination {
  id: string;
  name: string;
  location: string;
  country: string;
  image?: string;
  fallbackTheme: 'coastal' | 'mountain' | 'palace' | 'island' | 'cliff' | 'city';
  discountPercent?: number;
  pricePerPax: number;
  rating: number;
  reviewsCount: number;
  categories: ExploreCategory[];
  duration: string;
  description: string;
  highlights: string[];
  featuredPopular?: boolean;
}

export interface MemoryStep {
  id: string;
  number: string;
  title: string;
  description: string;
  reviewerName: string;
  reviewerRating: string;
  reviewerQuote: string;
}

export interface AdventureCity {
  id: string;
  city: string;
  country: string;
  subtitle: string;
  experiencesCount: number;
  startingPrice: number;
  postmarkCode: string;
  illustrationKey: 'paris' | 'newyork' | 'seoul' | 'bali' | 'tokyo' | 'santorini' | 'rome' | 'kyoto';
}

export interface RecentSearch {
  id: string;
  mode: BookingMode;
  destination: string;
  checkIn: string;
  checkOut: string;
  guestsLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_tropical_lagoon_1795767117460.jpg';
export const MEMORIES_IMAGE = '/src/assets/images/memories_bromo_volcano_1795767119586.jpg';
export const KAYAK_IMAGE = '/src/assets/images/showcase_kayak_reef_1795767122141.jpg';

export const POPULAR_PLACES: Destination[] = [
  {
    id: 'sc-mindanau',
    name: 'SC. Mindanau',
    location: 'Mindanao, Philippines',
    country: 'Philippines',
    image: '/src/assets/images/place_mindanau_lagoon_1795767118093.jpg',
    fallbackTheme: 'island',
    discountPercent: 20,
    pricePerPax: 132,
    rating: 4.9,
    reviewsCount: 418,
    categories: ['Popular destination', 'Islands', 'Lake', 'Beach'],
    duration: '3 Days · 2 Nights',
    description:
      'Glide across emerald limestone lagoons aboard traditional wooden outriggers, framed by untouched tropical jungle cliffs and vibrant coral coves.',
    highlights: ['Private lagoon boat charter', 'Cliffside Eco-Lodge stay', 'Guided reef snorkeling'],
    featuredPopular: true,
  },
  {
    id: 'disneyland-tokyo',
    name: 'Disneyland Tokyo',
    location: 'Tokyo, Japan',
    country: 'Japan',
    image: '/src/assets/images/place_tokyo_castle_1795767118947.jpg',
    fallbackTheme: 'palace',
    discountPercent: 20,
    pricePerPax: 158,
    rating: 4.9,
    reviewsCount: 892,
    categories: ['Popular destination', 'Camp'],
    duration: '2 Days · Priority Pass',
    description:
      'Experience Tokyo’s iconic storybook park with express lane privileges, evening harbor parades, and seasonal culinary tastings.',
    highlights: ['2-Day Priority Park Pass', 'Bayfront Resort transfer', 'Reserved parade viewing'],
    featuredPopular: true,
  },
  {
    id: 'tausand-island',
    name: 'Tausand Island',
    location: 'Java, Indonesia',
    country: 'Indonesia',
    image: '/src/assets/images/place_thousand_island_1795767118678.jpg',
    fallbackTheme: 'island',
    discountPercent: 20,
    pricePerPax: 116,
    rating: 4.8,
    reviewsCount: 345,
    categories: ['Popular destination', 'Islands', 'Beach', 'Surfing'],
    duration: '2 Days · 1 Night',
    description:
      'Escape to pristine crescent sandbars north of Java surrounded by glassy turquoise shallows, coral gardens, and sunset catamaran cruises.',
    highlights: ['Speedboat island hopping', 'Beachfront villa suite', 'Sunset sea-kayak session'],
    featuredPopular: true,
  },
  {
    id: 'basilika-santo',
    name: 'Basilika Santo',
    location: 'Venice, Italy',
    country: 'Italy',
    image: '/src/assets/images/place_venice_basilica_1795767119836.jpg',
    fallbackTheme: 'city',
    discountPercent: 20,
    pricePerPax: 184,
    rating: 4.9,
    reviewsCount: 620,
    categories: ['Popular destination', 'Lake'],
    duration: '3 Days · 2 Nights',
    description:
      'Wake up along the Grand Canal facing white marble Baroque domes, complete with private sunset gondola rides and artisan cicchetti walks.',
    highlights: ['Private twilight gondola tour', 'Canal-view boutique stay', 'Skip-the-line Basilica access'],
    featuredPopular: true,
  },
];

export const EXPLORE_DESTINATIONS: Destination[] = [
  {
    id: 'amalfi-coast',
    name: 'Amalfi Coast',
    location: 'Amalfi, Italy',
    country: 'Italy',
    image: '/src/assets/images/explore_amalfi_coast_1795767119713.jpg',
    fallbackTheme: 'coastal',
    pricePerPax: 148,
    rating: 4.9,
    reviewsCount: 512,
    categories: ['Popular destination', 'Beach', 'Islands'],
    duration: '4 Days · 3 Nights',
    description:
      'Sail beneath dramatic limestone arches and lemon-terraced cliffs along southern Italy’s most celebrated Mediterranean shoreline.',
    highlights: ['Mediterranean yacht day trip', 'Cliffside terrace breakfast', 'Positano coastal trail'],
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    location: 'Agra, India',
    country: 'India',
    image: '/src/assets/images/explore_taj_mahal_1795767121104.jpg',
    fallbackTheme: 'palace',
    pricePerPax: 140,
    rating: 4.9,
    reviewsCount: 780,
    categories: ['Popular destination', 'Nation parks'],
    duration: '2 Days · 1 Night',
    description:
      'Witness first morning light across shimmering white marble domes and symmetrical Mughal gardens with an art historian guide.',
    highlights: ['Sunrise private entry', 'Heritage palace stay', 'Mughal culinary dinner'],
  },
  {
    id: 'tanah-gajah',
    name: 'Tanah Gajah',
    location: 'Bali, Indonesia',
    country: 'Indonesia',
    image: '/src/assets/images/explore_tanah_gajah_1795767120776.jpg',
    fallbackTheme: 'mountain',
    pricePerPax: 148,
    rating: 4.9,
    reviewsCount: 465,
    categories: ['Popular destination', 'Nation parks', 'Camp'],
    duration: '3 Days · 2 Nights',
    description:
      'Drift gently in a sunrise hot-air balloon above Ubud’s emerald rice terraces and volcanic silhouettes in serene tropical tranquility.',
    highlights: ['Sunrise hot-air balloon flight', 'Ubud rice-terrace retreat', 'Balinese spa ritual'],
  },
  {
    id: 'osaka-castle',
    name: 'Osaka Castle',
    location: 'Osaka, Japan',
    country: 'Japan',
    image: '/src/assets/images/explore_osaka_castle_1795767121456.jpg',
    fallbackTheme: 'palace',
    pricePerPax: 156,
    rating: 4.9,
    reviewsCount: 534,
    categories: ['Popular destination', 'Nation parks', 'Lake'],
    duration: '3 Days · 2 Nights',
    description:
      'Stroll beneath sakura canopies framing five-tiered emerald castle roofs, paired with evening street-food explorations in Dotonbori.',
    highlights: ['Castle grounds cultural tour', 'Nishinomaru garden pass', 'Guided street-food tasting'],
  },
  {
    id: 'cape-reinga',
    name: 'Cape Reinga',
    location: 'Northland, New Zealand',
    country: 'New Zealand',
    image: '/src/assets/images/explore_cape_reinga_1795767121199.jpg',
    fallbackTheme: 'cliff',
    pricePerPax: 164,
    rating: 4.9,
    reviewsCount: 289,
    categories: ['Popular destination', 'Surfing', 'Beach', 'Camp'],
    duration: '3 Days · 2 Nights',
    description:
      'Stand where the Tasman Sea meets the Pacific Ocean beside the iconic white headland lighthouse and endless wild coastal dunes.',
    highlights: ['Coastal ridge guided trek', 'Ninety Mile Beach surf session', 'Stargazing headland camp'],
  },
  {
    id: 'sorrento-italy',
    name: 'Sorrento, Italy',
    location: 'Amalfi, Italy',
    country: 'Italy',
    fallbackTheme: 'coastal',
    pricePerPax: 172,
    rating: 4.9,
    reviewsCount: 407,
    categories: ['Popular destination', 'Beach', 'Islands'],
    duration: '4 Days · 3 Nights',
    description:
      'Perched high above the Bay of Naples, Sorrento pairs pastel cliffside architecture with sparkling azure coves and handmade pasta kitchens.',
    highlights: ['Capri hydrofoil excursion', 'Lemon grove tasting', 'Sea-view cliffside suite'],
  },
  {
    id: 'uluwatu-surf',
    name: 'Uluwatu Reef',
    location: 'Bali, Indonesia',
    country: 'Indonesia',
    image: '/src/assets/images/hero_tropical_lagoon_1795767117460.jpg',
    fallbackTheme: 'coastal',
    pricePerPax: 138,
    rating: 4.8,
    reviewsCount: 318,
    categories: ['Surfing', 'Beach', 'Islands'],
    duration: '3 Days · 2 Nights',
    description:
      'Catch clean Indian Ocean swells beneath towering limestone sea cliffs, followed by sunset oceanfront dining and reef exploration.',
    highlights: ['Dawn surf coach session', 'Cliffside infinity bungalow', 'Sunset Kecak amphitheater'],
  },
  {
    id: 'bromo-camp',
    name: 'Bromo Ridge Camp',
    location: 'East Java, Indonesia',
    country: 'Indonesia',
    image: '/src/assets/images/memories_bromo_volcano_1795767119586.jpg',
    fallbackTheme: 'mountain',
    pricePerPax: 126,
    rating: 4.9,
    reviewsCount: 374,
    categories: ['Camp', 'Nation parks'],
    duration: '2 Days · 1 Night',
    description:
      'Sleep under crystal high-altitude constellations and wake before dawn to watch golden sunbeams spill across Mount Bromo’s caldera.',
    highlights: ['Luxury canvas ridge camp', '4x4 sunrise caldera jeep', 'Volcanic crater rim hike'],
  },
  {
    id: 'kayak-lagoon',
    name: 'Coral Kayak Bay',
    location: 'Palawan, Philippines',
    country: 'Philippines',
    image: '/src/assets/images/showcase_kayak_reef_1795767122141.jpg',
    fallbackTheme: 'island',
    pricePerPax: 152,
    rating: 4.9,
    reviewsCount: 441,
    categories: ['Islands', 'Surfing', 'Lake', 'Beach'],
    duration: '3 Days · 2 Nights',
    description:
      'Paddle through gin-clear turquoise shallows directly over vibrant reef gardens and secluded white-sand coves.',
    highlights: ['Guided sea-kayak expedition', 'Overwater reef bungalow', 'Fresh island-grill lunch'],
  },
];

export const MEMORY_STEPS: MemoryStep[] = [
  {
    id: 'freedom',
    number: '01',
    title: 'Find trips that fit your freedom',
    description:
      'Travelling offers freedom and flexibility, solitude and spontaneity, and privacy and purpose.',
    reviewerName: 'Kamelia Diana',
    reviewerRating: '4.9',
    reviewerQuote: 'Flexible dates let me catch sunrise over Bromo with zero rush.',
  },
  {
    id: 'nature',
    number: '02',
    title: 'Get back to nature by travel',
    description:
      'The world is a playground and you can finally explore Mother Nature’s inimitable canvas.',
    reviewerName: 'Haikal Adam',
    reviewerRating: '4.8',
    reviewerQuote: 'Guided ridge trails revealed hidden volcanic valleys I never knew existed.',
  },
  {
    id: 'tastebuds',
    number: '03',
    title: 'Reignite those travel tastebuds',
    description:
      'There are infinite reasons to love travel, one of them being the food, glorious food.',
    reviewerName: 'Joe Zehrano',
    reviewerRating: '4.9',
    reviewerQuote: 'Every local kitchen stop on the itinerary felt authentic and unforgettable.',
  },
];

export const ADVENTURE_CITIES: AdventureCity[] = [
  {
    id: 'paris',
    city: 'PARIS',
    country: 'France',
    subtitle: 'Seine cruises, boulangeries & museum passes',
    experiencesCount: 142,
    startingPrice: 185,
    postmarkCode: 'CDG · FR',
    illustrationKey: 'paris',
  },
  {
    id: 'new-york',
    city: 'NEW YORK',
    country: 'United States',
    subtitle: 'Harbor ferries, skyline decks & neighborhood walks',
    experiencesCount: 196,
    startingPrice: 210,
    postmarkCode: 'JFK · US',
    illustrationKey: 'newyork',
  },
  {
    id: 'seoul',
    city: 'SEOUL',
    country: 'South Korea',
    subtitle: 'Royal palaces, hanok lanes & night food markets',
    experiencesCount: 128,
    startingPrice: 162,
    postmarkCode: 'ICN · KR',
    illustrationKey: 'seoul',
  },
  {
    id: 'bali',
    city: 'BALI',
    country: 'Indonesia',
    subtitle: 'Temple gates, rice terraces & turquoise reefs',
    experiencesCount: 214,
    startingPrice: 134,
    postmarkCode: 'DPS · ID',
    illustrationKey: 'bali',
  },
  {
    id: 'tokyo',
    city: 'TOKYO',
    country: 'Japan',
    subtitle: 'Lantern alleys, shrines & skyline observation decks',
    experiencesCount: 175,
    startingPrice: 178,
    postmarkCode: 'HND · JP',
    illustrationKey: 'tokyo',
  },
  {
    id: 'santorini',
    city: 'SANTORINI',
    country: 'Greece',
    subtitle: 'Caldera sailing, cliff villages & Aegean sunsets',
    experiencesCount: 94,
    startingPrice: 192,
    postmarkCode: 'JTR · GR',
    illustrationKey: 'santorini',
  },
  {
    id: 'rome',
    city: 'ROME',
    country: 'Italy',
    subtitle: 'Ancient amphitheaters, trattorias & sunlit piazzas',
    experiencesCount: 164,
    startingPrice: 168,
    postmarkCode: 'FCO · IT',
    illustrationKey: 'rome',
  },
  {
    id: 'kyoto',
    city: 'KYOTO',
    country: 'Japan',
    subtitle: 'Vermilion torii paths, bamboo groves & tea houses',
    experiencesCount: 118,
    startingPrice: 159,
    postmarkCode: 'KIX · JP',
    illustrationKey: 'kyoto',
  },
];

export const INITIAL_RECENT_SEARCHES: RecentSearch[] = [
  {
    id: 'rs-1',
    mode: 'hostelry',
    destination: 'Bali, Indonesia',
    checkIn: '2026-12-02',
    checkOut: '2026-12-06',
    guestsLabel: '1 Room, 2 Guests',
  },
  {
    id: 'rs-2',
    mode: 'flights',
    destination: 'Tokyo, Japan',
    checkIn: '2026-12-14',
    checkOut: '2026-12-21',
    guestsLabel: '2 Guests, Economy',
  },
  {
    id: 'rs-3',
    mode: 'hostelry',
    destination: 'Amalfi, Italy',
    checkIn: '2027-01-10',
    checkOut: '2027-01-14',
    guestsLabel: '1 Room, 2 Guests',
  },
];

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  'Popular destination',
  'Islands',
  'Surfing',
  'Nation parks',
  'Lake',
  'Beach',
  'Camp',
];
