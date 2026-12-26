import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import ShippingPolicyClient from "./ShippingPolicyClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/shipping-policy",
    fallbackTitle: "Shipping Policy — BHAYA INDIA",
    fallbackDescription:
      "Shipping, pre-dispatch quality inspection, courier delivery, and order tracking policy for BHAYA INDIA orders across India.",
  });
}

export default function ShippingPolicyPage() {
  const settings = getSiteSettings();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Shipping Policy", url: "/shipping-policy" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <ShippingPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
