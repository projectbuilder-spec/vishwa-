import {
  DEFAULT_BOOKINGS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_ROOMS,
  DEFAULT_SETTINGS,
} from "./data";
import type {
  BookingEnquiry,
  GalleryPhoto,
  GuestReview,
  Room,
  SiteSettings,
} from "./types";

const KEYS = {
  settings: "svi_settings_v1",
  rooms: "svi_rooms_v1",
  gallery: "svi_gallery_v1",
  reviews: "svi_reviews_v1",
  bookings: "svi_bookings_v1",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export const loadSettings = (): SiteSettings => read(KEYS.settings, DEFAULT_SETTINGS);
export const saveSettings = (v: SiteSettings) => write(KEYS.settings, v);

export const loadRooms = (): Room[] => read(KEYS.rooms, DEFAULT_ROOMS);
export const saveRooms = (v: Room[]) => write(KEYS.rooms, v);

export const loadGallery = (): GalleryPhoto[] => read(KEYS.gallery, DEFAULT_GALLERY);
export const saveGallery = (v: GalleryPhoto[]) => write(KEYS.gallery, v);

export const loadReviews = (): GuestReview[] => read(KEYS.reviews, DEFAULT_REVIEWS);
export const saveReviews = (v: GuestReview[]) => write(KEYS.reviews, v);

export const loadBookings = (): BookingEnquiry[] => read(KEYS.bookings, DEFAULT_BOOKINGS);
export const saveBookings = (v: BookingEnquiry[]) => write(KEYS.bookings, v);

export function addBookingEnquiry(
  entry: Omit<BookingEnquiry, "id" | "status" | "createdAt">
): BookingEnquiry {
  const newBooking: BookingEnquiry = {
    ...entry,
    id: `bk-${Date.now()}`,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  const current = loadBookings();
  saveBookings([newBooking, ...current]);
  return newBooking;
}
