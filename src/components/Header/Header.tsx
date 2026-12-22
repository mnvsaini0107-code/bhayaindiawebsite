"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { useCart } from "@/context/CartContext";
import { useLanguage, IndianLanguageCode } from "@/context/LanguageContext";
import type { SearchSuggestionItem } from "@/lib/search/types";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestionItem[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const categoriesDropdownRef = useRef<HTMLDivElement>(null);
  const searchDebounceRef = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { locale, language, selectLanguage, availableLanguages, t } = useLanguage();

  // Primary D2C Navigation
  const primaryNavLinks = [
    { label: t("navHome"), href: "/" },
    { label: t("navShopAll"), href: "/products" },
    { label: t("navCategories"), href: "/products#categories", hasDropdown: true },
    { label: t("navNewArrivals"), href: "/products?filter=new-arrivals" },
    { label: t("navBestSellers"), href: "/products?filter=best-sellers" },
    { label: t("navAbout"), href: "/about" },
    { label: t("navContactUs"), href: "/contact" },
  ];

  // Active D2C Product Categories matching verified catalog
  const categoryMenuItems = [
    { label: language === "hi" ? "पूजा माला" : "Puja Mala", href: "/products?category=puja-mala" },
    { label: language === "hi" ? "भगवान जयमाला" : "Bhagwan Jaymala", href: "/products?category=bhagwan-jaymala" },
    { label: language === "hi" ? "भव्य पुष्प मालाएं" : "Large Flower Garlands", href: "/products?category=large-flower-garlands" },
    { label: language === "hi" ? "मोती माला" : "Moti Mala", href: "/products?category=moti-mala" },
    { label: language === "hi" ? "शेरवानी माला" : "Sherwani Mala", href: "/products?category=sherwani-mala" },
    { label: language === "hi" ? "दूल्हा हार" : "Groom Garland", href: "/products?category=groom-garland" },
    { label: t("catPujaSamagri"), href: "/products?category=puja-samagri" },
    { label: t("catWeddingMarriage"), href: "/products?category=wedding-marriage-items" },
    { label: t("catHandicraft"), href: "/products?category=handicraft" },
    { label: t("catHomeDecoration"), href: "/products?category=home-decoration" },
    { label: t("catGiftItems"), href: "/products?category=gift-items" },
    { label: t("catHouseholdProducts"), href: "/products?category=household-products" },
  ];

  // Secondary B2B & Partner links (kept accessible in drawer & secondary menu, not dominating D2C)
  const secondaryBusinessLinks = [
    { label: t("navWholesale"), href: "/wholesale" },
    { label: t("navSeller"), href: "/become-a-seller" },
    { label: t("navManufacturer"), href: "/manufacturers" },
    { label: t("navServices"), href: "/services" },
    { label: t("navBhaya2"), href: "/bhaya-india-2" },
    { label: t("navTrackOrder"), href: "/track-order" },
    { label: t("navFaq"), href: "/faq" },
  ];

  const searchPlaceholder =
    language === "hi"
      ? "पूजा माला, जयमाला, विवाह सामग्री, उपहार खोजें..."
      : "Search Puja Mala, Jaymala, Wedding Sets, Gifts...";

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const onEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      document.addEventListener("keydown", onEsc);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onEsc);
      };
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (langDropdownRef.current && !langDropdownRef.current.contains(target)) {
        setLangDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setShowSuggestions(false);
      }
      if (categoriesDropdownRef.current && !categoriesDropdownRef.current.contains(target)) {
        setCategoriesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }

    searchDebounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?type=suggestions&q=${encodeURIComponent(searchQuery.trim())}&lang=${language}`
        );
        const data = await res.json();
        if (data.success && Array.isArray(data.suggestions)) {
          setSuggestions(data.suggestions);
          setShowSuggestions(data.suggestions.length > 0);
          setSelectedIndex(-1);
        }
      } catch (err) {
        console.error("Suggestions fetch error:", err);
      }
    }, 200);

    return () => {
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
      }
    };
  }, [searchQuery, language]);

  const handleSearchSubmit = (e?: React.FormEvent, directUrl?: string) => {
    if (e) e.preventDefault();
    setShowSuggestions(false);
    if (directUrl) {
      router.push(directUrl);
      setMobileOpen(false);
      setMobileSearchOpen(false);
      return;
    }
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
      setMobileSearchOpen(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        e.preventDefault();
        handleSearchSubmit(undefined, suggestions[selectedIndex].url);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href.split("?")[0].split("#")[0];
  };

  return (
    <>
      <header className={styles.header}>
        {/* Main Header Bar */}
        <div className="container">
          <div className={styles.mainRow}>
            {/* Logo Area */}
            <div className={styles.logoArea}>
              <Link href="/" className={styles.logoLink} aria-label="Bhaya India — Home">
                <Image
                  src="/assets/bhaya-india-logo.png"
                  alt="BHAYA INDIA Logo"
                  width={44}
                  height={44}
                  className={styles.logoImg}
                  priority
                />
                <div className={styles.logoBrand}>
                  <span className={styles.logoName}>
                    BHAYA <span className={styles.logoNameAccent}>INDIA</span>
                  </span>
                  <span className={`${styles.logoTagline} font-devanagari`}>
                    जहाँ भाया, वहाँ भरोसा
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Center: Product Search Bar */}
            <div className={styles.searchContainer} ref={searchContainerRef}>
              <form onSubmit={handleSearchSubmit} className={styles.searchBar} role="search">
                <span className={styles.searchIconLeft} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (suggestions.length > 0) setShowSuggestions(true);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={searchPlaceholder}
                  className={styles.searchInput}
                  id="header-inline-search-input"
                  aria-label={t("searchPlaceholder")}
                  autoComplete="off"
                />
                {searchQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className={styles.clearBtn}
                    aria-label={t("clearSearch")}
                    title={t("clearSearch")}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
                <button
                  type="submit"
                  className={styles.searchBtn}
                  aria-label={t("searchButton")}
                  id="header-inline-search-submit"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
              </form>

              {/* Autocomplete Suggestions Flyout */}
              {showSuggestions && suggestions.length > 0 && (
                <div className={styles.suggestionsDropdown} role="listbox">
                  <div className={styles.suggestionSectionTitle}>
                    {language === "hi" ? "सुझाव एवं श्रेणियाँ" : "Suggestions & Categories"}
                  </div>
                  {suggestions.map((item, idx) => {
                    const isSelected = selectedIndex === idx;
                    if (item.type === "product") {
                      return (
                        <Link
                          key={item.id}
                          href={item.url}
                          className={`${styles.suggestionProductItem} ${isSelected ? styles.suggestionItemActive : ""}`}
                          onClick={() => setShowSuggestions(false)}
                        >
                          {item.image && (
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={36}
                              height={36}
                              className={styles.suggestionProductThumb}
                            />
                          )}
                          <div className={styles.suggestionProductInfo}>
                            <span className={styles.suggestionProductName}>{item.title}</span>
                            <span className={styles.suggestionProductPrice}>{item.subtitle}</span>
                          </div>
                          {item.categoryTag && (
                            <span className={styles.suggestionTag}>{item.categoryTag}</span>
                          )}
                        </Link>
                      );
                    }

                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`${styles.suggestionItem} ${isSelected ? styles.suggestionItemActive : ""}`}
                        onClick={() => handleSearchSubmit(undefined, item.url)}
                      >
                        <div className={styles.suggestionTitleGroup}>
                          <span className={styles.suggestionIcon}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="11" cy="11" r="8" />
                              <path d="m21 21-4.35-4.35" />
                            </svg>
                          </span>
                          <span className={styles.suggestionText}>{item.title}</span>
                        </div>
                        {item.categoryTag && (
                          <span className={styles.suggestionTag}>{item.categoryTag}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Utility Actions Cluster */}
            <div className={styles.utilActions}>
              {/* Mobile Search Toggle */}
              <button
                type="button"
                className={styles.mobileSearchToggleBtn}
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                aria-label={t("searchButton")}
                id="header-mobile-search-toggle"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>

              {/* Language Switcher (Hindi / English + Regional) */}
              <div ref={langDropdownRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  className={styles.langSwitcher}
                  onClick={() => setLangDropdownOpen((prev) => !prev)}
                  aria-label="Select Language"
                  id="header-lang-btn"
                  title="Select Language / भाषा चुनें"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  <span className={styles.langOptionActive}>
                    {locale === "hi" ? "हिन्दी" : locale === "en" ? "EN" : locale.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "9px", opacity: 0.6 }}>▼</span>
                </button>

                {langDropdownOpen && (
                  <div className={styles.langDropdownMenu} role="menu">
                    <div className={styles.langDropdownHeader}>
                      SELECT LANGUAGE / भाषा चुनें
                    </div>
                    {availableLanguages.map((lang) => {
                      const isActive = locale === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          className={`${styles.langDropdownItem} ${isActive ? styles.langItemActive : ""}`}
                          onClick={() => {
                            selectLanguage(lang.code as IndianLanguageCode);
                            setLangDropdownOpen(false);
                          }}
                        >
                          <span>{lang.nativeName} ({lang.name})</span>
                          <span className={styles.langIsoTag}>{lang.isoCode}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Customer Account Link */}
              <Link
                href="/account"
                className={styles.accountBtn}
                aria-label={t("navAccount")}
                id="header-account-btn"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className={styles.accountLabel}>{t("navAccount")}</span>
              </Link>

              {/* Shopping Cart Link with Live Count */}
              <Link
                href="/cart"
                className={`${styles.utilBtn} ${styles.cartBtn}`}
                aria-label={`${t("navCart")} (${totalCount})`}
                id="header-cart-btn"
                title={t("navCart")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {totalCount > 0 && <span className={styles.cartCount} id="header-cart-count">{totalCount}</span>}
              </Link>

              {/* Mobile Drawer Trigger */}
              <button
                type="button"
                className={styles.mobileMenuBtn}
                onClick={() => {
                  setMobileSearchOpen(false);
                  setMobileOpen(true);
                }}
                aria-label={t("menu")}
                aria-expanded={mobileOpen}
                id="mobile-menu-btn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Search Expandable Bar */}
          {mobileSearchOpen && (
            <div className={styles.mobileSearchRow} ref={mobileSearchRef}>
              <form onSubmit={handleSearchSubmit} className={styles.searchBar}>
                <span className={styles.searchIconLeft}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={styles.searchInput}
                  id="mobile-expanded-search-input"
                  autoFocus
                />
                {searchQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className={styles.clearBtn}
                    aria-label={t("clearSearch")}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
                <button
                  type="submit"
                  className={styles.searchBtn}
                  aria-label={t("searchButton")}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
              </form>

              {showSuggestions && suggestions.length > 0 && (
                <div className={styles.suggestionsDropdown}>
                  {suggestions.slice(0, 5).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={styles.suggestionItem}
                      onClick={() => handleSearchSubmit(undefined, item.url)}
                    >
                      <span className={styles.suggestionText}>{item.title}</span>
                      {item.categoryTag && <span className={styles.suggestionTag}>{item.categoryTag}</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Primary D2C Navigation Bar */}
        <div className={styles.primaryNavBar}>
          <div className="container">
            <div className={styles.primaryNavInner}>
              <nav className={styles.primaryNav} aria-label="Primary navigation">
                {primaryNavLinks.map((link) => {
                  if (link.hasDropdown) {
                    return (
                      <div
                        key={link.href}
                        className={styles.navDropdownWrap}
                        ref={categoriesDropdownRef}
                        onMouseEnter={() => setCategoriesDropdownOpen(true)}
                        onMouseLeave={() => setCategoriesDropdownOpen(false)}
                      >
                        <button
                          type="button"
                          className={`${styles.primaryNavLink} ${categoriesDropdownOpen ? styles.primaryNavLinkActive : ""}`}
                          onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
                          aria-expanded={categoriesDropdownOpen}
                          id="nav-categories-trigger"
                        >
                          <span>{link.label}</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>

                        {categoriesDropdownOpen && (
                          <div className={styles.categoriesDropdown} role="menu">
                            <div className={styles.categoriesDropdownGrid}>
                              {categoryMenuItems.map((cat) => (
                                <Link
                                  key={cat.href}
                                  href={cat.href}
                                  className={styles.categoriesDropdownLink}
                                  onClick={() => setCategoriesDropdownOpen(false)}
                                >
                                  {cat.label}
                                </Link>
                              ))}
                            </div>
                            <div className={styles.categoriesDropdownFooter}>
                              <Link
                                href="/products"
                                className={styles.categoriesViewAll}
                                onClick={() => setCategoriesDropdownOpen(false)}
                              >
                                {t("navShopAll")} →
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  const active = isActiveLink(link.href) && !link.href.includes("?");
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`${styles.primaryNavLink} ${active ? styles.primaryNavLinkActive : ""}`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Subtle Secondary Utilities on Right */}
              <div className={styles.secondaryNavLinks}>
                <Link href="/track-order" className={styles.secondaryNavLink}>
                  {t("navTrackOrder")}
                </Link>
                <span className={styles.secondarySep}>·</span>
                <Link href="/wholesale" className={styles.secondaryNavLink}>
                  {t("navWholesale")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.open : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <nav
        className={`${styles.mobileDrawer} ${mobileOpen ? styles.open : ""}`}
        aria-label="Mobile navigation drawer"
        aria-hidden={!mobileOpen}
      >
        <div className={styles.drawerHeader}>
          <div className={styles.logoBrand}>
            <span className={styles.logoName}>
              BHAYA <span className={styles.logoNameAccent}>INDIA</span>
            </span>
            <span className={`${styles.logoTagline} font-devanagari`}>
              जहाँ भाया, वहाँ भरोसा
            </span>
          </div>
          <button
            type="button"
            className={styles.drawerClose}
            onClick={() => setMobileOpen(false)}
            aria-label={t("close")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearchSubmit} className={styles.mobileSearchBar}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className={styles.mobileSearchInput}
          />
          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={handleClearSearch}
              className={styles.clearBtn}
              aria-label={t("clearSearch")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
          <button type="submit" className={styles.mobileSearchBtn} aria-label={t("searchButton")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </form>

        {/* Mobile Language Switcher */}
        <div className={styles.mobileLangWrap}>
          <div className={styles.mobileLangRow}>
            <button
              type="button"
              className={`${styles.mobileLangBtn} ${locale === "hi" ? styles.mobileLangBtnActive : ""}`}
              onClick={() => selectLanguage("hi")}
            >
              हिन्दी (HI)
            </button>
            <button
              type="button"
              className={`${styles.mobileLangBtn} ${locale === "en" ? styles.mobileLangBtnActive : ""}`}
              onClick={() => selectLanguage("en")}
            >
              English (EN)
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links */}
        <div className={styles.drawerNav}>
          <div className={styles.drawerGroupTitle}>
            {language === "hi" ? "खरीदारी (Shop)" : "Shop"}
          </div>
          {primaryNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.drawerNavLink}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className={styles.drawerDivider} />
          <div className={styles.drawerGroupTitle}>{t("categoriesTitle")}</div>
          {categoryMenuItems.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={styles.drawerCatLink}
              onClick={() => setMobileOpen(false)}
            >
              {cat.label}
            </Link>
          ))}

          <div className={styles.drawerDivider} />
          <div className={styles.drawerGroupTitle}>
            {language === "hi" ? "खाता एवं ऑर्डर" : "Account & Orders"}
          </div>
          <Link
            href="/account"
            className={styles.drawerNavLink}
            onClick={() => setMobileOpen(false)}
          >
            {t("navAccount")}
          </Link>
          <Link
            href="/cart"
            className={styles.drawerNavLink}
            onClick={() => setMobileOpen(false)}
          >
            {t("navCart")} ({totalCount})
          </Link>

          <div className={styles.drawerDivider} />
          <div className={styles.drawerGroupTitle}>{t("navB2bPartners")}</div>
          {secondaryBusinessLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.drawerCatLink}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className={styles.drawerActions}>
          <Link
            href="/products"
            className="btn btn-primary"
            style={{ width: "100%" }}
            onClick={() => setMobileOpen(false)}
          >
            {t("heroShopNowCta")} →
          </Link>
        </div>
      </nav>
    </>
  );
}
