"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { SiteSettings } from "@/lib/types";
import styles from "./legal.module.css";

export default function PrivacyPolicyClient({ settings }: { settings: SiteSettings }) {
  const { language } = useLanguage();

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">{language === "hi" ? "होम" : "Home"}</Link>
            <span className={styles.sep}>/</span>
            <span>{language === "hi" ? "प्राइवेसी पॉलिसी" : "Privacy Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "प्राइवेसी पॉलिसी" : "Privacy Policy"}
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
              {language === "hi"
                ? "1. आपकी प्राइवेसी हमारा भरोसा है"
                : "1. Commitment to Customer Privacy"}
            </h2>
            <p>
              {language === "hi"
                ? "BHAYA INDIA में ग्राहक का भरोसा सबसे पहले है — 'जहाँ भाया, वहाँ भरोसा'। हम आपकी निजी जानकारी को पूरी तरह सुरक्षित रखते हैं।"
                : 'At Bhaya India ("we", "our", "us"), we recognize that customer trust is the cornerstone of our business, embodied in our motto "जहाँ भाया, वहाँ भरोसा". We are committed to safeguarding the personal data of all visitors, customers, and partners who interact with our website and services.'}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. हम कौन-सी जानकारी लेते हैं"
                : "2. Information We Collect"}
            </h2>
            <p>
              {language === "hi"
                ? "हम सिर्फ वही जानकारी लेते हैं जो आपका ऑर्डर पूरा करने, डिलीवरी करने और आपकी मदद करने के लिए ज़रूरी है:"
                : "We only collect data necessary to fulfill orders, deliver goods, and respond to enquiries:"}
            </p>
            <ul>
              <li>
                <strong>{language === "hi" ? "संपर्क जानकारी:" : "Contact Information:"}</strong>{" "}
                {language === "hi"
                  ? "ऑर्डर या पूछताछ के समय दिया गया आपका नाम, डिलीवरी पता, फोन नंबर और ईमेल आईडी।"
                  : "Name, delivery address, phone number, and email address provided during checkout or enquiry submission."}
              </li>
              <li>
                <strong>{language === "hi" ? "ऑर्डर की जानकारी:" : "Transactional Details:"}</strong>{" "}
                {language === "hi"
                  ? "आपके खरीदे गए प्रोडक्ट्स, ऑर्डर राशि और पेमेंट स्टेटस। हम कभी भी आपका कार्ड नंबर या बैंकिंग पासवर्ड सेव नहीं करते।"
                  : "Records of products purchased, order values, and payment status. We do not store raw credit card credentials or banking passwords on our servers."}
              </li>
              <li>
                <strong>{language === "hi" ? "संपर्क मैसेज:" : "Communication Records:"}</strong>{" "}
                {language === "hi"
                  ? "वेबसाइट फॉर्म, व्हाट्सऐप या फोन पर भेजे गए आपके सवाल और मैसेज।"
                  : "Queries submitted through our online forms, WhatsApp desk, or telephone support."}
              </li>
            </ul>
          </section>

          <section>
            <h2>
              {language === "hi" ? "3. जानकारी का इस्तेमाल कैसे होता है" : "3. Purpose of Processing"}
            </h2>
            <ul>
              <li>
                {language === "hi"
                  ? "आपके ऑर्डर प्रोसेस करने, कूरियर से डिलीवरी करने और अपडेट भेजने के लिए।"
                  : "Processing orders, shipping products via certified couriers, and sending dispatch notifications."}
              </li>
              <li>
                {language === "hi"
                  ? "कस्टमर सपोर्ट, ऑर्डर ट्रैकिंग और होलसेल पूछताछ का जवाब देने के लिए।"
                  : "Responding to customer support requests, order tracking queries, and wholesale quotations."}
              </li>
              <li>
                {language === "hi"
                  ? "कानूनी और जीएसटी (GST) बिलिंग नियमों को पूरा करने के लिए।"
                  : "Complying with applicable Indian commercial, tax, and GST statutory requirements."}
              </li>
            </ul>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. डेटा की सुरक्षा" : "4. Data Sharing & Security"}
            </h2>
            <p>
              {language === "hi"
                ? "हम आपकी निजी जानकारी कभी किसी को बेचते या शेयर नहीं करते। आपका पता और नंबर सिर्फ पेमेंट और डिलीवरी कूरियर पार्टनर के साथ ऑर्डर पहुंचाने के लिए इस्तेमाल होता है।"
                : "We do not sell, rent, or trade your personal information. Data is shared solely with certified payment processors and national logistics carriers required to fulfill your order."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. हमसे संपर्क करें" : "5. Contact Our Privacy Desk"}
            </h2>
            <p>
              {language === "hi"
                ? "अपने डेटा से जुड़े किसी भी सवाल या जानकारी हटवाने के लिए हमें ईमेल करें: "
                : "For questions regarding data records or deletion requests, contact us at "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a> ({settings.address}).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
