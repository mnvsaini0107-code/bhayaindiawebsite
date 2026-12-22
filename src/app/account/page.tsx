"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./account.module.css";
import { useLanguage } from "@/context/LanguageContext";
import type { Order, CustomerUser, CustomerAddress } from "@/lib/types";

function AccountContent() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const shopifyPending = searchParams.get("shopify") === "pending";

  // Auth & Session state
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<"orders" | "addresses" | "profile">("orders");
  const [authMode, setAuthMode] = useState<"login" | "register" | "lookup">("login");

  // Form states
  const [loginPhone, setLoginPhone] = useState("");
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");

  // Guest order tracking state
  const [trackOrderId, setTrackOrderId] = useState("");
  const [trackPhone, setTrackPhone] = useState("");
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);

  // Address form state
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrFullName, setAddrFullName] = useState("");
  const [addrStreet, setAddrStreet] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPincode, setAddrPincode] = useState("");

  // Profile form state
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const fetchCustomerOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch("/api/orders/customer", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Order fetch error:", err);
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  // Restore verified server-side HttpOnly session on mount
  useEffect(() => {
    let active = true;
    fetch("/api/auth/customer", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.success && data.user) {
          setUser(data.user);
          setProfileName(data.user.name || "");
          setProfileEmail(data.user.email || "");
          fetchCustomerOrders();
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setSessionChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", identifier: loginPhone }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setProfileName(data.user.name || "");
        setProfileEmail(data.user.email || "");
        await fetchCustomerOrders();
      } else {
        setFeedback({
          type: "error",
          msg: data.error || (language === "hi" ? "लॉगिन विफल रहा।" : "Login failed. Please verify your details."),
        });
      }
    } catch {
      setFeedback({ type: "error", msg: language === "hi" ? "नेटवर्क त्रुटि।" : "Network error. Please try again." });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          name: regName,
          phone: regPhone,
          email: regEmail,
        }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setProfileName(data.user.name || "");
        setProfileEmail(data.user.email || "");
        await fetchCustomerOrders();
      } else {
        setFeedback({
          type: "error",
          msg: data.error || (language === "hi" ? "पंजीकरण विफल रहा।" : "Registration failed."),
        });
      }
    } catch {
      setFeedback({ type: "error", msg: language === "hi" ? "नेटवर्क त्रुटि।" : "Network error. Please try again." });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGuestTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setTrackedOrder(null);
    setLoadingOrders(true);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: trackOrderId.trim(), phone: trackPhone.trim() }),
      });
      const data = await res.json();
      if (data.success && data.order) {
        setTrackedOrder(data.order);
      } else {
        setFeedback({
          type: "error",
          msg:
            data.error ||
            (language === "hi"
              ? "इस ऑर्डर ID और मोबाइल नंबर से कोई ऑर्डर नहीं मिला।"
              : "No order found matching this Order ID and phone number."),
        });
      }
    } catch {
      setFeedback({ type: "error", msg: language === "hi" ? "नेटवर्क त्रुटि।" : "Network error. Please try again." });
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
    } catch {
      // ignore
    }
    setUser(null);
    setOrders([]);
    setFeedback(null);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFeedback(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_profile",
          name: profileName,
          email: profileEmail,
        }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setFeedback({
          type: "success",
          msg: language === "hi" ? "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई!" : "Profile updated successfully!",
        });
      } else {
        setFeedback({ type: "error", msg: data.error || "Could not update profile." });
      }
    } catch {
      setFeedback({ type: "error", msg: "Could not update profile." });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFeedback(null);
    setAuthLoading(true);

    const newAddr: CustomerAddress = {
      id: "addr-" + Date.now(),
      label: addrLabel,
      fullName: addrFullName,
      street: addrStreet,
      city: addrCity,
      state: addrState,
      pincode: addrPincode,
    };

    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_address",
          address: newAddr,
        }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setShowAddAddress(false);
        setAddrFullName("");
        setAddrStreet("");
        setAddrCity("");
        setAddrState("");
        setAddrPincode("");
        setFeedback({
          type: "success",
          msg: language === "hi" ? "पता सफलतापूर्वक जोड़ दिया गया।" : "Address added successfully.",
        });
      } else {
        setFeedback({ type: "error", msg: data.error || "Could not add address." });
      }
    } catch {
      setFeedback({ type: "error", msg: "Could not add address." });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!user) return;
    try {
      const res = await fetch("/api/auth/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_address",
          addressId,
        }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Delete address error:", err);
    }
  };

  const timelineSteps = ["Order Placed", "Processing", "Shipped", "Delivered"];

  const getLocalizedStatus = (status: string) => {
    switch (status) {
      case "Order Placed":
        return language === "hi" ? "ऑर्डर दर्ज" : "Order Placed";
      case "Processing":
        return language === "hi" ? "प्रगति पर" : "Processing";
      case "Shipped":
        return language === "hi" ? "भेज दिया गया" : "Shipped";
      case "Delivered":
        return language === "hi" ? "वितरित" : "Delivered";
      case "Cancelled":
        return language === "hi" ? "रद्द" : "Cancelled";
      default:
        return status;
    }
  };

  const getStepIndex = (status: string) => {
    if (status === "Delivered") return 3;
    if (status === "Shipped") return 2;
    if (status === "Processing") return 1;
    return 0;
  };

  const renderOrderCard = (o: Order) => {
    const activeIdx = getStepIndex(o.orderStatus);
    const isCancelled = o.orderStatus === "Cancelled";

    return (
      <div key={o.id} className={styles.orderCard}>
        <div className={styles.orderHeader}>
          <div>
            <span className={styles.orderId}>
              {language === "hi" ? "ऑर्डर #" : "Order #"}
              {o.id}
            </span>
            <span className={styles.orderDate}>
              {language === "hi" ? "तारीख:" : "Placed on"}{" "}
              {new Date(o.createdAt).toLocaleDateString(language === "hi" ? "hi-IN" : "en-IN", {
                dateStyle: "long",
              })}
            </span>
          </div>
          <span
            className={`${styles.statusBadge} ${
              o.orderStatus === "Delivered"
                ? styles.statusDelivered
                : o.orderStatus === "Shipped"
                ? styles.statusShipped
                : o.orderStatus === "Cancelled"
                ? styles.statusCancelled
                : o.orderStatus === "Processing"
                ? styles.statusProcessing
                : styles.statusPlaced
            }`}
          >
            {getLocalizedStatus(o.orderStatus)}
          </span>
        </div>

        {!isCancelled ? (
          <div className={styles.timeline}>
            {timelineSteps.map((step, idx) => (
              <div key={step} className={styles.timelineStep}>
                <div className={`${styles.stepDot} ${idx <= activeIdx ? styles.stepDotActive : ""}`} />
                <span className={styles.stepLabel}>{getLocalizedStatus(step)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "0.75rem 0" }}>
            {language === "hi"
              ? "यह ऑर्डर रद्द कर दिया गया है।"
              : "This order was cancelled. Please contact support for assistance."}
          </p>
        )}

        <div className={styles.itemsList}>
          {o.items.map((item, idx) => (
            <div key={idx} className={styles.itemRow}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
            </div>
          ))}
        </div>

        <div className={styles.orderFooter}>
          <div>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block" }}>
              {language === "hi" ? "डिलीवरी पता:" : "Delivering to:"}
            </span>
            <p style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>
              {o.customerName}, {o.address}, {o.city} ({o.pincode})
            </p>
            {o.carrier && (
              <p style={{ fontSize: "0.8rem", color: "var(--sapphire)", marginTop: "4px" }}>
                {language === "hi" ? "कूरियर:" : "Carrier:"} <strong>{o.carrier}</strong>
                {o.trackingNumber ? ` · AWB: ${o.trackingNumber}` : ""}
              </p>
            )}
          </div>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block" }}>
              {language === "hi" ? "कुल राशि:" : "Total Amount:"}
            </span>
            <span className={styles.totalAmount}>₹{o.totalAmount.toLocaleString("en-IN")}</span>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "2px" }}>
              {o.paymentMethod} ({o.paymentStatus})
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">{language === "hi" ? "होम" : "Home"}</Link>
            <span className={styles.sep}>/</span>
            <span>{language === "hi" ? "ग्राहक खाता" : "Customer Account"}</span>
          </div>
          <h1 className={styles.title}>
            {language === "hi" ? "ग्राहक खाता एवं ऑर्डर ट्रैकिंग" : "Customer Account & Order Tracking"}
          </h1>
          <p className={styles.subtitle}>
            {language === "hi"
              ? "अपने हालिया ऑर्डर्स की स्थिति ट्रैक करें, पते प्रबंधित करें और कस्टमर सपोर्ट से जुड़ें।"
              : "Track order status, manage delivery addresses, and view your order history securely."}
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {!sessionChecked ? (
            <div className={styles.authCard} style={{ textAlign: "center" }}>
              <p style={{ color: "var(--text-muted)" }}>
                {language === "hi" ? "खाता लोड हो रहा है..." : "Checking account session..."}
              </p>
            </div>
          ) : user ? (
            <>
              <div className={styles.sessionBar}>
                <div className={styles.greetingWrap}>
                  <span className={styles.greeting}>
                    {language === "hi" ? `नमस्ते, ${user.name}!` : `Welcome back, ${user.name}!`}
                  </span>
                  <span className={styles.userPhone}>
                    {user.phone} {user.email ? `• ${user.email}` : ""}
                  </span>
                </div>
                <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
                  {language === "hi" ? "लॉग आउट" : "Sign Out"}
                </button>
              </div>

              <div className={styles.tabsRow}>
                <button
                  type="button"
                  className={`${styles.tabBtn} ${activeTab === "orders" ? styles.tabBtnActive : ""}`}
                  onClick={() => setActiveTab("orders")}
                >
                  {language === "hi" ? "मेरे ऑर्डर्स" : "My Orders"} ({orders.length})
                </button>
                <button
                  type="button"
                  className={`${styles.tabBtn} ${activeTab === "addresses" ? styles.tabBtnActive : ""}`}
                  onClick={() => setActiveTab("addresses")}
                >
                  {language === "hi" ? "सहेजे गए पते" : "Saved Addresses"} ({user.addresses?.length || 0})
                </button>
                <button
                  type="button"
                  className={`${styles.tabBtn} ${activeTab === "profile" ? styles.tabBtnActive : ""}`}
                  onClick={() => setActiveTab("profile")}
                >
                  {language === "hi" ? "मेरी प्रोफ़ाइल" : "Profile Settings"}
                </button>
              </div>

              {feedback && (
                <p className={feedback.type === "success" ? styles.successText : styles.errorText}>
                  {feedback.msg}
                </p>
              )}

              {activeTab === "orders" && (
                <div className={styles.ordersSection}>
                  {loadingOrders ? (
                    <p style={{ color: "var(--text-muted)", padding: "2rem 0" }}>
                      {language === "hi" ? "ऑर्डर्स लोड हो रहे हैं..." : "Loading your orders..."}
                    </p>
                  ) : orders.length === 0 ? (
                    <div className={styles.authCard} style={{ textAlign: "center" }}>
                      <p style={{ fontSize: "1.1rem", color: "var(--sapphire)", marginBottom: "0.5rem" }}>
                        {language === "hi" ? "कोई ऑर्डर नहीं मिला।" : "No orders found for this account yet."}
                      </p>
                      <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                        {language === "hi"
                          ? "हमारे संग्रह से उत्पाद चुनें और अपना पहला ऑर्डर दर्ज करें।"
                          : "Browse our collection and place your first order today."}
                      </p>
                      <Link href="/products" className="btn btn-primary">
                        {language === "hi" ? "उत्पाद देखें →" : "Shop All Products →"}
                      </Link>
                    </div>
                  ) : (
                    orders.map(renderOrderCard)
                  )}
                </div>
              )}

              {activeTab === "addresses" && (
                <div className={styles.addressesSection}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                    <h3 style={{ fontSize: "1.2rem", color: "var(--sapphire)" }}>
                      {language === "hi" ? "आपके सुरक्षित पते" : "Your Saved Addresses"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(!showAddAddress)}
                      className="btn btn-primary"
                      style={{ fontSize: "0.85rem", padding: "0.5rem 1rem" }}
                    >
                      {showAddAddress
                        ? language === "hi"
                          ? "रद्द करें"
                          : "Cancel"
                        : language === "hi"
                        ? "+ नया पता जोड़ें"
                        : "+ Add New Address"}
                    </button>
                  </div>

                  {showAddAddress && (
                    <form onSubmit={handleAddAddress} className={styles.authCard} style={{ maxWidth: "600px" }}>
                      <h4 style={{ color: "var(--sapphire)", marginBottom: "1rem" }}>
                        {language === "hi" ? "नया डिलीवरी पता दर्ज करें" : "Add New Delivery Address"}
                      </h4>
                      <div className={styles.authForm}>
                        <div className={styles.formGroup}>
                          <label className={styles.label}>
                            {language === "hi" ? "पता प्रकार (जैसे Home, Office)" : "Address Label"}
                          </label>
                          <input
                            className={styles.input}
                            type="text"
                            required
                            value={addrLabel}
                            onChange={(e) => setAddrLabel(e.target.value)}
                            placeholder="Home / Office"
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label className={styles.label}>{language === "hi" ? "पूरा नाम" : "Full Name"}</label>
                          <input
                            className={styles.input}
                            type="text"
                            required
                            value={addrFullName}
                            onChange={(e) => setAddrFullName(e.target.value)}
                            placeholder="Full Name"
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label className={styles.label}>
                            {language === "hi" ? "सड़क / मकान संख्या" : "Street / House No."}
                          </label>
                          <input
                            className={styles.input}
                            type="text"
                            required
                            value={addrStreet}
                            onChange={(e) => setAddrStreet(e.target.value)}
                            placeholder="Address line 1 & 2"
                          />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.75rem" }}>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>{language === "hi" ? "शहर" : "City"}</label>
                            <input
                              className={styles.input}
                              type="text"
                              required
                              value={addrCity}
                              onChange={(e) => setAddrCity(e.target.value)}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>{language === "hi" ? "राज्य" : "State"}</label>
                            <input
                              className={styles.input}
                              type="text"
                              required
                              value={addrState}
                              onChange={(e) => setAddrState(e.target.value)}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>{language === "hi" ? "पिनकोड" : "Pincode"}</label>
                            <input
                              className={styles.input}
                              type="text"
                              required
                              value={addrPincode}
                              onChange={(e) => setAddrPincode(e.target.value)}
                            />
                          </div>
                        </div>
                        <button type="submit" disabled={authLoading} className="btn btn-primary">
                          {authLoading
                            ? language === "hi"
                              ? "सहेज रहे हैं..."
                              : "Saving..."
                            : language === "hi"
                            ? "पता सहेजें"
                            : "Save Address"}
                        </button>
                      </div>
                    </form>
                  )}

                  {(!user.addresses || user.addresses.length === 0) && !showAddAddress && (
                    <p style={{ color: "var(--text-muted)" }}>
                      {language === "hi"
                        ? "अभी तक कोई पता सहेजा नहीं गया है।"
                        : "No saved addresses yet. Click '+ Add New Address' above."}
                    </p>
                  )}

                  <div className={styles.addressGrid}>
                    {user.addresses?.map((addr) => (
                      <div key={addr.id} className={styles.addressCard}>
                        <div>
                          <div className={styles.addressTitle}>
                            <span>{addr.label}</span>
                            <button
                              type="button"
                              onClick={() => handleDeleteAddress(addr.id)}
                              className={styles.deleteBtn}
                            >
                              {language === "hi" ? "हटाएं" : "Delete"}
                            </button>
                          </div>
                          <p className={styles.addressText} style={{ marginTop: "0.5rem" }}>
                            <strong>{addr.fullName}</strong>
                            <br />
                            {addr.street}
                            <br />
                            {addr.city}, {addr.state} - {addr.pincode}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "profile" && (
                <div className={styles.profileCard}>
                  <h3 style={{ fontSize: "1.2rem", color: "var(--sapphire)", marginBottom: "1.25rem" }}>
                    {language === "hi" ? "व्यक्तिगत जानकारी" : "Personal Information"}
                  </h3>
                  <form onSubmit={handleSaveProfile} className={styles.authForm}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>{language === "hi" ? "पूरा नाम" : "Full Name"}</label>
                      <input
                        className={styles.input}
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>
                        {language === "hi" ? "मोबाइल नंबर (स्थायी)" : "Mobile Number (Registered)"}
                      </label>
                      <input className={styles.input} type="text" disabled value={user.phone} />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>{language === "hi" ? "ईमेल पता" : "Email Address"}</label>
                      <input
                        className={styles.input}
                        type="email"
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        placeholder="name@example.com"
                      />
                    </div>
                    <button type="submit" disabled={authLoading} className="btn btn-primary">
                      {authLoading
                        ? language === "hi"
                          ? "सहेज रहे हैं..."
                          : "Updating..."
                        : language === "hi"
                        ? "बदलाव सहेजें"
                        : "Update Profile"}
                    </button>
                  </form>
                </div>
              )}
            </>
          ) : (
            <div className={styles.authCard}>
              {shopifyPending && (
                <div
                  style={{
                    padding: "0.85rem 1rem",
                    background: "rgba(197, 160, 89, 0.12)",
                    border: "1px solid rgba(197, 160, 89, 0.4)",
                    borderRadius: "6px",
                    marginBottom: "1.25rem",
                    fontSize: "0.85rem",
                    color: "var(--sapphire)",
                  }}
                >
                  {language === "hi"
                    ? "Shopify ग्राहक पोर्टल लाइव स्टोर क्रेडेंशियल जुड़ने के बाद सक्रिय होगा। तब तक नीचे अपने मोबाइल नंबर से साइन इन करें या ऑर्डर ट्रैक करें।"
                    : "Shopify Customer Accounts will activate once live Shopify store credentials are connected. You can sign in or track orders directly below."}
                </div>
              )}

              <div
                style={{
                  padding: "1rem",
                  background: "rgba(18, 52, 86, 0.04)",
                  border: "1px solid rgba(197, 160, 89, 0.3)",
                  borderRadius: "var(--radius-sm)",
                  marginBottom: "1.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                <div>
                  <strong style={{ color: "var(--sapphire)", display: "block", fontSize: "0.95rem" }}>
                    Shopify Customer Account
                  </strong>
                  <span style={{ fontSize: "0.825rem", color: "var(--text-secondary)" }}>
                    {language === "hi"
                      ? "आधिकारिक Shopify अकाउंट से लॉगिन करें या नीचे ऑर्डर ट्रैक करें।"
                      : "Sign in via Shopify Customer Accounts (when configured) or use local portal below."}
                  </span>
                </div>
                <a
                  href="/api/auth/shopify"
                  className="btn btn-secondary"
                  style={{ fontSize: "0.825rem", padding: "8px 16px" }}
                >
                  Shopify Portal →
                </a>
              </div>

              <div className={styles.authTabs}>
                <button
                  type="button"
                  className={`${styles.authTab} ${authMode === "login" ? styles.authTabActive : ""}`}
                  onClick={() => {
                    setAuthMode("login");
                    setFeedback(null);
                  }}
                >
                  {language === "hi" ? "साइन इन" : "Sign In"}
                </button>
                <button
                  type="button"
                  className={`${styles.authTab} ${authMode === "register" ? styles.authTabActive : ""}`}
                  onClick={() => {
                    setAuthMode("register");
                    setFeedback(null);
                  }}
                >
                  {language === "hi" ? "नया खाता बनाएं" : "Create Account"}
                </button>
                <button
                  type="button"
                  className={`${styles.authTab} ${authMode === "lookup" ? styles.authTabActive : ""}`}
                  onClick={() => {
                    setAuthMode("lookup");
                    setFeedback(null);
                  }}
                >
                  {language === "hi" ? "ऑर्डर ट्रैक करें" : "Guest Order Tracking"}
                </button>
              </div>

              {feedback && (
                <p
                  className={feedback.type === "success" ? styles.successText : styles.errorText}
                  style={{ marginBottom: "1rem" }}
                >
                  {feedback.msg}
                </p>
              )}

              {authMode === "login" && (
                <form onSubmit={handleLogin} className={styles.authForm}>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                    {language === "hi"
                      ? "ऑर्डर इतिहास और सहेजे गए पते देखने के लिए अपना 10 अंकों का मोबाइल नंबर दर्ज करें।"
                      : "Enter your registered 10-digit mobile number to view your orders and saved addresses."}
                  </p>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>{language === "hi" ? "मोबाइल नंबर" : "Mobile Number"}</label>
                    <input
                      className={styles.input}
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                    />
                  </div>
                  <button type="submit" disabled={authLoading} className={`btn btn-primary ${styles.authSubmitBtn}`}>
                    {authLoading
                      ? language === "hi"
                        ? "जाँच हो रही है..."
                        : "Signing in..."
                      : language === "hi"
                      ? "साइन इन करें →"
                      : "Sign In →"}
                  </button>
                </form>
              )}

              {authMode === "register" && (
                <form onSubmit={handleRegister} className={styles.authForm}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>{language === "hi" ? "आपका पूरा नाम" : "Full Name"}</label>
                    <input
                      className={styles.input}
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>{language === "hi" ? "मोबाइल नंबर" : "Mobile Number"}</label>
                    <input
                      className={styles.input}
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>{language === "hi" ? "ईमेल (वैकल्पिक)" : "Email (Optional)"}</label>
                    <input
                      className={styles.input}
                      type="email"
                      placeholder="name@example.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                    />
                  </div>
                  <button type="submit" disabled={authLoading} className={`btn btn-primary ${styles.authSubmitBtn}`}>
                    {authLoading
                      ? language === "hi"
                        ? "खाता बन रहा है..."
                        : "Registering..."
                      : language === "hi"
                      ? "खाता बनाएं →"
                      : "Create Account →"}
                  </button>
                </form>
              )}

              {authMode === "lookup" && (
                <div>
                  <form onSubmit={handleGuestTrackOrder} className={styles.authForm}>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                      {language === "hi"
                        ? "बिना लॉगिन किए तुरंत ऑर्डर ट्रैक करने के लिए अपना ऑर्डर ID और पंजीकृत मोबाइल नंबर दर्ज करें।"
                        : "Enter your Order ID and registered mobile number to securely view your order status without signing in."}
                    </p>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>{language === "hi" ? "ऑर्डर ID" : "Order ID"}</label>
                      <input
                        className={styles.input}
                        type="text"
                        required
                        placeholder="e.g. ORD-9012"
                        value={trackOrderId}
                        onChange={(e) => setTrackOrderId(e.target.value)}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>
                        {language === "hi" ? "पंजीकृत मोबाइल नंबर" : "Registered Phone Number"}
                      </label>
                      <input
                        className={styles.input}
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={trackPhone}
                        onChange={(e) => setTrackPhone(e.target.value)}
                      />
                    </div>
                    <button type="submit" disabled={loadingOrders} className={`btn btn-primary ${styles.authSubmitBtn}`}>
                      {loadingOrders
                        ? language === "hi"
                          ? "खोजा जा रहा है..."
                          : "Searching..."
                        : language === "hi"
                        ? "ऑर्डर ट्रैक करें →"
                        : "Track Order →"}
                    </button>
                  </form>

                  {trackedOrder && (
                    <div style={{ marginTop: "1.5rem" }}>{renderOrderCard(trackedOrder)}</div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function AccountPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <AccountContent />
      </Suspense>
      <Footer />
    </>
  );
}
