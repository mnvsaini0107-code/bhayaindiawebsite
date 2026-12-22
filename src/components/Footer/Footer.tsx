"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-config";
import type { SiteSettings } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer({ settings = DEFAULT_SITE_SETTINGS }: { settings?: SiteSettings }) {
  const { t, language } = useLanguage();
  const customerDeskNumber = settings.phone || "+91 87266 90926";
  const whatsappUrl = `https://wa.me/${settings.whatsapp || "918726690926"}?text=${encodeURIComponent(
    language === "hi"
      ? "नमस्कार BHAYA INDIA, मुझे आपके उत्पादों एवं ऑर्डर के बारे में सहायता चाहिए।"
      : "Hi BHAYA INDIA, I would like assistance with your products and orders."
  )}`;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <div className={styles.footerLogo}>
              <Link href="/" aria-label="Bhaya India" className={styles.brandLogoRow}>
                <Image
                  src="/assets/bhaya-india-logo.png"
                  alt="Bhaya India Logo"
                  width={40}
                  height={40}
                  className={styles.footerLogoImg}
                />
                <span className={styles.footerLogoName}>
                  BHAYA <span className={styles.footerLogoAccent}>INDIA</span>
                </span>
              </Link>
              <span className={`${styles.footerTagline} font-devanagari`}>
                जहाँ भाया, वहाँ भरोसा
              </span>
            </div>
            <p className={styles.footerDesc}>{t("footerDesc")}</p>
            <div className={styles.socialLinks}>
              <a href={settings.socialLinks.instagram} className={styles.socialLink} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href={settings.socialLinks.facebook} className={styles.socialLink} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href={whatsappUrl} className={styles.socialLink} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M11.998 2C6.477 2 2 6.484 2 12.017c0 1.99.518 3.869 1.424 5.49L2 22l4.618-1.41A9.917 9.917 0 0 0 12 22.033c5.52 0 9.998-4.484 9.998-10.016C21.998 6.484 17.52 2 11.998 2zm0 18.338a8.28 8.28 0 0 1-4.22-1.155l-.302-.18-3.13.955.832-3.048-.198-.313A8.273 8.273 0 0 1 3.72 12.017c0-4.57 3.718-8.286 8.278-8.286 4.556 0 8.275 3.716 8.275 8.286 0 4.571-3.72 8.321-8.275 8.321z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Shop & Categories */}
          <div>
            <p className={styles.colTitle}>
              {language === "hi" ? "ऑनलाइन खरीदारी" : "Shop BHAYA INDIA"}
            </p>
            <ul className={styles.linkList}>
              {[
                { label: t("navShopAll"), href: "/products" },
                { label: t("navNewArrivals"), href: "/products?filter=new-arrivals" },
                { label: t("navBestSellers"), href: "/products?filter=best-sellers" },
                { label: language === "hi" ? "पूजा माला" : "Puja Mala", href: "/products?category=puja-mala" },
                { label: t("catPujaSamagri"), href: "/products?category=puja-samagri" },
                { label: t("catWeddingMarriage"), href: "/products?category=wedding-marriage-items" },
                { label: language === "hi" ? "भव्य पुष्प मालाएं" : "Large Flower Garlands", href: "/products?category=large-flower-garlands" },
                { label: t("catHandicraft"), href: "/products?category=handicraft" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div>
            <p className={styles.colTitle}>
              {language === "hi" ? "ग्राहक सेवा एवं नीतियाँ" : "Customer Care & Policies"}
            </p>
            <ul className={styles.linkList}>
              {[
                { label: t("navAccount"), href: "/account" },
                { label: t("navTrackOrder"), href: "/track-order" },
                { label: t("navCart"), href: "/cart" },
                { label: t("navFaq"), href: "/faq" },
                { label: t("shippingPolicyTitle"), href: "/shipping-policy" },
                { label: t("returnPolicyTitle"), href: "/return-policy" },
                { label: t("footerPrivacy"), href: "/privacy-policy" },
                { label: t("footerTerms"), href: "/terms-conditions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Business & Partners (Preserved Secondary Navigation) */}
          <div>
            <p className={styles.colTitle}>{t("navB2bPartners")}</p>
            <ul className={styles.linkList}>
              {[
                { label: t("navAbout"), href: "/about" },
                { label: t("navContactUs"), href: "/contact" },
                { label: t("navWholesale"), href: "/wholesale" },
                { label: t("navSeller"), href: "/become-a-seller" },
                { label: t("navManufacturer"), href: "/manufacturers" },
                { label: t("navServices"), href: "/services" },
                { label: "BHAYA INDIA 2.0", href: "/bhaya-india-2" },
                { label: language === "hi" ? "संस्थापक प्रोफ़ाइल" : "Founder Profile", href: "/founder-profile" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Customer Desk Contact */}
          <div>
            <p className={styles.colTitle}>{t("footerHelpTitle")}</p>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.contactLabel}>{t("footerCustomerDesk")}</span>
                <a href={`tel:${customerDeskNumber.replace(/\s+/g, "")}`} className={styles.contactValue} style={{ fontWeight: 700, color: "var(--gold-light, #deb86d)" }}>
                  {customerDeskNumber}
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactLabel}>{t("footerWhatsappInquiry")}</span>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {customerDeskNumber}
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactLabel}>{t("footerEmailContact")}</span>
                <a href={`mailto:${settings.email}`} className={styles.contactValue}>
                  {settings.email}
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.contactLabel}>{t("footerRegisteredOffice")}</span>
                <span className={styles.contactValueAddress}>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} BHAYA INDIA. {t("footerRights")}
          </p>
          <div className={styles.legalLinks}>
            <Link href="/shipping-policy" className={styles.legalLink}>{t("shippingPolicyTitle")}</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/return-policy" className={styles.legalLink}>{t("returnPolicyTitle")}</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/privacy-policy" className={styles.legalLink}>{t("footerPrivacy")}</Link>
            <span className={styles.legalSep}>·</span>
            <Link href="/terms-conditions" className={styles.legalLink}>{t("footerTerms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
