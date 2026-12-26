import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import ContactClient from "./ContactClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/contact",
    fallbackTitle: "Contact Us — Customer Desk & Business Inquiries | BHAYA INDIA",
    fallbackDescription:
      "Get in touch with BHAYA INDIA for product enquiries, order help, wholesale requests, or general questions via WhatsApp, phone, or email.",
  });
}

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <ContactClient />
      <Footer />
    </>
  );
}
