import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import TrackOrderClient from "./TrackOrderClient";
import styles from "./track-order.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/track-order",
    fallbackTitle: "Track Order Status — BHAYA INDIA",
    fallbackDescription:
      "Live order and shipment tracking for BHAYA INDIA customers. Check delivery status using your Order ID and mobile number.",
  });
}

export default function TrackOrderPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Track Order", url: "/track-order" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumb) }}
      />
      <Header />
      <main className={styles.trackPage}>
        <Suspense
          fallback={
            <div className={styles.container} style={{ textAlign: "center", padding: "60px 0" }}>
              <p style={{ color: "var(--navy, #123456)", fontWeight: 600 }}>Loading Tracking Desk...</p>
            </div>
          }
        >
          <TrackOrderClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
