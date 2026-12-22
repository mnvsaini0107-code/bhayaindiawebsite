import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BrandSplash from "@/components/BrandSplash/BrandSplash";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider, Locale } from "@/context/LanguageContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BHAYA INDIA — Online Store | जहाँ भाया, वहाँ भरोसा",
    template: "%s | BHAYA INDIA",
  },
  description:
    "Shop authentic Indian Puja Malas, Bhagwan Jaymalas, Festive Garlands, Wedding Essentials, Handicrafts, and Gift Items online directly from BHAYA INDIA.",
  keywords: [
    "Bhaya India",
    "online shopping India",
    "Puja Mala",
    "Bhagwan Jaymala",
    "Wedding Essentials",
    "Festive Garlands",
    "Indian Handicrafts",
    "D2C Indian store",
  ],
  openGraph: {
    siteName: "BHAYA INDIA",
    type: "website",
    locale: "en_IN",
  },
  metadataBase: new URL("https://bhayaindia.com"),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("bhaya_locale")?.value;
  const initialLocale: Locale = rawLocale === "hi" ? "hi" : "en";

  return (
    <html
      lang={initialLocale === "hi" ? "hi-IN" : "en-IN"}
      className={plusJakartaSans.variable}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider initialLocale={initialLocale}>
          <CartProvider>
            <BrandSplash />
            {children}
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

