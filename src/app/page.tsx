import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import CredibilityStrip from "@/components/CredibilityStrip/CredibilityStrip";
import CategoryShowcase from "@/components/CategoryShowcase/CategoryShowcase";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";
import PromoBanner from "@/components/PromoBanner/PromoBanner";
import ProductShelf from "@/components/ProductShelf/ProductShelf";
import WhyBhayaIndia from "@/components/WhyBhayaIndia/WhyBhayaIndia";
import TestimonialsSection from "@/components/Testimonials/TestimonialsSection";
import HomeFAQ from "@/components/HomeFAQ/HomeFAQ";
import B2BCompactBanner from "@/components/B2BCompactBanner/B2BCompactBanner";
import { buildPageMetadata } from "@/lib/seo";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  safeJsonLd,
} from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/",
    fallbackTitle: "BHAYA INDIA — Online Store | जहाँ भाया, वहाँ भरोसा",
    fallbackDescription:
      "Shop authentic Indian Puja Malas, Bhagwan Jaymalas, Festive Garlands, Wedding Essentials, Handicrafts, and Gift Items online directly from BHAYA INDIA.",
  });
}

export default function HomePage() {
  const orgSchema = generateOrganizationSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webSiteSchema) }}
      />
      <Header />
      <main>
        {/* 1. D2C Shopping Hero */}
        <Hero />

        {/* 2. Customer Trust & Value Assurances */}
        <CredibilityStrip />

        {/* 3. Featured Categories */}
        <CategoryShowcase />

        {/* 4. Featured Products */}
        <FeaturedProducts />

        {/* 5. Genuine Storefront Value Banner */}
        <PromoBanner />

        {/* 6. New Arrivals (renders when verified new products exist) */}
        <ProductShelf type="new-arrivals" limit={4} />

        {/* 7. Best Sellers (renders ONLY when verified bestselling data exists) */}
        <ProductShelf type="best-sellers" limit={4} />

        {/* 8. Why Choose BHAYA INDIA */}
        <WhyBhayaIndia />

        {/* 9. Verified Testimonials Only */}
        <TestimonialsSection />

        {/* 10. Customer FAQs */}
        <HomeFAQ />

        {/* 11. Preserved Secondary B2B / Partner Access */}
        <B2BCompactBanner />
      </main>
      <Footer />
    </>
  );
}
