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
            <span>{language === "hi" ? "शिपिंग नीति" : "Shipping Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "शिपिंग एवं डिलीवरी नीति" : "Shipping Policy"}
          </h1>
          <p className={styles.updated}>
            {language === "hi"
              ? "BHAYA INDIA — प्रेषण, कूरियर और ऑर्डर ट्रैकिंग दिशानिर्देश"
              : "BHAYA INDIA — Dispatch, Courier & Order Tracking Guidelines"}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section>
            <h2>
              {language === "hi"
                ? "1. प्रेषण पूर्व गुणवत्ता जांच"
                : "1. Pre-Dispatch Quality Verification"}
            </h2>
            <p>
              {language === "hi"
                ? "BHAYA INDIA के प्रत्येक ऑर्डर को भेजने से पहले गुणवत्ता और पैकिंग की जांच की जाती है। नाजुक पूजा सामग्री, माला और हस्तशिल्प वस्तुओं को सुरक्षित पैकेजिंग के साथ रवाना किया जाता है।"
                : "Every BHAYA INDIA order undergoes pre-dispatch quality verification prior to handover to our logistics partners. Delicate ritual ensembles, garlands, and handicrafts are packed securely to minimize transit risk."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. सेवा क्षेत्र एवं कूरियर पार्टनर्स"
                : "2. Delivery Coverage & Logistics Partners"}
            </h2>
            <p>
              {language === "hi"
                ? "हम प्रमाणित राष्ट्रीय कूरियर भागीदारों के माध्यम से भारत भर में डिलीवरी की सुविधा प्रदान करते हैं। पिनकोड की उपलब्धता और डिलीवरी अवधि चेकआउट या ऑर्डर पुष्टि के समय बताई जाती है।"
                : "Shipments are dispatched across India through certified national logistics couriers. Exact serviceable pincodes, dispatch schedules, and carrier assignments are confirmed at checkout or upon order verification."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "3. शिपिंग शुल्क एवं डिलीवरी समय"
                : "3. Shipping Charges & Delivery Timelines"}
            </h2>
            <p>
              {language === "hi"
                ? "लागू शिपिंग शुल्क (यदि कोई हो) और अनुमानित डिलीवरी समय ग्राहक के पिनकोड, ऑर्डर के वजन और Shopify शिपिंग कॉन्फ़िगरेशन के अनुसार चेकआउट पर पारदर्शी रूप से दिखाए जाते हैं। हम बिना पुष्टि के कोई अनुमानित या अपुष्ट समय-सीमा का वादा नहीं करते।"
                : "Applicable shipping charges (if any) and estimated delivery timelines depend on delivery pincode, parcel weight, and merchant Shopify shipping rates, and are shown transparently at checkout or order confirmation."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. ऑर्डर ट्रैकिंग" : "4. Order Tracking"}
            </h2>
            <p>
              {language === "hi"
                ? "ऑर्डर डिस्पैच होने पर कूरियर विवरण और ट्रैकिंग जानकारी साझा की जाती है। आप हमारे "
                : "Tracking details are provided once your consignment is dispatched. You can check live order milestones anytime on our "}
              <Link href="/track-order" style={{ color: "var(--gold-dark)", fontWeight: 600 }}>
                {language === "hi" ? "ऑर्डर ट्रैक करें" : "Track Order"}
              </Link>
              {language === "hi" ? " पेज पर कभी भी स्थिति देख सकते हैं।" : " page."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. शिपिंग सहायता डेस्क" : "5. Shipping Support Desk"}
            </h2>
            <p>
              {language === "hi"
                ? "शिपिंग या डिलीवरी से संबंधित किसी भी प्रश्न के लिए हमसे संपर्क करें: "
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
