"use client";

import Link from "next/link";
import type { BhayaShopifyProduct } from "@/lib/shopify/types";
import { useLanguage } from "@/context/LanguageContext";
import ProductCard from "@/components/ProductCard/ProductCard";
import styles from "./FeaturedProducts.module.css";

export default function FeaturedProductsClient({
  products,
  whatsappNumber,
}: {
  products: BhayaShopifyProduct[];
  whatsappNumber: string;
}) {
  const { language, t } = useLanguage();

  return (
    <section className="section" aria-labelledby="featured-heading">
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div>
            <div className="eyebrow eyebrow--gold">
              <span className="eyebrow-line" />
              {language === "hi" ? "चुनिंदा उत्पाद" : "Featured Products"}
            </div>
            <h2 className={styles.heading} id="featured-heading">
              {language === "hi" ? "लोकप्रिय एवं प्रामाणिक संग्रह" : "Curated Festive & Ritual Essentials"}
            </h2>
          </div>

          <Link href="/products" className={styles.viewAllTop}>
            {t("viewAll")}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        {/* 4-Column Responsive Grid using unified truthful ProductCard */}
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>

        {/* Browse Full Catalogue CTA */}
        <div className={styles.sectionFooter}>
          <Link href="/products" className="btn btn-primary" id="view-all-products-btn">
            {t("navShopAll")}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
