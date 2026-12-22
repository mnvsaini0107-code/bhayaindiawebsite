"use client";

import Link from "next/link";
import Image from "next/image";
import type { BhayaCollection } from "@/lib/shopify/types";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedCategoryName, getLocalizedCategoryDesc } from "@/lib/shopify/utils";
import styles from "./CategoryShowcase.module.css";

export default function CategoryShowcaseClient({ categories }: { categories: BhayaCollection[] }) {
  const { language, t } = useLanguage();

  if (!categories || categories.length === 0) return null;

  const circularCategories = categories.slice(0, 10);
  const featuredGridCategories = categories.slice(0, 6);

  return (
    <section
      id="categories"
      className={`section section--warm ${styles.categorySection}`}
      aria-labelledby="categories-heading"
    >
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className="eyebrow eyebrow--gold">
            <span className="eyebrow-line" />
            {t("catShowcaseEyebrow")}
          </div>
          <div className={styles.headerRow}>
            <h2 className={styles.sectionHeading} id="categories-heading">
              {language === "hi" ? "श्रेणी के अनुसार खरीदारी करें" : "Shop by Category"}
            </h2>
            <Link href="/products" className={styles.exploreAllLink}>
              {t("catShowcaseViewAll")}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Circular Quick-Category Strip (Real Active Categories) */}
        <div className={styles.circularStrip} aria-label="Quick Category Selection">
          {circularCategories.map((cat) => {
            const displayName = getLocalizedCategoryName(cat, language);
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className={styles.circularCard}
                id={`cat-circle-${cat.slug}`}
              >
                <div className={styles.circularRing}>
                  <div className={styles.circularThumb}>
                    <Image
                      src={cat.image || "/assets/bhaya-india-logo.png"}
                      alt={displayName}
                      fill
                      className={styles.circularImg}
                      sizes="90px"
                    />
                  </div>
                </div>
                <span className={styles.circularLabel}>{displayName}</span>
              </Link>
            );
          })}
        </div>

        {/* Main Featured Categories Visual Grid */}
        <div className={styles.gridShowcase}>
          {featuredGridCategories.map((cat) => {
            const displayName = getLocalizedCategoryName(cat, language);
            const displayDesc = getLocalizedCategoryDesc(cat, language);
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className={styles.categoryCard}
                id={`cat-card-${cat.slug}`}
              >
                <div className={styles.cardImageWrap}>
                  <Image
                    src={cat.image || "/assets/bhaya-india-logo.png"}
                    alt={displayName}
                    fill
                    className={styles.cardImg}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className={styles.cardOverlay} />
                  <div className={styles.cardContent}>
                    <span className={styles.countBadge}>
                      {cat.productCount > 0
                        ? t("catProductsCount", { count: cat.productCount })
                        : t("catCatalogueText")}
                    </span>
                    <h3 className={styles.cardTitle}>{displayName}</h3>
                    <p className={styles.cardDesc}>{displayDesc}</p>
                    <span className={styles.cardCta}>{t("catExploreCta")} →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
