import type { Metadata } from "next";
import { Poppins, Playfair_Display, Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Honeymoon · شهر العسل — Pure Wild Flower & Mānuka Honey",
  description:
    "Discover pure, raw, unheated honey curated by Honeymoon (شهر العسل). Shop Turkish Pure Wild Flower Honey (850g), Natural Raw Honey, and certified 100% Pure New Zealand KĀRE Mānuka Honey UMF 20+ & UMF 25+.",
  keywords: [
    "Honeymoon honey",
    "شهر العسل",
    "Pure Wild Flower Honey",
    "Natural Honey",
    "Manuka Honey",
    "KARE Manuka",
    "UMF 20+",
    "UMF 25+",
    "Turkish honey",
    "New Zealand honey",
    "raw honey",
  ],
  authors: [{ name: "Honeymoon · شهر العسل" }],
  icons: {
    icon: "/images/honeymoon-logo.jpg",
  },
  openGraph: {
    title: "Honeymoon · شهر العسل — Pure Golden Honey",
    description:
      "Pure Wild Flower Honey from Türkiye, raw natural honey, and certified KĀRE Mānuka Honey UMF 20+ & 25+ from New Zealand.",
    siteName: "Honeymoon · شهر العسل",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Honeymoon · شهر العسل",
    description: "Pure Wild Flower, Natural Raw & Certified Mānuka Honey.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${playfair.variable} ${cairo.variable} antialiased bg-background text-foreground cursor-honey`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
