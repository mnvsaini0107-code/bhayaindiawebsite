"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site-config";

function ContactFormInner() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const prefilledProduct = searchParams.get("product") || "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(prefilledProduct ? "Product Enquiry" : "Product Enquiry");
  const [message, setMessage] = useState(
    prefilledProduct
      ? language === "hi"
        ? `नमस्कार, मुझे उत्पाद "${prefilledProduct}" के बारे में जानकारी एवं मूल्य चाहिए।`
        : `Hello, I would like information and pricing for product "${prefilledProduct}".`
      : ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    language === "hi"
      ? "नमस्कार BHAYA INDIA, मुझे आपके उत्पादों एवं सेवाओं के संबंध में जानकारी चाहिए।"
      : "Hi Bhaya India, I would like to get in touch regarding your products and services."
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile: phone.trim(),
          email: email.trim(),
          productName: prefilledProduct || subject,
          type: subject.toLowerCase().includes("wholesale")
            ? "wholesale"
            : subject.toLowerCase().includes("seller")
            ? "seller"
            : prefilledProduct
            ? "product"
            : "general",
          message: `[${subject}] ${message.trim()}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setError(
          data.error ||
            (language === "hi"
              ? "संदेश भेजा नहीं जा सका। कृपया पुनः प्रयास करें।"
              : "Unable to send your message right now. Please try again.")
        );
      }
    } catch {
      setError(
        language === "hi"
          ? "नेटवर्क त्रुटि हुई। कृपया व्हाट्सएप या फोन पर संपर्क करें।"
          : "Network error. Please try again or reach us via WhatsApp/Phone."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      {/* Hero */}
      <div style={{ background: "var(--sapphire)", padding: "80px 0 64px", borderBottom: "1px solid rgba(197,160,89,0.15)" }}>
        <div className="container">
          <nav style={{ display: "flex", gap: "8px", fontSize: "12px", marginBottom: "24px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.03em" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.5)" }}>
              {language === "hi" ? "होम" : "Home"}
            </Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.75)" }}>
              {language === "hi" ? "संपर्क करें" : "Contact Us"}
            </span>
          </nav>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 600, color: "white", letterSpacing: "-0.02em", marginBottom: "16px" }}>
            {language === "hi" ? "हमसे संपर्क करें" : "Get In Touch"}
          </h1>
          <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.75)", fontWeight: 300, maxWidth: "600px" }}>
            {language === "hi"
              ? "ऑर्डर सहायता, उत्पाद जानकारी या कस्टम पूछताछ के लिए हम सदैव उपलब्ध हैं।"
              : "Need help with an order, product details, or custom enquiry? Reach our team directly."}
          </p>
        </div>
      </div>

      <section style={{ padding: "80px 0", background: "var(--ivory)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px" }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 600, color: "var(--sapphire)", marginBottom: "32px", letterSpacing: "-0.01em" }}>
                {language === "hi" ? "संपर्क विवरण" : "Contact Details"}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                {[
                  {
                    label: "WhatsApp",
                    value: siteConfig.phone,
                    sublabel: language === "hi" ? "त्वरित ग्राहक सहायता" : "Direct customer & order support",
                    href: whatsappUrl,
                    isWhatsapp: true,
                  },
                  {
                    label: language === "hi" ? "फोन" : "Phone",
                    value: siteConfig.phone,
                    sublabel: siteConfig.businessHours,
                    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
                  },
                  {
                    label: language === "hi" ? "ईमेल" : "Email",
                    value: siteConfig.email,
                    sublabel: language === "hi" ? "कार्यदिवसों में उत्तर" : "Customer care & order desk",
                    href: `mailto:${siteConfig.email}`,
                  },
                ].map((item) => (
                  <div key={item.label} style={{ borderBottom: "1px solid rgba(18,52,86,0.07)", paddingBottom: "24px" }}>
                    <p style={{ fontSize: "11px", fontWeight: 600, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "6px" }}>
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.isWhatsapp ? "_blank" : undefined}
                      rel={item.isWhatsapp ? "noopener noreferrer" : undefined}
                      style={{ display: "block", fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--sapphire)", marginBottom: "4px" }}
                    >
                      {item.value}
                    </a>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{item.sublabel}</p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "32px", padding: "24px", background: "var(--ivory-warm)", border: "1px solid rgba(18,52,86,0.07)", borderRadius: "6px" }}>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>
                  <strong style={{ color: "var(--sapphire)" }}>
                    {language === "hi" ? "व्यापारिक पूछताछ एवं थोक:" : "Business Enquiries & Wholesale:"}
                  </strong>{" "}
                  {language === "hi"
                    ? "थोक ऑर्डर, कॉर्पोरेट उपहार या व्यावसायिक साझेदारी के लिए हमारे समर्पित पोर्टल पर भी आवेदन कर सकते हैं।"
                    : "For bulk orders, corporate gifts, or merchant onboarding, you can also use our dedicated Wholesale or Seller portals."}
                </p>
                <div style={{ display: "flex", gap: "12px", marginTop: "12px", flexWrap: "wrap" }}>
                  <Link href="/wholesale" style={{ fontSize: "13px", fontWeight: 600, color: "var(--gold-dark)" }}>
                    {language === "hi" ? "थोक पोर्टल →" : "Wholesale Portal →"}
                  </Link>
                  <Link href="/track-order" style={{ fontSize: "13px", fontWeight: 600, color: "var(--sapphire)" }}>
                    {language === "hi" ? "ऑर्डर ट्रैक करें →" : "Track an Order →"}
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 600, color: "var(--sapphire)", marginBottom: "32px", letterSpacing: "-0.01em" }}>
                {language === "hi" ? "संदेश भेजें" : "Send a Message"}
              </h2>

              {submitted ? (
                <div style={{ padding: "32px", background: "var(--white)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: "6px" }}>
                  <h3 style={{ color: "#15803d", marginBottom: "8px" }}>
                    {language === "hi" ? "संदेश प्राप्त हुआ!" : "Message Received!"}
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px" }}>
                    {language === "hi"
                      ? "धन्यवाद! आपकी पूछताछ दर्ज कर ली गई है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।"
                      : "Thank you! Your enquiry has been logged with our customer desk. Our team will reach out shortly."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-secondary"
                    style={{ fontSize: "13px" }}
                  >
                    {language === "hi" ? "एक और संदेश भेजें" : "Send Another Message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {error && (
                    <div style={{ padding: "12px 14px", background: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C", fontSize: "14px", borderRadius: "4px" }}>
                      {error}
                    </div>
                  )}
                  <div>
                    <label htmlFor="contact-name" style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--sapphire)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                      {language === "hi" ? "आपका पूरा नाम *" : "Your Full Name *"}
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={language === "hi" ? "उदा. राजेश कुमार" : "Full name"}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(18,52,86,0.15)", background: "var(--white)", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--sapphire)", borderRadius: "4px" }}
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
                    <div>
                      <label htmlFor="contact-phone" style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--sapphire)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                        {language === "hi" ? "फोन / व्हाट्सएप *" : "Phone / WhatsApp *"}
                      </label>
                      <input
                        id="contact-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(18,52,86,0.15)", background: "var(--white)", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--sapphire)", borderRadius: "4px" }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--sapphire)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                        {language === "hi" ? "ईमेल (वैकल्पिक)" : "Email (Optional)"}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(18,52,86,0.15)", background: "var(--white)", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--sapphire)", borderRadius: "4px" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--sapphire)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                      {language === "hi" ? "विषय" : "Subject"}
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(18,52,86,0.15)", background: "var(--white)", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--sapphire)", borderRadius: "4px" }}
                    >
                      <option value="Product Enquiry">{language === "hi" ? "उत्पाद पूछताछ" : "Product Enquiry"}</option>
                      <option value="Order & Delivery Help">{language === "hi" ? "ऑर्डर एवं डिलीवरी सहायता" : "Order & Delivery Help"}</option>
                      <option value="Wholesale / Bulk Order">{language === "hi" ? "थोक / बड़ा ऑर्डर" : "Wholesale / Bulk Order"}</option>
                      <option value="Seller Partnership">{language === "hi" ? "विक्रेता साझेदारी" : "Seller Partnership"}</option>
                      <option value="Other">{language === "hi" ? "अन्य" : "Other"}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--sapphire)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                      {language === "hi" ? "संदेश *" : "Message *"}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={language === "hi" ? "अपनी आवश्यकताएं यहां लिखें..." : "Tell us how we can help..."}
                      style={{ width: "100%", padding: "12px 16px", border: "1px solid rgba(18,52,86,0.15)", background: "var(--white)", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--sapphire)", resize: "vertical", borderRadius: "4px" }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    id="contact-submit-btn"
                    className="btn btn-primary"
                    style={{ width: "fit-content" }}
                  >
                    {submitting
                      ? language === "hi"
                        ? "भेजा जा रहा है..."
                        : "Sending..."
                      : language === "hi"
                      ? "संदेश भेजें →"
                      : "Send Message →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactClient() {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
      <ContactFormInner />
    </Suspense>
  );
}
