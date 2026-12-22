"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site-config";
import styles from "./PromoBanner.module.css";

export default function PromoBanner() {
  const { t, language } = useLanguage();

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    language === "hi"
      ? "नमस्कार BHAYA INDIA, मुझे उत्सव / विवाह सामग्री या कस्टम ऑर्डर के बारे में जानकारी चाहिए।"
      : "Hello BHAYA INDIA, I would like help with festive / wedding items or a custom order."
  )}`;

  return (
    <section className={styles.bannerSection} aria-labelledby="promo-banner-heading">
      <div className="container">
        <div className={styles.bannerCard}>
          <div className={styles.bannerContent}>
            <span className={styles.eyebrow}>{t("promoBannerEyebrow")}</span>
            <h2 className={styles.heading} id="promo-banner-heading">
              {t("promoBannerTitle")}
            </h2>
            <p className={styles.desc}>{t("promoBannerDesc")}</p>
            <div className={styles.actions}>
              <Link href="/products?category=wedding-marriage-items" className="btn btn-gold">
                {t("promoBannerCtaPrimary")} →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-white"
              >
                {t("promoBannerCtaSecondary")}
              </a>
            </div>
          </div>

          <div className={styles.highlights}>
            <div className={styles.highlightItem}>
              <span className={styles.highlightBadge}>01</span>
              <div>
                <strong>{language === "hi" ? "गुणवत्ता की जांच" : "Pre-Dispatch Inspection"}</strong>
                <p>
                  {language === "hi"
                    ? "हर ऑर्डर सुरक्षित पैकिंग और जांच के बाद भेजा जाता है।"
                    : "Every order is carefully inspected and safely packed prior to dispatch."}
                </p>
              </div>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightBadge}>02</span>
              <div>
                <strong>{language === "hi" ? "पारदर्शी कीमत" : "Honest Pricing"}</strong>
                <p>
                  {language === "hi"
                    ? "कोई छिपा शुल्क नहीं — स्पष्ट रिटेल और कस्टम कोट मूल्य।"
                    : "No inflated markups or hidden charges — transparent retail & custom quotes."}
                </p>
              </div>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightBadge}>03</span>
              <div>
                <strong>{language === "hi" ? "सीधा ग्राहक सहयोग" : "Direct Human Support"}</strong>
                <p>
                  {language === "hi"
                    ? "ऑर्डर से डिलीवरी तक फोन और व्हाट्सएप पर सीधी सहायता।"
                    : "Real support via phone and WhatsApp from product selection to delivery."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
