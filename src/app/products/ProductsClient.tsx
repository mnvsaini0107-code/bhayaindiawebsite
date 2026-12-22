"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import type { BhayaShopifyProduct, BhayaCollection } from "@/lib/shopify/types";
import { getLocalizedCategoryName, getLocalizedCategoryDesc } from "@/lib/shopify/utils";
import {
  findCategoryBySlug,
  findSubcategoryBySlug,
} from "@/lib/taxonomy";
import {
  analyzeSearchIntent,
  scoreAndRankProducts,
} from "@/lib/search/intentSearch";
import ProductCard from "@/components/ProductCard/ProductCard";
import styles from "./products.module.css";

interface Props {
  allProducts: BhayaShopifyProduct[];
  collections: BhayaCollection[];
  bestSellerIds: string[];
  whatsappNumber: string;
}

export default function ProductsClient({
  allProducts,
  collections,
  bestSellerIds,
  whatsappNumber,
}: Props) {
  const { language, t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategory = searchParams.get("category") || "all";
  const activeSubcat = searchParams.get("subcat") || "";
  const activeFilter = searchParams.get("filter") || "all"; // all | new-arrivals | best-sellers
  const searchQuery = searchParams.get("q") || "";
  const sortOption = searchParams.get("sort") || "relevance";
  const priceFilter = searchParams.get("price") || "all";
  const inStockOnly = searchParams.get("availability") === "in-stock";

  const [inputQuery, setInputQuery] = useState(searchQuery);

  const bestSellerSet = useMemo(() => new Set(bestSellerIds), [bestSellerIds]);

  // Build real active category pills from collections + products so every product category is filterable
  const categoryPills = useMemo(() => {
    const counts = new Map<string, number>();
    const metaBySlug = new Map<string, { name: string; nameHi?: string; description?: string; descriptionHi?: string }>();

    for (const c of collections) {
      metaBySlug.set(c.slug, {
        name: c.name,
        nameHi: c.nameHi,
        description: c.description,
        descriptionHi: c.descriptionHi,
      });
    }

    for (const p of allProducts) {
      if (p.categorySlug) {
        counts.set(p.categorySlug, (counts.get(p.categorySlug) || 0) + 1);
        if (!metaBySlug.has(p.categorySlug)) {
          metaBySlug.set(p.categorySlug, {
            name: p.category,
            nameHi: p.categoryHi,
          });
        }
      }
    }

    return Array.from(counts.entries())
      .filter(([, count]) => count > 0)
      .map(([slug, count]) => {
        const meta = metaBySlug.get(slug);
        return {
          slug,
          name: meta?.name || slug,
          nameHi: meta?.nameHi,
          description: meta?.description || "",
          descriptionHi: meta?.descriptionHi,
          count,
        };
      });
  }, [allProducts, collections]);

  const activeCollectionMeta = useMemo(() => {
    if (activeCategory === "all") return null;
    const direct = collections.find((c) => c.slug === activeCategory);
    if (direct) return direct;
    const pill = categoryPills.find((c) => c.slug === activeCategory);
    if (pill) {
      return {
        id: pill.slug,
        slug: pill.slug,
        name: pill.name,
        nameHi: pill.nameHi,
        description: pill.description,
        descriptionHi: pill.descriptionHi,
        image: "",
        productCount: pill.count,
        subcategories: [],
      } as BhayaCollection;
    }
    return null;
  }, [activeCategory, collections, categoryPills]);

  const matchedTaxonomyCategory = activeCategory !== "all" ? findCategoryBySlug(activeCategory) : null;
  const matchedTaxonomySubcategory = activeSubcat ? findSubcategoryBySlug(activeSubcat) : null;

  const searchIntent = useMemo(() => {
    if (!searchQuery) return null;
    return analyzeSearchIntent(searchQuery);
  }, [searchQuery]);

  const newArrivalsCount = useMemo(
    () => allProducts.filter((p) => p.isNew).length,
    [allProducts]
  );

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      // Special Collection Filter (New Arrivals / Best Sellers)
      if (activeFilter === "new-arrivals" && !p.isNew) {
        return false;
      }
      if (activeFilter === "best-sellers" && !bestSellerSet.has(p.id)) {
        return false;
      }

      // Availability filter
      if (inStockOnly && !p.inStock) {
        return false;
      }

      // Category match
      let matchesCat = true;
      if (activeCategory !== "all") {
        if (p.categorySlug === activeCategory) {
          matchesCat = true;
        } else if (matchedTaxonomyCategory) {
          const catSlugs = new Set([
            matchedTaxonomyCategory.slug,
            ...matchedTaxonomyCategory.subcategories.map((s) => s.slug),
          ]);
          // Broad festival mapping for garlands/malas/puja when visiting ?category=festival
          const festivalSlugs = new Set([
            "puja-mala",
            "bhagwan-jaymala",
            "large-flower-garlands",
            "moti-mala",
            "sherwani-mala",
            "groom-garland",
            "puja-samagri",
            "wedding-marriage-items",
            "festival-decoration",
            "gift-items",
          ]);
          matchesCat = Boolean(
            catSlugs.has(p.categorySlug) ||
              (matchedTaxonomyCategory.slug === "festival" && festivalSlugs.has(p.categorySlug)) ||
              p.category.toLowerCase() === matchedTaxonomyCategory.name_en.toLowerCase() ||
              (p.categoryHi && p.categoryHi.toLowerCase() === matchedTaxonomyCategory.name_hi.toLowerCase())
          );
        } else {
          matchesCat = false;
        }
      }

      // Subcategory match
      let matchesSubcat = true;
      if (activeSubcat) {
        matchesSubcat = Boolean(
          p.subcategory.toLowerCase() === activeSubcat.toLowerCase() ||
            (p.subcategoryHi && p.subcategoryHi.toLowerCase() === activeSubcat.toLowerCase()) ||
            (matchedTaxonomySubcategory &&
              (p.subcategory.toLowerCase() === matchedTaxonomySubcategory.name_en.toLowerCase() ||
                (p.subcategoryHi &&
                  p.subcategoryHi.toLowerCase() === matchedTaxonomySubcategory.name_hi.toLowerCase()) ||
                matchedTaxonomySubcategory.searchAliases.some((alias) =>
                  p.subcategory.toLowerCase().includes(alias.toLowerCase())
                )))
        );
      }

      // Price filter
      let matchesPrice = true;
      if (priceFilter === "under-1000") {
        matchesPrice = p.price !== null && p.price < 1000;
      } else if (priceFilter === "1000-3000") {
        matchesPrice = p.price !== null && p.price >= 1000 && p.price <= 3000;
      } else if (priceFilter === "above-3000") {
        matchesPrice = p.price !== null && p.price > 3000;
      } else if (priceFilter === "priced") {
        matchesPrice = p.price !== null && p.price > 0;
      } else if (priceFilter === "quote") {
        matchesPrice = p.price === null;
      }

      return matchesCat && matchesSubcat && matchesPrice;
    });

    if (searchQuery.trim()) {
      list = scoreAndRankProducts(list, searchQuery);
    }

    if (sortOption === "price-low") {
      list = [...list].sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    } else if (sortOption === "price-high") {
      list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sortOption === "newest") {
      list = [...list].sort((a, b) => {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    } else if (sortOption === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [
    allProducts,
    activeCategory,
    activeSubcat,
    activeFilter,
    bestSellerSet,
    inStockOnly,
    searchQuery,
    priceFilter,
    sortOption,
    matchedTaxonomyCategory,
    matchedTaxonomySubcategory,
  ]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key === "category") {
      params.delete("subcat");
    }
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam("q", inputQuery.trim());
  };

  const pageHeading =
    activeFilter === "new-arrivals"
      ? t("navNewArrivals")
      : activeFilter === "best-sellers"
      ? t("navBestSellers")
      : activeCollectionMeta
      ? getLocalizedCategoryName(activeCollectionMeta, language)
      : matchedTaxonomyCategory
      ? language === "hi"
        ? matchedTaxonomyCategory.name_hi
        : matchedTaxonomyCategory.name_en
      : language === "hi"
      ? "सभी उत्पाद खरीदें"
      : "Shop All Products";

  const pageDescription =
    activeCollectionMeta && getLocalizedCategoryDesc(activeCollectionMeta, language)
      ? getLocalizedCategoryDesc(activeCollectionMeta, language)
      : matchedTaxonomyCategory
      ? language === "hi"
        ? matchedTaxonomyCategory.description_hi
        : matchedTaxonomyCategory.description_en
      : language === "hi"
      ? "प्रामाणिक भारतीय पूजा माला, जयमाला, विवाह सामग्री, हस्तशिल्प और उपहार संग्रह — सीधे BHAYA INDIA से ऑनलाइन खरीदें।"
      : "Browse BHAYA INDIA's curated collection of Puja Malas, Jaymalas, Wedding Essentials, Handicrafts, and Gift Items.";

  const hasActiveFilters =
    activeCategory !== "all" ||
    activeFilter !== "all" ||
    priceFilter !== "all" ||
    inStockOnly ||
    Boolean(searchQuery) ||
    Boolean(activeSubcat);

  return (
    <main className={styles.main} suppressHydrationWarning>
      {/* Page Hero Header */}
      <div className={styles.pageHero} suppressHydrationWarning>
        <div className="container" suppressHydrationWarning>
          <div className="eyebrow eyebrow--gold" suppressHydrationWarning>
            <span className="eyebrow-line" />
            {language === "hi" ? "BHAYA INDIA ऑनलाइन स्टोर" : "BHAYA INDIA STOREFRONT"}
          </div>

          <h1 className={styles.pageTitle}>{pageHeading}</h1>
          <p className={styles.pageDesc}>{pageDescription}</p>
        </div>
      </div>

      <div className="container">
        {/* Top Row: Quick Storefront Tabs + Inline Search */}
        <div className={styles.searchBarRow}>
          <div className={styles.filterTabsRow} role="tablist" aria-label="Collection filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => updateParam("filter", "all")}
              className={`pill-control ${activeFilter === "all" ? "pill-control--active" : ""}`}
            >
              {t("navShopAll")} ({allProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "new-arrivals"}
              onClick={() => updateParam("filter", "new-arrivals")}
              className={`pill-control ${activeFilter === "new-arrivals" ? "pill-control--active" : ""}`}
            >
              {t("navNewArrivals")} ({newArrivalsCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "best-sellers"}
              onClick={() => updateParam("filter", "best-sellers")}
              className={`pill-control ${activeFilter === "best-sellers" ? "pill-control--active" : ""}`}
            >
              {t("navBestSellers")}
              {bestSellerIds.length > 0 ? ` (${bestSellerIds.length})` : ""}
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
            <input
              type="text"
              name="q"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={
                language === "hi"
                  ? "पूजा माला, जयमाला, विवाह सूप, कलश, उपहार खोजें..."
                  : "Search Puja Mala, Jaymala, Vivah Soop, Kalash, Gifts..."
              }
              className={styles.searchInput}
              id="products-search-input"
            />
            <button type="submit" className={styles.searchSubmitBtn} id="products-search-submit">
              {language === "hi" ? "खोजें" : "Search"}
            </button>
          </form>
        </div>

        {/* Search Intent Suggestions Strip */}
        {searchIntent && searchIntent.relatedSearches.length > 0 && (
          <div className={styles.intentBox}>
            <span className={styles.intentLabel}>
              {language === "hi" ? "संबंधित खोजें:" : "Related Searches:"}
            </span>
            {searchIntent.relatedSearches.map((term, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setInputQuery(term);
                  updateParam("q", term);
                }}
                className={styles.intentChip}
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Active Product Categories Pills */}
        <div id="categories" className={styles.filterSection}>
          <div className={styles.filterLabel}>
            {language === "hi" ? "श्रेणियाँ:" : "Categories:"}
          </div>
          <div className={styles.pillsRow}>
            <button
              type="button"
              onClick={() => updateParam("category", "all")}
              className={`pill-control ${activeCategory === "all" ? "pill-control--active" : ""}`}
              id="filter-pill-all"
            >
              {language === "hi" ? "सभी श्रेणियाँ" : "All Categories"} ({allProducts.length})
            </button>

            {categoryPills.map((cat) => {
              const label = language === "hi" && cat.nameHi ? cat.nameHi : cat.name;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => updateParam("category", cat.slug)}
                  className={`pill-control ${activeCategory === cat.slug ? "pill-control--active" : ""}`}
                  id={`filter-pill-${cat.slug}`}
                >
                  {label} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-Bar: Price Slabs, Availability & Sorting Toolbar */}
        <div className={styles.toolbarRow}>
          <div className={styles.pricePillsRow}>
            <span className={styles.subFilterLabel}>
              {language === "hi" ? "मूल्य:" : "Price:"}
            </span>
            <button
              type="button"
              onClick={() => updateParam("price", "all")}
              className={`${styles.pricePill} ${priceFilter === "all" ? styles.pricePillActive : ""}`}
            >
              {language === "hi" ? "सभी" : "All"}
            </button>
            <button
              type="button"
              onClick={() => updateParam("price", "priced")}
              className={`${styles.pricePill} ${priceFilter === "priced" ? styles.pricePillActive : ""}`}
            >
              {language === "hi" ? "सीधी खरीद" : "Ready to Buy"}
            </button>
            <button
              type="button"
              onClick={() => updateParam("price", "under-1000")}
              className={`${styles.pricePill} ${priceFilter === "under-1000" ? styles.pricePillActive : ""}`}
            >
              {language === "hi" ? "₹1,000 से कम" : "Under ₹1,000"}
            </button>
            <button
              type="button"
              onClick={() => updateParam("price", "1000-3000")}
              className={`${styles.pricePill} ${priceFilter === "1000-3000" ? styles.pricePillActive : ""}`}
            >
              ₹1,000 – ₹3,000
            </button>
            <button
              type="button"
              onClick={() => updateParam("price", "above-3000")}
              className={`${styles.pricePill} ${priceFilter === "above-3000" ? styles.pricePillActive : ""}`}
            >
              {language === "hi" ? "₹3,000 से अधिक" : "Above ₹3,000"}
            </button>
            <button
              type="button"
              onClick={() => updateParam("price", "quote")}
              className={`${styles.pricePill} ${priceFilter === "quote" ? styles.pricePillActive : ""}`}
            >
              {language === "hi" ? "कस्टम कोट" : "Custom Quote"}
            </button>

            <button
              type="button"
              onClick={() => updateParam("availability", inStockOnly ? "all" : "in-stock")}
              className={`${styles.pricePill} ${inStockOnly ? styles.pricePillActive : ""}`}
            >
              {inStockOnly ? "✓ " : ""}
              {t("inStockOnly")}
            </button>
          </div>

          <div className={styles.sortWrapper}>
            <label htmlFor="sort-select" className={styles.subFilterLabel}>
              {language === "hi" ? "क्रम:" : "Sort:"}
            </label>
            <select
              id="sort-select"
              value={sortOption}
              onChange={(e) => updateParam("sort", e.target.value)}
              className={styles.sortSelect}
            >
              <option value="relevance">{language === "hi" ? "प्रासंगिकता" : "Relevance"}</option>
              <option value="price-low">{language === "hi" ? "मूल्य: कम से अधिक" : "Price: Low to High"}</option>
              <option value="price-high">{language === "hi" ? "मूल्य: अधिक से कम" : "Price: High to Low"}</option>
              <option value="newest">{language === "hi" ? "नवीनतम उत्पाद" : "Newest Arrivals"}</option>
              <option value="name-asc">{language === "hi" ? "नाम: A – Z" : "Name: A – Z"}</option>
            </select>
          </div>
        </div>

        {/* Results Counter & Reset Action */}
        <div className={styles.resultCountBar}>
          <span className={styles.countText}>
            {language === "hi" ? (
              <>
                <strong>{filtered.length}</strong> उत्पाद उपलब्ध
                {searchQuery && <> (खोज: &ldquo;{searchQuery}&rdquo;)</>}
              </>
            ) : (
              <>
                Showing <strong>{filtered.length}</strong> product{filtered.length === 1 ? "" : "s"}
                {searchQuery && <> for &ldquo;{searchQuery}&rdquo;</>}
              </>
            )}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setInputQuery("");
                router.push("/products");
              }}
              className={styles.resetLink}
            >
              {language === "hi" ? "सभी फ़िल्टर रीसेट करें" : "Reset all filters"}
            </button>
          )}
        </div>

        {/* Product Grid / Empty State */}
        {filtered.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyBadge}>
              {activeFilter === "best-sellers"
                ? language === "hi"
                  ? "सत्यापित बिक्री डेटा लंबित"
                  : "Verified Sales Data In Progress"
                : language === "hi"
                ? "कोई मिलान नहीं"
                : "No Matching Products"}
            </span>
            <p className={styles.emptyTitle}>
              {activeFilter === "best-sellers"
                ? language === "hi"
                  ? "सर्वाधिक लोकप्रिय सूची सत्यापित ऑर्डरों के आधार पर अपडेट होगी"
                  : "Best Sellers will populate automatically from verified orders"
                : language === "hi"
                ? "इस फ़िल्टर से मेल खाने वाला कोई उत्पाद नहीं मिला"
                : "No products matched your current filters"}
            </p>
            <p className={styles.emptySubtitle}>
              {activeFilter === "best-sellers"
                ? language === "hi"
                  ? "हम कभी भी नकली बेस्टसेलर बैज नहीं दिखाते। तब तक हमारे चुनिंदा और नवीनतम उत्पाद देखें।"
                  : "We never fabricate bestseller rankings. Explore our full curated catalogue or latest arrivals below."
                : language === "hi"
                ? "कृपया फ़िल्टर बदलें, सभी श्रेणियाँ देखें, या किसी विशेष उत्पाद के लिए हमसे संपर्क करें।"
                : "Try adjusting your search or filters, browse all categories, or reach out to our team for a custom requirement."}
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "8px" }}>
              <button
                type="button"
                onClick={() => {
                  setInputQuery("");
                  router.push("/products");
                }}
                className="btn btn-primary"
              >
                {language === "hi" ? "सभी उत्पाद देखें" : "View All Products"}
              </button>
              <Link href="/contact" className="btn btn-secondary">
                {language === "hi" ? "संपर्क करें" : "Contact Support"}
              </Link>
            </div>
          </div>
        ) : (
          <div className={styles.productGrid}>
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
