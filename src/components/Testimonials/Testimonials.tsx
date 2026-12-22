"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Testimonial } from "@/lib/types";
import styles from "./Testimonials.module.css";

interface Props {
  testimonials?: Testimonial[];
}

export default function Testimonials({ testimonials = [] }: Props) {
  const { language } = useLanguage();
  const hasVerified = testimonials.length > 0;

  return (
    <section className={`section ${styles.testimonialsSection}`} aria-labelledby="testimonials-heading">
      <div className="container">
        {/* Editorial Section Header */}
        <div className={styles.header}>
          <div className="eyebrow eyebrow--gold">
            <span className="eyebrow-line" />
            {language === "hi" ? "ग्राहकों का विश्वास" : "Verified Customer Trust"}
          </div>
          <h2 className={styles.heading} id="testimonials-heading">
            {hasVerified
              ? language === "hi"
                ? "सत्यापित ग्राहक अनुभव"
                : "What Our Customers Say"
              : language === "hi"
              ? "सत्यापित ग्राहक समीक्षाएं"
              : "Verified Customer Reviews"}
          </h2>
          <p className={styles.subtext}>
            {language === "hi"
              ? "केवल वास्तविक एवं सत्यापित ऑर्डरों से प्राप्त सच्ची ग्राहक समीक्षाएं।"
              : "Genuine feedback exclusively from verified BHAYA INDIA customers across India."}
          </p>
        </div>

        {hasVerified ? (
          <div className={styles.grid}>
            {testimonials.slice(0, 6).map((item, idx) => (
              <article key={item.id} className={styles.testimonialCol}>
                <div className={styles.topRow}>
                  <div className={styles.stars} aria-label={`${item.rating} out of 5 stars`}>
                    {"★".repeat(Math.max(1, Math.min(5, Math.round(item.rating || 5))))}
                  </div>
                  <span className={styles.reviewIndex}>0{idx + 1}</span>
                </div>
                <p className={styles.quote}>&ldquo;{item.review}&rdquo;</p>
                <div className={styles.reviewerMeta}>
                  <strong className={styles.reviewerName}>{item.customerName}</strong>
                  {(item.role || item.company) && (
                    <span className={styles.reviewerRole}>
                      {[item.role, item.company].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Truthful Content State when zero verified testimonials exist yet */
          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border-medium, rgba(18,52,86,0.12))",
              borderRadius: "10px",
              padding: "44px 24px",
              textAlign: "center",
              maxWidth: "660px",
              margin: "2rem auto 0",
              boxShadow: "var(--shadow-subtle, 0 4px 16px rgba(18,52,86,0.06))",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                background: "rgba(197,160,89,0.15)",
                color: "var(--gold-dark, #a8833c)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                borderRadius: "4px",
                marginBottom: "14px",
              }}
            >
              {language === "hi" ? "केवल सत्यापित समीक्षाएं" : "Verified Reviews Only"}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-display, sans-serif)",
                fontSize: "21px",
                color: "var(--sapphire, #123456)",
                marginBottom: "12px",
                fontWeight: 700,
              }}
            >
              {language === "hi" ? "ग्राहक समीक्षा — सत्यापन प्रक्रिया जारी" : "Verified Customer Reviews — Coming Soon"}
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-secondary, #4A5B6D)",
                lineHeight: 1.7,
                marginBottom: "24px",
              }}
            >
              {language === "hi"
                ? "हमारी सख्त सत्यनिष्ठ सामग्री नीति के अनुसार, हम कोई भी कृत्रिम समीक्षा या काल्पनिक रेटिंग प्रकाशित नहीं करते हैं। वास्तविक डिलीवर किए गए ऑर्डरों से प्राप्त ग्राहक समीक्षाओं का सत्यापन जारी है और वे शीघ्र यहाँ प्रकाशित होंगी।"
                : "Under our Truthful Content Policy, we never display fabricated testimonials or invented star ratings. Authentic customer reviews from verified delivered orders will appear here as they are collected."}
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/products" className="btn btn-primary" style={{ fontSize: "13px" }}>
                {language === "hi" ? "उत्पाद सूची देखें →" : "Shop Collection →"}
              </Link>
              <Link href="/contact" className="btn btn-secondary" style={{ fontSize: "13px" }}>
                {language === "hi" ? "अपना अनुभव साझा करें" : "Share Your Feedback"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
