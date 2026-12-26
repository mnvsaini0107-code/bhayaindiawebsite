import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import ReturnPolicyClient from "./ReturnPolicyClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/return-policy",
    fallbackTitle: "Return & Refund Policy — BHAYA INDIA",
    fallbackDescription:
      "Return, replacement for transit damage, and refund assistance guidelines for BHAYA INDIA orders.",
  });
}

export default function ReturnPolicyPage() {
  const settings = getSiteSettings();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Return & Refund Policy", url: "/return-policy" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <ReturnPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
