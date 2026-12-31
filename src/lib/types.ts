export type RoomCategory =
  | "Standard Room"
  | "Deluxe Room"
  | "Family Room"
  | "Premium Room";

export type GalleryCategory =
  | "Exterior"
  | "Rooms"
  | "Bathrooms"
  | "Reception"
  | "Amenities";

export type BookingStatus = "Pending" | "Confirmed" | "Cancelled";

export interface SiteSettings {
  businessName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  checkIn: string;
  checkOut: string;
  rating: number;
  reviewCount: number;
  googleMapsUrl: string;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  category: RoomCategory;
  bedType: string;
  occupancy: string;
  sizeLabel?: string;
  pricePerNight: number | null; // null = "Enquire for tariff" until owner sets verified rate
  available: boolean;
  totalUnits: number;
  description: string;
  amenities: string[];
  imageUrl: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  caption: string;
}

export interface BookingEnquiry {
  id: string;
  guestName: string;
  guestPhone: string;
  roomCategory: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface GuestReview {
  id: string;
  guestName: string;
  rating: number;
  highlight: string;
  comment: string;
  source: string;
  featured: boolean;
}
