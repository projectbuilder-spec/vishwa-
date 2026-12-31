import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Sri Vishwa International | Luxury Comfort & Hospitality in Shivamogga",
  description:
    "Experience exceptional comfort and warm hospitality at Sri Vishwa International, Milagatta, Shivamogga. Rated 4.8/5 across 69 Google reviews. Behind K.S.R.T.C Bus Stand.",
  keywords: [
    "Sri Vishwa International",
    "Shivamogga hotel",
    "lodge in Shivamogga",
    "Milagatta hotel",
    "hotel near KSRTC Bus Stand Shivamogga",
  ],
  openGraph: {
    title: "Sri Vishwa International | Shivamogga",
    description: "Your Comfort. Our Hospitality. Rated 4.8★ (69 Guest Reviews).",
    images: ["/images/hero-night.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans bg-ivory text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
