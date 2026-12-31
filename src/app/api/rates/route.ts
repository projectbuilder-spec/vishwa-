import { NextResponse } from "next/server";

export interface PartnerRate {
  id: string;
  provider: string;
  badge: string;
  color: string;
  price: number;
  note: string;
  url: string;
  rooms: { name: string; price: number; perks: string }[];
}

export const DEFAULT_PARTNER_RATES: PartnerRate[] = [
  {
    id: "agoda",
    provider: "Agoda",
    badge: "a",
    color: "#00AEEF",
    price: 1880,
    note: "Free cancellation until 20 Mar • Free Wi-Fi",
    url: "https://www.agoda.com/search?text=Sri+Vishwa+International+Shivamogga",
    rooms: [
      { name: "Standard Double Room", price: 1880, perks: "Free Wi-Fi • Free cancellation" },
      { name: "Deluxe Queen Room", price: 2150, perks: "AC • Free Wi-Fi" },
    ],
  },
  {
    id: "ixigo",
    provider: "ixigo",
    badge: "ix",
    color: "#EC5B24",
    price: 2103,
    note: "Free cancellation until 20 Mar",
    url: "https://www.ixigo.com/hotels",
    rooms: [
      { name: "Standard Room", price: 2103, perks: "Free cancellation" },
      { name: "Family Triple Room", price: 2790, perks: "Spacious triple bed" },
    ],
  },
  {
    id: "booking",
    provider: "Booking.com",
    badge: "B.",
    color: "#003580",
    price: 2139,
    note: "Free cancellation until 24 Mar • Free Wi-Fi",
    url: "https://www.booking.com/searchresults.html?ss=Sri+Vishwa+International+Shivamogga",
    rooms: [
      { name: "Deluxe Room", price: 2139, perks: "Free Wi-Fi • Pay at property" },
      { name: "Family Room", price: 2850, perks: "Free cancellation • 3 Beds" },
    ],
  },
  {
    id: "expedia",
    provider: "Expedia.co.in",
    badge: "↗",
    color: "#F5B800",
    price: 2300,
    note: "Free cancellation until 21 Mar",
    url: "https://www.expedia.co.in/Hotel-Search?destination=Shivamogga",
    rooms: [
      { name: "Deluxe Room", price: 2300, perks: "Free cancellation" },
    ],
  },
  {
    id: "hotels",
    provider: "Hotels.com",
    badge: "H",
    color: "#D32F2F",
    price: 2415,
    note: "Free cancellation until 21 Mar",
    url: "https://in.hotels.com/",
    rooms: [
      { name: "Deluxe Room", price: 2415, perks: "Free cancellation" },
    ],
  },
  {
    id: "trip",
    provider: "Trip.com",
    badge: "T.",
    color: "#2563EB",
    price: 2415,
    note: "Free cancellation until 21 Mar",
    url: "https://in.trip.com/hotels/",
    rooms: [
      { name: "Deluxe Room", price: 2415, perks: "Free cancellation" },
    ],
  },
];

export async function GET() {
  return NextResponse.json({
    source: "verified-snapshot",
    updatedAt: new Date().toISOString(),
    rates: DEFAULT_PARTNER_RATES,
  });
}
