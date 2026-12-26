"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "../privacy-policy/legal.module.css";

export default function TermsConditionsClient() {
  const { language } = useLanguage();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">{language === "hi" ? "होम" : "Home"}</Link>
            <span className={styles.sep}>/</span>
            <span>{language === "hi" ? "नियम और शर्तें" : "Terms & Conditions"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "नियम और शर्तें" : "Terms & Conditions"}
          </h1>
          <p className={styles.updated}>
            {language === "hi" ? "अंतिम अपडेट: सितंबर 2026" : "Last Updated: September 2026"}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section>
            <h2>
              {language === "hi" ? "1. वेबसाइट और ऑर्डर के नियम" : "1. Commercial Relationship & Scope"}
            </h2>
            <p>
              {language === "hi"
                ? "ये नियम BHAYA INDIA वेबसाइट से की गई सभी ऑनलाइन शॉपिंग, ऑर्डर और होलसेल पूछताछ पर लागू होते हैं। वेबसाइट का उपयोग या ऑर्डर करने का मतलब है कि आप इन नियमों से सहमत हैं।"
                : "These terms govern all online purchases, order requests, and wholesale quotations completed on the Bhaya India website. By browsing our catalogue or placing orders, you agree to abide by these terms."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "2. प्रोडक्ट की जानकारी और कारीगरी" : "2. Product Representations & Specifications"}
            </h2>
            <p>
              {language === "hi"
                ? "हम हर प्रोडक्ट की सही जानकारी, साइज़ और फोटो दिखाने की पूरी कोशिश करते हैं। चूंकि कई प्रोडक्ट्स हाथ से बने होते हैं, इसलिए रंग या बनावट में हल्का फर्क असली कारीगरी की पहचान है।"
                : "We strive for meticulous accuracy in describing materials, dimensions, and contents. Because many pieces involve genuine Indian artisan handcraft, slight natural variations in texture and detailing are hallmarks of authentic craftsmanship."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "3. कीमत, टैक्स और पेमेंट" : "3. Pricing, Taxes & Payment Verification"}
            </h2>
            <p>
              {language === "hi"
                ? "वेबसाइट पर दिखाई गई सभी खुदरा कीमतें भारतीय रुपये (INR) में GST सहित होती हैं। होलसेल या बल्क ऑर्डर की कीमतें अलग से कन्फर्म की जाती हैं।"
                : "All retail prices displayed in our catalogue are quoted in Indian Rupees (INR) inclusive of applicable GST. Institutional and bulk quotations are confirmed via official invoice. Orders are dispatched upon confirmed payment or verified COD arrangement."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. शिपिंग और क्वालिटी चेक" : "4. Shipping, Transit Risk & Quality Inspection"}
            </h2>
            <p>
              {language === "hi"
                ? "हर ऑर्डर भेजने से पहले चेक किया जाता है और भरोसेमंद कूरियर से भेजा जाता है। अगर डिलीवरी में कोई सामान टूटा-फूटा मिले, तो कृपया 48 घंटे के अंदर फोटो या वीडियो के साथ हमें बताएं।"
                : "Every order undergoes pre-dispatch quality verification and is dispatched through certified national logistics couriers. In the rare event of transit damage, customers must document package condition and notify us within 48 hours for replacement assistance."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. कानूनी नियम" : "5. Governing Jurisdiction"}
            </h2>
            <p>
              {language === "hi"
                ? "सभी ऑर्डर और लेन-देन भारत के कानूनों के तहत आएंगे।"
                : "All commercial agreements and transactions are governed under the laws of India, subject to the jurisdiction of courts in New Delhi, India."}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
