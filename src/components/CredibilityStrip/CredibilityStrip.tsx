"use client";

import styles from "./CredibilityStrip.module.css";
import { useLanguage } from "@/context/LanguageContext";

export default function CredibilityStrip() {
  const { language } = useLanguage();

  const items = [
    {
      id: "cs-quality",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
      label: language === "hi" ? "अच्छी क्वालिटी चेक" : "Verified Quality",
    },
    {
      id: "cs-trusted",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      label: language === "hi" ? "जहाँ भाया, वहाँ भरोसा" : "Trusted Indian Store",
    },
    {
      id: "cs-range",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      ),
      label: language === "hi" ? "सीधे कारीगरों से" : "Authentic Sourcing",
    },
    {
      id: "cs-delivery",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      label: language === "hi" ? "पूरे भारत में डिलीवरी" : "Pan-India Delivery",
    },
    {
      id: "cs-support",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      label: language === "hi" ? "व्हाट्सऐप पर तुरंत मदद" : "Personal Support",
    },
  ];

  return (
    <div className={styles.strip} aria-label="Our commitments">
      <div className={`container ${styles.inner}`}>
        {items.map((item) => (
          <div key={item.id} className={styles.item} id={item.id}>
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.label}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
