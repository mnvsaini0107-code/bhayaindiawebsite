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
            <span>{language === "hi" ? "रिटर्न एवं रिफंड नीति" : "Return & Refund Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "रिटर्न एवं रिफंड नीति" : "Return & Refund Policy"}
          </h1>
          <p className={styles.updated}>
            {language === "hi"
              ? "BHAYA INDIA — रिप्लेसमेंट, क्षति रिपोर्टिंग एवं रिफंड दिशानिर्देश"
              : "BHAYA INDIA — Replacement, Transit Damage & Refund Guidelines"}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <section>
            <h2>
              {language === "hi"
                ? "1. परिवहन क्षति या गलत उत्पाद मिलने पर रिप्लेसमेंट"
                : "1. Transit Damage & Wrong Item Replacement"}
            </h2>
            <p>
              {language === "hi"
                ? "प्रत्येक ऑर्डर प्रेषण से पहले गुणवत्ता जांच से गुजरता है। दुर्लभ स्थिति में यदि उत्पाद परिवहन के दौरान क्षतिग्रस्त हो जाता है या गलत उत्पाद प्राप्त होता है, तो कृपया डिलीवरी के 48 घंटे के भीतर पैकेज व उत्पाद के स्पष्ट फोटो/वीडियो के साथ हमारे ग्राहक डेस्क को सूचित करें ताकि त्वरित रिप्लेसमेंट की प्रक्रिया शुरू की जा सके।"
                : "Every order undergoes pre-dispatch quality verification. In the rare event of transit damage or an incorrect item received, customers must document the package condition and notify our customer desk within 48 hours of delivery so we can initiate replacement assistance."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. हस्तनिर्मित एवं पारंपरिक उत्पादों की प्रकृति"
                : "2. Nature of Handcrafted & Artisanal Products"}
            </h2>
            <p>
              {language === "hi"
                ? "चूंकि हमारे अधिकांश उत्पाद हस्तनिर्मित पूजा सामग्री, माला और भारतीय शिल्प हैं, अतः रंग, बनावट या कारीगरी में हल्का प्राकृतिक अंतर प्रामाणिक हस्तशिल्प की पहचान है और इसे दोष नहीं माना जाता।"
                : "Because many BHAYA INDIA items are genuinely handcrafted by Indian artisans, minor natural variations in texture, finish, or hand-assembled detailing are hallmarks of authentic craftsmanship rather than manufacturing defects."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "3. सामान्य रिटर्न एवं रिफंड शर्तें"
                : "3. General Return Eligibility & Refunds"}
            </h2>
            <p>
              {language === "hi"
                ? "स्वीकृत रिटर्न या कैंसिलेशन की स्थिति में, उत्पाद अप्रयुक्त और मूल पैकेजिंग में होना आवश्यक है। रिफंड केवल मूल भुगतान माध्यम पर या मर्चेंट पुष्टि के अनुसार प्रोसेस किया जाता है। विशिष्ट श्रेणी-आधारित रिटर्न अवधि एवं रिफंड कार्यदिवस अंतिम मर्चेंट नीति के अनुसार लागू होते हैं।"
                : "Where a return or cancellation is approved by our customer desk, products must be unused and in original packaging. Approved refunds are processed back to the original payment method or per confirmed merchant resolution. Category-specific return eligibility windows and exact refund settlement timelines are finalized per merchant terms."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. सहायता कैसे प्राप्त करें" : "4. How to Raise a Request"}
            </h2>
            <p>
              {language === "hi"
                ? "किसी भी रिप्लेसमेंट या रिफंड सहायता के लिए अपने ऑर्डर ID के साथ संपर्क करें: "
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
