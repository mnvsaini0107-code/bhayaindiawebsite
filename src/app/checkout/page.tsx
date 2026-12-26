"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site-config";
import type { Order } from "@/lib/types";
import styles from "./checkout.module.css";

export default function CheckoutPage() {
  const {
    items,
    subtotalPrice,
    discountAmount,
    freeShipping,
    totalPrice,
    appliedDiscounts,
    clearCart,
    checkoutUrl,
    isShopify,
  } = useCart();
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "Uttar Pradesh",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const activeCoupon = appliedDiscounts[0];

  useEffect(() => {
    // When live secure checkout URL is available, direct customer there
    if (isShopify && checkoutUrl && (checkoutUrl.startsWith("http://") || checkoutUrl.startsWith("https://"))) {
      window.location.href = checkoutUrl;
    }
  }, [isShopify, checkoutUrl]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError(
        language === "hi"
          ? "आपका कार्ट खाली है। ऑर्डर करने से पहले प्रोडक्ट जोड़ें।"
          : "Your cart is empty. Please add products before placing an order."
      );
      return;
    }
    if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
      setError(
        language === "hi"
          ? "कृपया डिलीवरी पते की सभी ज़रूरी जानकारी भरें।"
          : "Please complete all required delivery address fields."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          couponCode: activeCoupon?.code || undefined,
          items: items.map((item) => ({
            productId: item.id,
            name: item.variantTitle ? `${item.name} (${item.variantTitle})` : item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          totalAmount: totalPrice,
          // Never simulate online payment — order requests remain Pending until verified/COD
          paymentMethod: "COD",
          paymentStatus: "Pending",
          orderStatus: "Order Placed",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setOrderComplete(data.order);
        clearCart();
      } else {
        setError(
          data.error ||
            (language === "hi"
              ? "ऑर्डर सबमिट नहीं हो सका। कृपया फिर से कोशिश करें।"
              : "Order could not be submitted. Please try again.")
        );
      }
    } catch (err) {
      console.error("Checkout submit error:", err);
      setError(
        language === "hi"
          ? "अभी यह सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद फिर कोशिश करें।"
          : "A connection error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Connected Secure Checkout Redirect View (neutral BHAYA INDIA branding)
  if (isShopify && checkoutUrl) {
    return (
      <>
        <Header />
        <main className={styles.main}>
          <div className="container" style={{ padding: "40px 0" }}>
            <div className={styles.successCard} style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
              <div className={styles.checkIcon} style={{ background: "var(--sapphire)", color: "#fff" }}>
                ✓
              </div>
              <span className={styles.successEyebrow}>BHAYA INDIA SECURE CHECKOUT</span>
              <h1 className={styles.successTitle}>
                {language === "hi"
                  ? "आपको सुरक्षित पेमेंट पेज पर भेजा जा रहा है"
                  : "Redirecting to Secure Checkout"}
              </h1>
              <p className={styles.successDesc}>
                {language === "hi"
                  ? "आपको BHAYA INDIA के सुरक्षित पेमेंट पेज (UPI, कार्ड, नेट बैंकिंग, COD) पर भेजा जा रहा है।"
                  : "Taking you to BHAYA INDIA's secure payment page with all enabled payment options (UPI, Cards, Net Banking, COD)."}
              </p>
              <div style={{ marginTop: "24px" }}>
                <a href={checkoutUrl} className="btn btn-primary" style={{ padding: "14px 28px" }}>
                  {language === "hi" ? "पेमेंट पेज पर आगे बढ़ें →" : "Continue to Secure Checkout →"}
                </a>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className="container">
          {orderComplete ? (
            <div className={styles.successCard}>
              <div className={styles.checkIcon}>✓</div>
              <span className={styles.successEyebrow}>
                {language === "hi" ? "ऑर्डर कन्फर्म हो गया है" : "ORDER REQUEST REGISTERED"}
              </span>
              <h1 className={styles.successTitle}>
                {language === "hi"
                  ? `आपका ऑर्डर दर्ज हो गया है #${orderComplete.id}`
                  : `Order Request Received #${orderComplete.id}`}
              </h1>
              <p className={styles.successDesc}>
                {language === "hi"
                  ? `हमें आपके ${orderComplete.items.length} आइटम का ऑर्डर (कुल राशि ₹${orderComplete.totalAmount.toLocaleString("en-IN")}) मिल गया है। हमारी टीम पेमेंट और डिलीवरी कन्फर्म करने के लिए ${orderComplete.phone} पर संपर्क करेगी।`
                  : `We have registered your order request for ${orderComplete.items.length} item(s) totaling ₹${orderComplete.totalAmount.toLocaleString("en-IN")}. Our order desk will confirm shipping and payment details on ${orderComplete.phone}.`}
              </p>

              <div className={styles.receiptBox}>
                <div className={styles.receiptRow}>
                  <span>{t("orderId")}</span>
                  <strong>{orderComplete.id}</strong>
                </div>
                <div className={styles.receiptRow}>
                  <span>{t("orderStatus")}</span>
                  <strong style={{ color: "var(--sapphire)" }}>
                    {language === "hi" ? "ऑर्डर दर्ज" : orderComplete.orderStatus || "Order Placed"}
                  </strong>
                </div>
                {orderComplete.couponCode && (
                  <div className={styles.receiptRow}>
                    <span>{language === "hi" ? "कूपन कोड" : "Coupon Applied"}</span>
                    <strong style={{ color: "#15803d" }}>
                      {orderComplete.couponCode}
                      {orderComplete.discountAmount
                        ? ` (−₹${orderComplete.discountAmount.toLocaleString("en-IN")})`
                        : orderComplete.freeShipping
                        ? language === "hi"
                          ? " (फ्री शिपिंग)"
                          : " (Free Shipping)"
                        : ""}
                    </strong>
                  </div>
                )}
                <div className={styles.receiptRow}>
                  <span>{language === "hi" ? "पेमेंट स्टेटस" : "Payment Status"}</span>
                  <span>
                    {language === "hi"
                      ? "पेंडिंग (टीम द्वारा कन्फर्म / COD)"
                      : "Pending (Confirmed via Desk / COD)"}
                  </span>
                </div>
                <div className={styles.receiptRow}>
                  <span>{language === "hi" ? "डिलीवरी पता" : "Shipping Address"}</span>
                  <span>
                    {orderComplete.address}, {orderComplete.city}, {orderComplete.state} — {orderComplete.pincode}
                  </span>
                </div>
              </div>

              <div className={styles.successActions}>
                <Link
                  href={`/track-order?orderId=${encodeURIComponent(orderComplete.id)}&phone=${encodeURIComponent(orderComplete.phone)}`}
                  className="btn btn-primary"
                  id="btn-track-order"
                >
                  {language === "hi" ? "ऑर्डर ट्रैक करें →" : "Track Order Status →"}
                </Link>
                <Link href="/products" className="btn btn-secondary">
                  {t("continueShopping")}
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                    `Namaste BHAYA INDIA, regarding my order ${orderComplete.id}`
                  )}`}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("whatsAppEnquiry")}
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.headerArea}>
                <div className={styles.breadcrumb}>
                  <Link href="/cart">{t("navCart")}</Link>
                  <span className={styles.sep}>/</span>
                  <span>{t("proceedToCheckout")}</span>
                </div>
                <h1 className={styles.title}>
                  {language === "hi" ? "चेकआउट और ऑर्डर कन्फर्मेशन" : "Checkout & Order Confirmation"}
                </h1>
                <p className={styles.subtitle}>
                  {language === "hi"
                    ? "अपना डिलीवरी पता भरें और BHAYA INDIA के साथ अपना ऑर्डर बुक करें।"
                    : "Enter your delivery details below to place your order request with BHAYA INDIA."}
                </p>
              </div>

              {items.length === 0 ? (
                <div className={styles.emptyNotice}>
                  <p>{t("cartEmptyTitle")}</p>
                  <Link href="/products" className="btn btn-primary">
                    {t("navShopAll")}
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.checkoutLayout}>
                  <div className={styles.formColumn}>
                    {error && <div className={styles.errorAlert}>{error}</div>}

                    {/* Step 1: Delivery & Contact Information */}
                    <div className={styles.sectionCard}>
                      <h2 className={styles.sectionHeading}>1. {t("billingDetails")}</h2>
                      <div className={styles.formGrid}>
                        <div className={styles.fieldFull}>
                          <label className={styles.label}>{t("fullName")} *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            className={styles.input}
                            placeholder={language === "hi" ? "जैसे: रामेश्वर कुलकर्णी" : "e.g. Rameshwar Kulkarni"}
                            value={formData.name}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={styles.fieldHalf}>
                          <label className={styles.label}>{t("mobileNumber")} *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className={styles.input}
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={styles.fieldHalf}>
                          <label className={styles.label}>{t("emailAddress")}</label>
                          <input
                            type="email"
                            name="email"
                            className={styles.input}
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={styles.fieldFull}>
                          <label className={styles.label}>{t("streetAddress")} *</label>
                          <input
                            type="text"
                            name="address"
                            required
                            className={styles.input}
                            placeholder={language === "hi" ? "मकान नंबर, बिल्डिंग, गली या मोहल्ला" : "Flat/House No., Building Name, Street"}
                            value={formData.address}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={styles.fieldThird}>
                          <label className={styles.label}>{t("city")} *</label>
                          <input
                            type="text"
                            name="city"
                            required
                            className={styles.input}
                            placeholder={t("city")}
                            value={formData.city}
                            onChange={handleChange}
                          />
                        </div>

                        <div className={styles.fieldThird}>
                          <label className={styles.label}>{t("state")} *</label>
                          <select
                            name="state"
                            className={styles.select}
                            value={formData.state}
                            onChange={handleChange}
                          >
                            {[
                              "Uttar Pradesh",
                              "Delhi",
                              "Maharashtra",
                              "Karnataka",
                              "Gujarat",
                              "Rajasthan",
                              "Tamil Nadu",
                              "West Bengal",
                              "Haryana",
                              "Punjab",
                              "Telangana",
                              "Kerala",
                              "Madhya Pradesh",
                              "Bihar",
                              "Other States",
                            ].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className={styles.fieldThird}>
                          <label className={styles.label}>{t("pincode")} *</label>
                          <input
                            type="text"
                            name="pincode"
                            required
                            className={styles.input}
                            placeholder="6-digit Pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Payment & Order Confirmation Status (No Shopify branding) */}
                    <div className={styles.sectionCard}>
                      <h2 className={styles.sectionHeading}>
                        2. {language === "hi" ? "पेमेंट और ऑर्डर कन्फर्मेशन" : "Payment & Order Confirmation"}
                      </h2>
                      <div
                        style={{
                          padding: "1rem 1.15rem",
                          background: "rgba(197, 160, 89, 0.08)",
                          border: "1px solid var(--border-gold, rgba(197, 160, 89, 0.35))",
                          borderRadius: "var(--radius-sm, 6px)",
                          fontSize: "0.88rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.65,
                        }}
                      >
                        <strong style={{ color: "var(--sapphire)", display: "block", marginBottom: "0.35rem" }}>
                          {t("shopifyCheckoutNoticeTitle")}
                        </strong>
                        <p style={{ margin: "0 0 0.75rem" }}>{t("shopifyCheckoutNoticeDesc")}</p>
                        <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--sapphire)" }}>
                          {language === "hi"
                            ? "नोट: इस पेज पर कोई ऑनलाइन पेमेंट नहीं काटा जाएगा। नीचे सबमिट करने पर आपका ऑर्डर कन्फर्मेशन के लिए दर्ज हो जाएगा और हमारी टीम आपसे संपर्क करेगी।"
                            : "Note: No payment is charged on this page. Submitting below registers a verified order request in 'Pending' status for COD or direct order desk confirmation."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Summary Column */}
                  <div className={styles.summaryColumn}>
                    <div className={styles.orderCard}>
                      <h3 className={styles.orderCardHeading}>
                        {language === "hi"
                          ? `ऑर्डर के आइटम (${items.length})`
                          : `Order Items (${items.length})`}
                      </h3>

                      <div className={styles.orderItemsList}>
                        {items.map((item) => (
                          <div key={item.variantId || item.id} className={styles.summaryItem}>
                            <div className={styles.itemThumb}>
                              <Image
                                src={item.image || "/assets/image-coming-soon.svg"}
                                alt={item.name}
                                width={48}
                                height={48}
                                className={styles.thumbImg}
                              />
                            </div>
                            <div className={styles.itemInfo}>
                              <span className={styles.itemName}>{item.name}</span>
                              {item.variantTitle && (
                                <span style={{ fontSize: "0.72rem", color: "var(--gold-dark)" }}>
                                  {item.variantTitle}
                                </span>
                              )}
                              <span className={styles.itemQty}>
                                {t("quantity")}: {item.quantity}
                              </span>
                            </div>
                            <span className={styles.itemPrice}>
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className={styles.calcDivider} />

                      <div className={styles.calcRow}>
                        <span>{t("subtotal")}</span>
                        <span>₹{subtotalPrice.toLocaleString("en-IN")}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className={styles.calcRow}>
                          <span>
                            {language === "hi" ? "डिस्काउंट" : "Discount"}
                            {activeCoupon ? ` (${activeCoupon.code})` : ""}
                          </span>
                          <span className={styles.freeBadge}>−₹{discountAmount.toLocaleString("en-IN")}</span>
                        </div>
                      )}
                      <div className={styles.calcRow}>
                        <span>{t("delivery")}</span>
                        {freeShipping ? (
                          <span className={styles.freeBadge}>
                            {language === "hi" ? "फ्री शिपिंग" : "Free Shipping"}
                          </span>
                        ) : (
                          <span>{t("shippingAtCheckout")}</span>
                        )}
                      </div>
                      <div className={styles.calcRow}>
                        <span>{t("taxesIncluded")}</span>
                        <span>{t("priceInclusiveTaxes")}</span>
                      </div>

                      <div className={styles.calcDivider} />

                      <div className={styles.finalTotalRow}>
                        <span>{t("totalAmount")}</span>
                        <span className={styles.payableAmount}>
                          ₹{totalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className={`btn btn-primary ${styles.submitOrderBtn}`}
                        id="checkout-submit-request-btn"
                      >
                        {loading ? t("loadingText") : `${t("placeOrderRequest")} →`}
                      </button>

                      <p className={styles.securityNote}>
                        {language === "hi"
                          ? "यहाँ कोई ऑनलाइन पेमेंट नहीं कटेगा — आपका ऑर्डर सुरक्षित रूप से दर्ज होगा।"
                          : "No online charge is taken here. Your order request is saved securely for confirmation."}
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
