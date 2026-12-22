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
            <span>{language === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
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
                ? "1. ग्राहक गोपनीयता के प्रति प्रतिबद्धता"
                : "1. Commitment to Customer Privacy"}
            </h2>
            <p>
              {language === "hi"
                ? "BHAYA INDIA में हम मानते हैं कि ग्राहक का विश्वास हमारे व्यवसाय की नींव है — 'जहाँ भाया, वहाँ भरोसा'। हम अपनी वेबसाइट और सेवाओं का उपयोग करने वाले सभी ग्राहकों और आगंतुकों की व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध हैं।"
                : 'At Bhaya India ("we", "our", "us"), we recognize that customer trust is the cornerstone of our business, embodied in our motto "जहाँ भाया, वहाँ भरोसा". We are committed to safeguarding the personal data of all visitors, customers, and partners who interact with our website and services.'}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi"
                ? "2. हम कौन सी जानकारी एकत्र करते हैं"
                : "2. Information We Collect"}
            </h2>
            <p>
              {language === "hi"
                ? "हम केवल वही जानकारी एकत्र करते हैं जो ऑर्डर पूरा करने, डिलीवरी करने और आपकी पूछताछ का उत्तर देने के लिए आवश्यक हो:"
                : "We only collect data necessary to fulfill orders, deliver goods, and respond to enquiries:"}
            </p>
            <ul>
              <li>
                <strong>{language === "hi" ? "संपर्क जानकारी:" : "Contact Information:"}</strong>{" "}
                {language === "hi"
                  ? "चेकआउट या पूछताछ फॉर्म में दिया गया नाम, डिलीवरी पता, फोन नंबर और ईमेल पता।"
                  : "Name, delivery address, phone number, and email address provided during checkout or enquiry submission."}
              </li>
              <li>
                <strong>{language === "hi" ? "ऑर्डर विवरण:" : "Transactional Details:"}</strong>{" "}
                {language === "hi"
                  ? "खरीदे गए उत्पादों, ऑर्डर मूल्य और भुगतान स्थिति का रिकॉर्ड। हम अपने सर्वर पर कार्ड नंबर या बैंकिंग पासवर्ड संग्रहीत नहीं करते।"
                  : "Records of products purchased, order values, and payment status. We do not store raw credit card credentials or banking passwords on our servers."}
              </li>
              <li>
                <strong>{language === "hi" ? "संवाद रिकॉर्ड:" : "Communication Records:"}</strong>{" "}
                {language === "hi"
                  ? "ऑनलाइन फॉर्म, व्हाट्सएप या फोन सहायता के माध्यम से भेजे गए प्रश्न।"
                  : "Queries submitted through our online forms, WhatsApp desk, or telephone support."}
              </li>
            </ul>
          </section>

          <section>
            <h2>
              {language === "hi" ? "3. जानकारी का उपयोग" : "3. Purpose of Processing"}
            </h2>
            <ul>
              <li>
                {language === "hi"
                  ? "ऑर्डर प्रोसेस करना, प्रमाणित कूरियर द्वारा डिलीवरी करना और डिस्पैच सूचना भेजना।"
                  : "Processing orders, shipping products via certified couriers, and sending dispatch notifications."}
              </li>
              <li>
                {language === "hi"
                  ? "ग्राहक सहायता, ऑर्डर ट्रैकिंग और थोक कोटेशन अनुरोधों का उत्तर देना।"
                  : "Responding to customer support requests, order tracking queries, and wholesale quotations."}
              </li>
              <li>
                {language === "hi"
                  ? "लागू भारतीय वाणिज्यिक, कर एवं जीएसटी नियमों का पालन करना।"
                  : "Complying with applicable Indian commercial, tax, and GST statutory requirements."}
              </li>
            </ul>
          </section>

          <section>
            <h2>
              {language === "hi" ? "4. डेटा साझाकरण एवं सुरक्षा" : "4. Data Sharing & Security"}
            </h2>
            <p>
              {language === "hi"
                ? "हम आपकी व्यक्तिगत जानकारी कभी नहीं बेचते या किराए पर नहीं देते। जानकारी केवल अधिकृत पेमेंट प्रोसेसर और डिलीवरी कूरियर भागीदारों के साथ ऑर्डर पूर्ति हेतु साझा की जाती है।"
                : "We do not sell, rent, or trade your personal information. Data is shared solely with certified payment processors and national logistics carriers required to fulfill your order."}
            </p>
          </section>

          <section>
            <h2>
              {language === "hi" ? "5. गोपनीयता डेस्क से संपर्क" : "5. Contact Our Privacy Desk"}
            </h2>
            <p>
              {language === "hi"
                ? "डेटा रिकॉर्ड या हटाने के अनुरोध के लिए कृपया संपर्क करें: "
                : "For questions regarding data records or deletion requests, contact us at "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a> ({settings.address}).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
