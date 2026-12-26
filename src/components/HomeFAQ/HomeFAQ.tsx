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
    qHi: "मैं BHAYA INDIA से ऑनलाइन ऑर्डर कैसे करूं?",
    aEn: "Browse our catalogue, open any product page, select your preferred quantity or variant, and click Add to Cart or Buy Now. For custom-quote or festive bulk sets, you can also send an instant WhatsApp enquiry directly from the product page.",
    aHi: "हमारी वेबसाइट पर कोई भी प्रोडक्ट चुनें, मात्रा या वेरिएंट सिलेक्ट करें और 'कार्ट में जोड़ें' या 'अभी खरीदें' पर क्लिक करें। कस्टम या बल्क ऑर्डर के लिए आप प्रोडक्ट पेज से सीधे व्हाट्सऐप पर भी मैसेज कर सकते हैं।",
  },
  {
    id: "faq-2",
    qEn: "How can I track my order after placing it?",
    qHi: "ऑर्डर करने के बाद मैं अपना ऑर्डर कैसे ट्रैक करूं?",
    aEn: "You can track your order anytime using our Track Order page with your Order ID and registered mobile number, or sign in to your Customer Account to view live status milestones from Order Placed to Delivered.",
    aHi: "आप कभी भी 'ऑर्डर ट्रैक करें' पेज पर अपना ऑर्डर नंबर और मोबाइल नंबर डालकर या अपने अकाउंट में लॉगिन करके ऑर्डर का लाइव स्टेटस देख सकते हैं।",
  },
  {
    id: "faq-3",
    qEn: "What payment options are supported?",
    qHi: "पेमेंट के कौन-कौन से ऑप्शन उपलब्ध हैं?",
    aEn: "BHAYA INDIA supports secure online payment options including UPI, Debit/Credit Cards, Net Banking, and Cash on Delivery (where enabled). You can also place an order request for quick confirmation through our customer support desk.",
    aHi: "BHAYA INDIA सुरक्षित ऑनलाइन पेमेंट जैसे UPI, डेबिट/क्रेडिट कार्ड, नेट बैंकिंग और उपलब्ध होने पर कैश ऑन डिलीवरी (COD) सपोर्ट करता है। आप ऑर्डर रिक्वेस्ट या व्हाट्सऐप के ज़रिए भी आसानी से ऑर्डर कन्फर्म कर सकते हैं।",
  },
  {
    id: "faq-4",
    qEn: "Are BHAYA INDIA products quality-checked before dispatch?",
    qHi: "क्या भेजने से पहले सभी प्रोडक्ट्स की क्वालिटी चेक की जाती है?",
    aEn: "Yes. Guided by our motto 'जहाँ भाया, वहाँ भरोसा', every order undergoes pre-dispatch inspection and protective packaging. If an item arrives damaged in transit, please report it within 48 hours of delivery for replacement assistance.",
    aHi: "जी हां। 'जहाँ भाया, वहाँ भरोसा' के वादे के साथ हर ऑर्डर भेजने से पहले क्वालिटी चेक और सुरक्षित पैकिंग के साथ भेजा जाता है। अगर डिलीवरी में कोई सामान टूट-फूट जाए, तो 48 घंटे के अंदर हमें बताएं ताकि हम रिप्लेसमेंट में मदद कर सकें।",
  },
  {
    id: "faq-5",
    qEn: "Do you also support wholesale, wedding bulk orders, or seller partnerships?",
    qHi: "क्या आप होलसेल, शादी के बल्क ऑर्डर या सेलर पार्टनरशिप भी देते हैं?",
    aEn: "Yes! While our storefront is built for effortless individual D2C shopping, we also maintain dedicated portals for Wholesale & B2B buyers, local sellers, and Indian manufacturers—accessible via our footer or at +91 87266 90926.",
    aHi: "जी हां! ऑनलाइन शॉपिंग के साथ-साथ हम होलसेल (B2B) खरीदारों, लोकल दुकानदारों और मैन्युफैक्चरर्स के साथ भी काम करते हैं। आप नीचे दिए गए लिंक से या +91 87266 90926 पर कॉल करके जुड़ सकते हैं।",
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
            {language === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "FREQUENTLY ASKED QUESTIONS"}
          </div>

          <h2 className={styles.title} id="home-faq-heading">
            {language === "hi" ? "आपके सवाल, हमारे जवाब" : "Frequently Asked Questions"}
          </h2>

          <p className={styles.subtitle}>
            {language === "hi"
              ? "ऑनलाइन शॉपिंग, डिलीवरी, ऑर्डर ट्रैकिंग और कस्टमर सपोर्ट से जुड़े आसान जवाब।"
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
            {language === "hi" ? "सभी सवाल और जवाब देखें" : "View All Questions & Answers"} →
          </Link>
        </div>
      </div>
    </section>
  );
}
