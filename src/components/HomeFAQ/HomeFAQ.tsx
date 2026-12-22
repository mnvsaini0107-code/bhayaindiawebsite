"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./HomeFAQ.module.css";
import { useLanguage } from "@/context/LanguageContext";

interface FAQItem {
  id: string;
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    qEn: "How can I order products online from BHAYA INDIA?",
    qHi: "मैं BHAYA INDIA से ऑनलाइन उत्पाद कैसे ऑर्डर कर सकता हूँ?",
    aEn: "Browse our catalogue, open any product page, select your preferred quantity or variant, and click Add to Bag or Buy Now. For custom-quote or festive bulk sets, you can also send an instant WhatsApp enquiry directly from the product page.",
    aHi: "हमारी उत्पाद सूची देखें, किसी भी उत्पाद को चुनें, मात्रा या विकल्प चुनें और 'बैग में जोड़ें' या 'अभी खरीदें' पर क्लिक करें। कस्टम कोट या उत्सव/थोक सेट के लिए आप उत्पाद पेज से सीधे व्हाट्सएप पूछताछ भी कर सकते हैं।",
  },
  {
    id: "faq-2",
    qEn: "How can I track my order after placing it?",
    qHi: "ऑर्डर करने के बाद मैं अपने ऑर्डर को कैसे ट्रैक कर सकता हूँ?",
    aEn: "You can track your order anytime using our Track Order page with your Order ID and registered mobile number, or sign in to your Customer Account to view live status milestones from Order Placed to Delivered.",
    aHi: "आप किसी भी समय 'ऑर्डर ट्रैक करें' पेज पर अपना ऑर्डर नंबर और मोबाइल नंबर दर्ज करके या अपने 'ग्राहक खाते' में लॉगिन करके ऑर्डर की लाइव स्थिति देख सकते हैं।",
  },
  {
    id: "faq-3",
    qEn: "What payment options are supported?",
    qHi: "कौन-कौन से भुगतान विकल्प उपलब्ध हैं?",
    aEn: "Our checkout is engineered for Shopify's official secure checkout supporting UPI, Debit/Credit Cards, Net Banking, and Cash on Delivery (where enabled in the merchant store). Until automated gateway credentials are finalized, orders can be placed for concierge confirmation.",
    aHi: "हमारा चेकआउट Shopify के सुरक्षित पेमेंट पोर्टल (UPI, डेबिट/क्रेडिट कार्ड, नेट बैंकिंग और उपलब्ध होने पर COD) के लिए निर्मित है। स्वचालित पेमेंट गेटवे सक्रिय होने तक आप ऑर्डर अनुरोध या व्हाट्सएप डेस्क के माध्यम से पुष्टि कर सकते हैं।",
  },
  {
    id: "faq-4",
    qEn: "Are BHAYA INDIA products quality-checked before dispatch?",
    qHi: "क्या BHAYA INDIA के उत्पाद भेजने से पहले गुणवत्ता जांच से गुजरते हैं?",
    aEn: "Yes. Guided by our motto 'जहाँ भाया, वहाँ भरोसा', every order undergoes pre-dispatch inspection and protective packaging. If an item arrives damaged in transit, please report it within 48 hours of delivery for replacement assistance.",
    aHi: "हाँ। 'जहाँ भाया, वहाँ भरोसा' के संकल्प के अनुसार हर उत्पाद प्रेषण से पहले गुणवत्ता जांच और सुरक्षित पैकिंग से गुजरता है। यदि परिवहन के दौरान कोई क्षति होती है, तो कृपया डिलीवरी के 48 घंटे के भीतर सूचित करें।",
  },
  {
    id: "faq-5",
    qEn: "Do you also support wholesale, wedding bulk orders, or seller partnerships?",
    qHi: "क्या आप थोक, विवाह बल्क ऑर्डर या विक्रेता साझेदारी की सुविधा भी देते हैं?",
    aEn: "Yes! While our storefront is built for effortless individual D2C shopping, we also maintain dedicated portals for Wholesale & B2B buyers, local sellers, and Indian manufacturers—accessible via our footer or at +91 87266 90926.",
    aHi: "हाँ! व्यक्तिगत ऑनलाइन खरीदारी के साथ-साथ हम थोक (B2B) खरीदारों, स्थानीय विक्रेताओं और निर्माताओं के लिए समर्पित पोर्टल भी चलाते हैं—जिन्हें आप फ़ुटर लिंक या +91 87266 90926 पर संपर्क करके देख सकते हैं।",
  },
];

export default function HomeFAQ() {
  const { language } = useLanguage();
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={styles.section} aria-labelledby="home-faq-heading">
      <div className="container">
        <div className={styles.header}>
          <div className="eyebrow eyebrow--gold">
            <span className="eyebrow-line" />
            {language === "hi" ? "जिज्ञासा एवं समाधान" : "FREQUENTLY ASKED QUESTIONS"}
          </div>

          <h2 className={styles.title} id="home-faq-heading">
            {language === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
          </h2>

          <p className={styles.subtitle}>
            {language === "hi"
              ? "ऑनलाइन खरीदारी, डिलीवरी, ऑर्डर ट्रैकिंग और ग्राहक सेवा से जुड़े प्रमुख उत्तर।"
              : "Helpful answers about ordering online, delivery, tracking, quality assurance, and customer support."}
          </p>
        </div>

        <div className={styles.accordion}>
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
                <button
                  type="button"
                  className={styles.trigger}
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  id={`home-faq-trigger-${item.id}`}
                >
                  <span className={styles.question}>
                    {language === "hi" ? item.qHi : item.qEn}
                  </span>
                  <svg
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {isOpen && (
                  <div className={styles.answer}>
                    {language === "hi" ? item.aHi : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.actionRow}>
          <Link href="/faq" className="btn btn-secondary">
            {language === "hi" ? "सभी सवाल एवं उत्तर देखें" : "View All Questions & Answers"} →
          </Link>
        </div>
      </div>
    </section>
  );
}
