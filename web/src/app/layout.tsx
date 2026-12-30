import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KC Ceylon Tours | Discover the Soul of Sri Lanka",
  description:
    "Premium Sri Lankan Destination Travel Company. Private chauffeur-guided round tours, curated day escapes, iconic destinations, and bespoke tailor-made journeys.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} dark`}>
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#D4AF37] selection:text-[#050505]">
        {children}
      </body>
    </html>
  );
}
