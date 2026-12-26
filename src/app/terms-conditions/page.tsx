import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import TermsConditionsClient from "./TermsConditionsClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/terms-conditions",
    fallbackTitle: "Terms & Conditions — BHAYA INDIA",
    fallbackDescription:
      "Official terms of service and commercial sale conditions for BHAYA INDIA transactions.",
  });
}

export default function TermsConditionsPage() {
  const settings = getSiteSettings();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Terms & Conditions", url: "/terms-conditions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <TermsConditionsClient />
      <Footer settings={settings} />
    </>
  );
}
