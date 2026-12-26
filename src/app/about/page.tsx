import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import AboutClient from "./AboutClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/about",
    fallbackTitle: "About Us — Our Story, Values & Mission | BHAYA INDIA",
    fallbackDescription:
      "BHAYA INDIA एक भारतीय Business & E-commerce Platform है, जो ग्राहकों, स्थानीय दुकानदारों और निर्माताओं को भरोसे के साथ जोड़ता है।",
  });
}

export default function AboutPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <AboutClient />
      <Footer />
    </>
  );
}
