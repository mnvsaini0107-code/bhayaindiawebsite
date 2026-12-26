"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { SiteSettings } from "@/lib/types";
import styles from "../privacy-policy/legal.module.css";

export default function ShippingPolicyClient({ settings }: { settings: SiteSettings }) {
  const { language } = useLanguage();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">{language === "hi" ? "होम" : "Home"}</Link>
            <span className={styles.sep}>/</span>
            <span>{language === "hi" ? "शिपिंग पॉलिसी" : "Shipping Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "शिपिंग और डिलीवरी पॉलिसी" : "Shipping Policy"}
          </h1>
          <p className={styles.updated}>
            {language === "hi"
              ? "BHAYA INDIA — डिस्पैच, कूरियर और ऑर्डर ट्रैकिंग जानकारी"
              : "BHAYA INDIA — Dispatch, Courier & Order Tracking Guidelines"}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section>
            <h2>
              {language === "hi"
                ? "1. भेजने से पहले क्वालिटी चेक"
                : "1. Pre-Dispatch Quality Verification"}
            </h2>
            <p>
              {language === "hi"
                ? "BHAYA INDIA का हर ऑर्डर भेजने से पहले अच्छी तरह चेक और सुरक्षित पैक किया जाता है। नाजुक पूजा सामग्री, माला और हैंडीक्राफ्ट सामान को खास पैकिंग में भेजा जाता है ताकि रास्ते में कोई नुकसान न हो।"
                : "Every BHAYA INDIA order undergoes pre-dispatch quality verification prior to handover to our logistics partners. Delicate ritual ensembles, garlands, and handicrafts are packed securely to minimize transit risk."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. डिलीवरी एरिया और कूरियर पार्टनर्स"
                : "2. Delivery Coverage & Logistics Partners"}
            </h2>
            <p>
              {language === "hi"
                ? "हम भरोसेमंद कूरियर पार्टनर्स के ज़रिए पूरे भारत में डिलीवरी करते हैं। आपके पिनकोड पर डिलीवरी की सुविधा और समय चेकआउट या ऑर्डर कन्फर्मेशन के वक्त बताया जाता है।"
                : "Shipments are dispatched across India through certified national logistics couriers. Exact serviceable pincodes, dispatch schedules, and carrier assignments are confirmed at checkout or upon order verification."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "3. शिपिंग चार्ज और डिलीवरी टाइम"
                : "3. Shipping Charges & Delivery Timelines"}
            </h2>
            <p>
              {language === "hi"
                ? "शिपिंग चार्ज (अगर लागू हो) और अनुमानित डिलीवरी समय आपके पिनकोड, पार्सल के वज़न और BHAYA INDIA की शिपिंग दरों के अनुसार चेकआउट पर साफ-साफ दिखाया जाता है।"
                : "Applicable shipping charges (if any) and estimated delivery timelines depend on delivery pincode, parcel weight, and BHAYA INDIA shipping rates, and are shown transparently at checkout or order confirmation."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. ऑर्डर ट्रैकिंग" : "4. Order Tracking"}
            </h2>
            <p>
              {language === "hi"
                ? "ऑर्डर डिस्पैच होने के बाद आपको कूरियर और ट्रैकिंग की जानकारी दी जाती है। आप कभी भी हमारे "
                : "Tracking details are provided once your consignment is dispatched. You can check live order milestones anytime on our "}
              <Link href="/track-order" style={{ color: "var(--gold-dark)", fontWeight: 600 }}>
                {language === "hi" ? "ऑर्डर ट्रैक करें" : "Track Order"}
              </Link>
              {language === "hi" ? " पेज पर अपने ऑर्डर का स्टेटस देख सकते हैं।" : " page."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. शिपिंग हेल्प डेस्क" : "5. Shipping Support Desk"}
            </h2>
            <p>
              {language === "hi"
                ? "शिपिंग या डिलीवरी से जुड़े किसी भी सवाल के लिए हमसे संपर्क करें: "
                : "For any shipping or dispatch queries, please contact our customer desk at "}
              <a href={`tel:${settings.phone.replace(/\s+/g, "")}`}>{settings.phone}</a>
              {" · "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
