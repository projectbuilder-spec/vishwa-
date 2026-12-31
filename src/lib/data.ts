import type {
  SiteSettings,
  Room,
  GalleryPhoto,
  GuestReview,
  BookingEnquiry,
} from "./types";

export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "Sri Vishwa International",
  tagline: "A Unit of Sri SS Groups",
  address:
    "Bus Stand, Main Road, Behind K.S.R.T.C, Milagatta, Shivamogga, Karnataka 577201",
  phone: "+91 88677 24684",
  whatsapp: "918867724684",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  rating: 4.8,
  reviewCount: 69,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sri+Vishwa+International+Milagatta+Shivamogga+Karnataka+577201",
};

export const HERO_SLIDES = [
  {
    src: "/images/hero-night.jpg",
    label: "Evening Facade",
    caption: "Illuminated Architecture in the Heart of Shivamogga",
  },
  {
    src: "/images/room-family.jpg",
    label: "Family Suite",
    caption: "Spacious Interiors with Warm Ambient Lighting",
  },
  {
    src: "/images/room-twin.jpg",
    label: "Twin Comfort",
    caption: "Crisp Linens & Thoughtful Design",
  },
  {
    src: "/images/reception.jpg",
    label: "Welcome Lobby",
    caption: "Warm Hospitality From the Moment You Arrive",
  },
];

export const DEFAULT_ROOMS: Room[] = [
  {
    id: "room-standard",
    slug: "standard-room",
    name: "Standard Room",
    category: "Standard Room",
    bedType: "Twin / Double Bed",
    occupancy: "Up to 2 Guests",
    sizeLabel: "Owner Configurable",
    pricePerNight: null,
    available: true,
    totalUnits: 6,
    description:
      "A calm, well-maintained room designed for solo travellers and couples seeking restful comfort right behind the K.S.R.T.C Bus Stand.",
    amenities: [
      "Fresh Crisp Linen",
      "Attached Modern Bathroom",
      "Complimentary Dental Kit",
      "Bath Soap & Shampoo",
    ],
    imageUrl: "/images/room-twin.jpg",
  },
  {
    id: "room-deluxe",
    slug: "deluxe-room",
    name: "Deluxe Room",
    category: "Deluxe Room",
    bedType: "Queen Size Bed",
    occupancy: "Up to 2 Guests",
    sizeLabel: "Owner Configurable",
    pricePerNight: null,
    available: true,
    totalUnits: 8,
    description:
      "Tastefully appointed with warm cove lighting, rich wooden bed frames, patterned accent walls, and a tranquil ambience for effortless relaxation.",
    amenities: [
      "Air Conditioning",
      "Warm Cove Lighting",
      "Attached Marble Bathroom",
      "Signature Toiletries Kit",
    ],
    imageUrl: "/images/room-deluxe.jpg",
  },
  {
    id: "room-family",
    slug: "family-room",
    name: "Family Room",
    category: "Family Room",
    bedType: "Triple Bed Configuration",
    occupancy: "Up to 3–4 Guests",
    sizeLabel: "Owner Configurable",
    pricePerNight: null,
    available: true,
    totalUnits: 4,
    description:
      "Generously proportioned for families and small groups visiting Shivamogga, featuring plush bedding, warm golden lighting, and comfortable seating.",
    amenities: [
      "Spacious Triple Layout",
      "Ambient Ceiling Lighting",
      "Accent Lounge Chair",
      "Complimentary Essentials",
    ],
    imageUrl: "/images/room-family.jpg",
  },
  {
    id: "room-premium",
    slug: "premium-room",
    name: "Premium Room",
    category: "Premium Room",
    bedType: "King / Twin Luxury Setup",
    occupancy: "Up to 2–3 Guests",
    sizeLabel: "Owner Configurable",
    pricePerNight: null,
    available: true,
    totalUnits: 4,
    description:
      "Our most refined accommodation offering elevated finishes, serene interiors, rain-shower bath spaces, and attentive hospitality throughout your stay.",
    amenities: [
      "Rain-Shower Bathroom",
      "Curated Warm Interiors",
      "Air Conditioning",
      "Full Branded Amenities Tray",
    ],
    imageUrl: "/images/bathroom-shower.jpg",
  },
];

export const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Illuminated Night Exterior",
    category: "Exterior",
    imageUrl: "/images/hero-night.jpg",
    caption: "Sri Vishwa International glowing in the evening in Milagatta.",
  },
  {
    id: "gal-2",
    title: "Family Triple Room",
    category: "Rooms",
    imageUrl: "/images/room-family.jpg",
    caption: "Spacious triple-bed room with warm cove lighting and gold accents.",
  },
  {
    id: "gal-3",
    title: "Deluxe Double Bedroom",
    category: "Rooms",
    imageUrl: "/images/room-deluxe.jpg",
    caption: "Crisp white linens, navy accents, and modern air-conditioned comfort.",
  },
  {
    id: "gal-4",
    title: "Twin Comfort Suite",
    category: "Rooms",
    imageUrl: "/images/room-twin.jpg",
    caption: "Paired wooden beds with warm champagne quilted runners.",
  },
  {
    id: "gal-5",
    title: "Modern Rain-Shower Bath",
    category: "Bathrooms",
    imageUrl: "/images/bathroom-shower.jpg",
    caption: "Sleek stone-finish bathroom with wooden slatted ceiling.",
  },
  {
    id: "gal-6",
    title: "Reception Desk",
    category: "Reception",
    imageUrl: "/images/reception.jpg",
    caption: "Welcoming timber reception desk with warm backlit detailing.",
  },
  {
    id: "gal-7",
    title: "Grand Entrance Staircase",
    category: "Reception",
    imageUrl: "/images/entrance-stairs.jpg",
    caption: "Cozy coffered ceiling entrance welcoming every guest.",
  },
  {
    id: "gal-8",
    title: "Marble Vanity Bathroom",
    category: "Bathrooms",
    imageUrl: "/images/bathroom-marble.jpg",
    caption: "Clean marble-patterned walls, solid wood door, and vessel basin.",
  },
  {
    id: "gal-9",
    title: "Daytime Facade",
    category: "Exterior",
    imageUrl: "/images/exterior-day-1.jpg",
    caption: "Classic white architectural elevation crowned with our sun emblem.",
  },
  {
    id: "gal-10",
    title: "Property Signage",
    category: "Exterior",
    imageUrl: "/images/exterior-signage.jpg",
    caption: "Easy to locate behind K.S.R.T.C Bus Stand, Main Road, Milagatta.",
  },
  {
    id: "gal-11",
    title: "Signature Dental Kit & Toiletries",
    category: "Amenities",
    imageUrl: "/images/amenities-kit.jpg",
    caption:
      "Complimentary Sri Vishwa International dental kit, green apple shampoo, and signature soaps.",
  },
];

export const DEFAULT_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    guestName: "Verified Google Guest",
    rating: 5,
    highlight: "Cleanliness & Hygiene",
    comment:
      "Rooms are remarkably clean, fresh, and well maintained. Bathrooms are spotless and the bedding feels inviting after a long journey.",
    source: "Google Review Summary",
    featured: true,
  },
  {
    id: "rev-2",
    guestName: "Verified Google Guest",
    rating: 5,
    highlight: "Spacious & Comfortable Rooms",
    comment:
      "Spacious layout with comfortable beds and pleasant lighting. Ideal for families and business travellers visiting Shivamogga.",
    source: "Google Review Summary",
    featured: true,
  },
  {
    id: "rev-3",
    guestName: "Verified Google Guest",
    rating: 5,
    highlight: "Friendly & Helpful Staff",
    comment:
      "Warm, polite hospitality right from check-in. The staff is attentive and makes you feel genuinely welcomed.",
    source: "Google Review Summary",
    featured: true,
  },
  {
    id: "rev-4",
    guestName: "Verified Google Guest",
    rating: 5,
    highlight: "Fresh Food & Prime Location",
    comment:
      "Fresh food options and an unbeatable location just behind the K.S.R.T.C Bus Stand make every stay effortless and convenient.",
    source: "Google Review Summary",
    featured: true,
  },
];

export const DEFAULT_BOOKINGS: BookingEnquiry[] = [];

export const ESSENTIAL_AMENITIES = [
  {
    title: "Branded Dental Kit",
    description: "Sealed, hygienic tooth care kit prepared fresh for every stay.",
  },
  {
    title: "Green Apple Shampoo",
    description: "Refreshing signature bath shampoo bottles in every washroom.",
  },
  {
    title: "Signature Round Soaps",
    description: "Custom-wrapped Sri Vishwa International bath soaps.",
  },
  {
    title: "Crisp Fresh Linens",
    description: "Professionally prepared white bedding and folded bath towels.",
  },
];

export function buildWhatsAppUrl(params: {
  whatsapp?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  rooms?: number;
  roomCategory?: string;
  guestName?: string;
}) {
  const number = (params.whatsapp || DEFAULT_SETTINGS.whatsapp).replace(/\D/g, "");
  const lines = [
    "Hello Sri Vishwa International, I would like to enquire about room availability.",
    params.guestName ? `Guest Name: ${params.guestName}` : null,
    params.roomCategory ? `Room Category: ${params.roomCategory}` : null,
    params.checkIn ? `Check-in: ${params.checkIn}` : null,
    params.checkOut ? `Check-out: ${params.checkOut}` : null,
    params.adults !== undefined ? `Adults: ${params.adults}` : null,
    params.children !== undefined ? `Children: ${params.children}` : null,
    params.rooms !== undefined ? `Rooms: ${params.rooms}` : null,
  ].filter(Boolean);

  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}
