import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/privacy-policy",
    fallbackTitle: "Privacy Policy — BHAYA INDIA",
    fallbackDescription:
      "Official privacy policy and customer data protection standards of BHAYA INDIA.",
  });
}

export default function PrivacyPolicyPage() {
  const settings = getSiteSettings();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <PrivacyPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
