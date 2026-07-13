import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Brew & Bean Co. — Freshly Roasted Coffee Haven",
  description: "Savor the moment at our cozy coffee haven. Discover freshly roasted coffee beans, handcrafted espresso drinks, creamy milkshakes, and the perfect brews that warm your soul.",
  keywords: ["coffee shop", "freshly roasted coffee", "espresso", "cappuccino", "mocha", "americano", "milkshakes", "coffee haven", "cozy cafe", "brew and bean"],
  authors: [{ name: "Brew & Bean Co." }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Brew & Bean Co. — Freshly Roasted Coffee Haven",
    description: "Discover irresistible brews at our cozy coffee haven.",
    siteName: "Brew & Bean Co.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brew & Bean Co.",
    description: "Freshly roasted coffee, handcrafted with love.",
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
        className={`${poppins.variable} ${playfair.variable} antialiased bg-background text-foreground cursor-coffee`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
