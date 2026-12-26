import type { Metadata } from "next";
import { getFaqs } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateFAQSchema, safeJsonLd } from "@/lib/schema";
import FAQClient from "./FAQClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/faq",
    fallbackTitle: "Frequently Asked Questions — Help Center | BHAYA INDIA",
    fallbackDescription:
      "Find clear answers about BHAYA INDIA products, online ordering, delivery, returns, and wholesale inquiries.",
  });
}

export default function FAQPage() {
  const published = getFaqs()
    .filter((f) => f.isPublished)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const faqSchema = generateFAQSchema(published);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "FAQs", url: "/faq" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <FAQClient initialFaqs={published} />
    </>
  );
}
