"use client";

import Link from "next/link";
import type { BhayaShopifyProduct } from "@/lib/shopify/types";
import { useLanguage } from "@/context/LanguageContext";
import ProductCard from "@/components/ProductCard/ProductCard";
import styles from "@/components/FeaturedProducts/FeaturedProducts.module.css";

interface Props {
  type: "new-arrivals" | "best-sellers";
  products: BhayaShopifyProduct[];
  whatsappNumber: string;
}

export default function ProductShelfClient({ type, products, whatsappNumber }: Props) {
  const { t } = useLanguage();

  const isBestSellers = type === "best-sellers";
  const eyebrow = isBestSellers ? t("bestSellersEyebrow") : t("newArrivalsEyebrow");
  const heading = isBestSellers ? t("bestSellersTitle") : t("newArrivalsTitle");
  const viewAllHref = isBestSellers
    ? "/products?filter=best-sellers"
    : "/products?filter=new-arrivals";

  return (
    <section
      className={`section ${isBestSellers ? "" : "section--warm"}`}
      aria-labelledby={`shelf-heading-${type}`}
    >
      <div className="container">
        <div className={styles.sectionHeader}>
          <div>
            <div className="eyebrow eyebrow--gold">
              <span className="eyebrow-line" />
              {eyebrow}
            </div>
            <h2 className={styles.heading} id={`shelf-heading-${type}`}>
              {heading}
            </h2>
          </div>

          <Link href={viewAllHref} className={styles.viewAllTop}>
            {t("viewAll")}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
