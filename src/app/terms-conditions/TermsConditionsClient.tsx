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
            <span>{language === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}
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
              {language === "hi" ? "1. व्यापारिक संबंध एवं दायरा" : "1. Commercial Relationship & Scope"}
            </h2>
            <p>
              {language === "hi"
                ? "ये नियम BHAYA INDIA वेबसाइट पर की गई सभी ऑनलाइन खरीद, ऑर्डर अनुरोध और थोक कोटेशन पर लागू होते हैं। हमारी वेबसाइट का उपयोग करने या ऑर्डर दर्ज करने से आप इन शर्तों से सहमत होते हैं।"
                : "These terms govern all online purchases, order requests, and wholesale quotations completed on the Bhaya India website. By browsing our catalogue or placing orders, you agree to abide by these terms."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "2. उत्पाद विवरण एवं शिल्प कौशल" : "2. Product Representations & Specifications"}
            </h2>
            <p>
              {language === "hi"
                ? "हम प्रत्येक उत्पाद के विवरण, आकार और सामग्री को सटीक रूप से प्रस्तुत करने का प्रयास करते हैं। चूंकि कई उत्पाद भारतीय कारीगरों द्वारा हस्तनिर्मित होते हैं, अतः बनावट या रंग में हल्का प्राकृतिक अंतर प्रामाणिक शिल्प का प्रमाण है।"
                : "We strive for meticulous accuracy in describing materials, dimensions, and contents. Because many pieces involve genuine Indian artisan handcraft, slight natural variations in texture and detailing are hallmarks of authentic craftsmanship."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "3. मूल्य, कर एवं भुगतान सत्यापन" : "3. Pricing, Taxes & Payment Verification"}
            </h2>
            <p>
              {language === "hi"
                ? "कैटलॉग में दिखाए गए सभी खुदरा मूल्य भारतीय रुपये (INR) में लागू जीएसटी सहित होते हैं। संस्थागत एवं थोक ऑर्डर के लिए मूल्य कोटेशन द्वारा सुनिश्चित किए जाते हैं।"
                : "All retail prices displayed in our catalogue are quoted in Indian Rupees (INR) inclusive of applicable GST. Institutional and bulk quotations are confirmed via official invoice. Orders are dispatched upon confirmed payment or verified COD arrangement."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. शिपिंग, गुणवत्ता जांच एवं क्षति" : "4. Shipping, Transit Risk & Quality Inspection"}
            </h2>
            <p>
              {language === "hi"
                ? "प्रत्येक ऑर्डर प्रेषण से पहले गुणवत्ता जांच से गुजरता है और प्रमाणित कूरियर द्वारा भेजा जाता है। परिवहन में किसी क्षति की स्थिति में ग्राहकों को डिलीवरी के 48 घंटे के भीतर पैकेज के प्रमाण सहित सूचित करना होगा।"
                : "Every order undergoes pre-dispatch quality verification and is dispatched through certified national logistics couriers. In the rare event of transit damage, customers must document package condition and notify us within 48 hours for replacement assistance."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. न्यायिक क्षेत्राधिकार" : "5. Governing Jurisdiction"}
            </h2>
            <p>
              {language === "hi"
                ? "सभी लेन-देन एवं समझौते भारत के कानूनों के अधीन होंगे।"
                : "All commercial agreements and transactions are governed under the laws of India, subject to the jurisdiction of courts in New Delhi, India."}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
