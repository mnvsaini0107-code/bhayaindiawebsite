"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./B2BCompactBanner.module.css";

export default function B2BCompactBanner() {
  const { t } = useLanguage();

  return (
    <section className={styles.strip} aria-label="Business and Partner Portals">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>{t("navB2bPartners")}</span>
            <h2 className={styles.title}>{t("b2bStripLabel")}</h2>
            <p className={styles.desc}>{t("b2bStripDesc")}</p>
          </div>

          <div className={styles.links}>
            <Link href="/wholesale" className={styles.linkCard}>
              {t("navWholesale")} →
            </Link>
            <Link href="/become-a-seller" className={styles.linkCard}>
              {t("navSeller")} →
            </Link>
            <Link href="/manufacturers" className={styles.linkCard}>
              {t("navManufacturer")} →
            </Link>
            <Link href="/bhaya-india-2" className={styles.linkCard}>
              {t("navBhaya2")} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
