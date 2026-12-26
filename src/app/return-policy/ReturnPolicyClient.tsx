"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { SiteSettings } from "@/lib/types";
import styles from "../privacy-policy/legal.module.css";

export default function ReturnPolicyClient({ settings }: { settings: SiteSettings }) {
  const { language } = useLanguage();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">{language === "hi" ? "होम" : "Home"}</Link>
            <span className={styles.sep}>/</span>
            <span>{language === "hi" ? "रिटर्न और रिफंड पॉलिसी" : "Return & Refund Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "रिटर्न और रिफंड पॉलिसी" : "Return & Refund Policy"}
          </h1>
          <p className={styles.updated}>
            {language === "hi"
              ? "BHAYA INDIA — रिप्लेसमेंट, डैमेज रिपोर्ट और रिफंड की जानकारी"
              : "BHAYA INDIA — Replacement, Transit Damage & Refund Guidelines"}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section>
            <h2>
              {language === "hi"
                ? "1. टूटा-फूटा या गलत सामान मिलने पर रिप्लेसमेंट"
                : "1. Transit Damage & Wrong Item Replacement"}
            </h2>
            <p>
              {language === "hi"
                ? "हर ऑर्डर भेजने से पहले अच्छी तरह चेक किया जाता है। अगर डिलीवरी में कोई सामान टूट-फूट जाए या गलत प्रोडक्ट मिल जाए, तो कृपया 48 घंटे के अंदर पैकेज और प्रोडक्ट की साफ फोटो या वीडियो के साथ हमारी टीम को बताएं ताकि हम रिप्लेसमेंट में मदद कर सकें।"
                : "Every order undergoes pre-dispatch quality verification. In the rare event of transit damage or an incorrect item received, customers must document the package condition and notify our customer desk within 48 hours of delivery so we can initiate replacement assistance."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. हाथ से बने प्रोडक्ट्स की खासियत"
                : "2. Nature of Handcrafted & Artisanal Products"}
            </h2>
            <p>
              {language === "hi"
                ? "हमारे ज़्यादातर प्रोडक्ट्स कारीगरों के हाथ से बने होते हैं। इसलिए रंग या डिज़ाइन में हल्का प्राकृतिक फर्क असली हैंडमेड काम की पहचान है और इसे खराबी नहीं माना जाता।"
                : "Because many BHAYA INDIA items are genuinely handcrafted by Indian artisans, minor natural variations in texture, finish, or hand-assembled detailing are hallmarks of authentic craftsmanship rather than manufacturing defects."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "3. रिटर्न और रिफंड के नियम"
                : "3. General Return Eligibility & Refunds"}
            </h2>
            <p>
              {language === "hi"
                ? "रिटर्न या कैंसिलेशन मंजूर होने पर प्रोडक्ट बिना इस्तेमाल किया हुआ और असली पैकिंग में होना चाहिए। रिफंड आपके असली पेमेंट के तरीके में या कन्फर्म की गई प्रक्रिया से किया जाता है।"
                : "Where a return or cancellation is approved by our customer desk, products must be unused and in original packaging. Approved refunds are processed back to the original payment method or per confirmed merchant resolution. Category-specific return eligibility windows and exact refund settlement timelines are finalized per merchant terms."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. मदद के लिए संपर्क करें" : "4. How to Raise a Request"}
            </h2>
            <p>
              {language === "hi"
                ? "रिप्लेसमेंट या रिफंड के लिए अपने ऑर्डर नंबर के साथ हमसे संपर्क करें: "
                : "To raise a replacement or refund request, please reach out with your Order ID at "}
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
