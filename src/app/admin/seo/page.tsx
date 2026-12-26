"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { GlobalSeoSettings, PageSeoRecord, RedirectRule, Product, Category } from "@/lib/types";
import {
  Globe,
  FileCheck,
  Search,
  Share2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Plus,
  Trash2,
  Sliders,
  Check,
  Package,
  Tags,
  X,
} from "lucide-react";
import styles from "./seo.module.css";

interface EntitySeoForm {
  id: string;
  entityType: "product" | "category";
  entityName: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  robots: "index, follow" | "noindex, follow" | "noindex, nofollow";
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  focusKeyword: string;
}

export default function SeoControlCenterPage() {
  const [activeTab, setActiveTab] = useState<
    "pages" | "products" | "categories" | "global" | "audit" | "redirects"
  >("pages");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [globalSeo, setGlobalSeo] = useState<GlobalSeoSettings | null>(null);
  const [pagesSeo, setPagesSeo] = useState<Record<string, PageSeoRecord>>({});
  const [selectedPath, setSelectedPath] = useState<string>("/");
  const [redirects, setRedirects] = useState<RedirectRule[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Search filters for Products & Categories tabs
  const [productSearch, setProductSearch] = useState("");
  const [categorySearch, setCategorySearch] = useState("");

  // Modal state for Product / Category SEO editing
  const [entityEditor, setEntityEditor] = useState<EntitySeoForm | null>(null);

  // New redirect form state
  const [newRedirect, setNewRedirect] = useState({
    source: "",
    destination: "",
    statusCode: 301 as const,
  });

  const showNotice = useCallback((type: "success" | "error", text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [seoRes, redirRes, prodRes, catRes] = await Promise.all([
        fetch("/api/seo"),
        fetch("/api/redirects"),
        fetch("/api/products"),
        fetch("/api/categories"),
      ]);

      const [seoData, redirData, prodData, catData] = await Promise.all([
        seoRes.json(),
        redirRes.json(),
        prodRes.json(),
        catRes.json(),
      ]);

      if (seoData.success) {
        setGlobalSeo(seoData.global);
        setPagesSeo(seoData.pages || {});
      }
      if (redirData.success) {
        setRedirects(redirData.redirects || []);
      }
      if (prodData.success) {
        setProducts(prodData.products || []);
      }
      if (catData.success) {
        setCategories(catData.categories || []);
      }
    } catch (err) {
      console.error("Failed to load SEO data:", err);
      showNotice("error", "Failed to load SEO configuration.");
    } finally {
      setLoading(false);
    }
  }, [showNotice]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const currentPage = pagesSeo[selectedPath];

  const handlePageFieldChange = (field: keyof PageSeoRecord, value: unknown) => {
    if (!currentPage) return;
    setPagesSeo({
      ...pagesSeo,
      [selectedPath]: {
        ...currentPage,
        [field]: value,
      },
    });
  };

  const handleSavePageSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPage) return;
    setSaving(true);

    try {
      const res = await fetch("/api/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "page",
          path: selectedPath,
          seo: currentPage,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPagesSeo((prev) => ({ ...prev, [selectedPath]: data.page }));
        showNotice("success", `Page SEO for "${currentPage.pageName}" saved successfully!`);
      } else {
        showNotice("error", data.error || "Failed to save page SEO.");
      }
    } catch {
      showNotice("error", "Failed to save page SEO.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGlobalSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSeo) return;
    setSaving(true);

    try {
      const res = await fetch("/api/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "global",
          settings: globalSeo,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setGlobalSeo(data.global);
        showNotice("success", "Global SEO settings updated successfully!");
      } else {
        showNotice("error", data.error || "Failed to save global SEO.");
      }
    } catch {
      showNotice("error", "Failed to save global SEO.");
    } finally {
      setSaving(false);
    }
  };

  const openProductSeoEditor = (prod: Product) => {
    setEntityEditor({
      id: prod.id,
      entityType: "product",
      entityName: prod.name,
      slug: prod.slug,
      seoTitle: prod.seoTitle || `${prod.name} — ${prod.category} | BHAYA INDIA`,
      seoDescription: prod.seoDescription || (prod.description || "").slice(0, 155),
      canonicalUrl: prod.canonicalUrl || `https://bhayaindia.com/products/${prod.slug}`,
      robots: prod.robots || "index, follow",
      ogTitle: prod.ogTitle || prod.seoTitle || `${prod.name} | BHAYA INDIA`,
      ogDescription: prod.ogDescription || prod.seoDescription || (prod.description || "").slice(0, 155),
      ogImage: prod.ogImage || prod.images?.[0] || "/assets/bhaya-india-logo.png",
      focusKeyword: prod.focusKeyword || "",
    });
  };

  const openCategorySeoEditor = (cat: Category) => {
    setEntityEditor({
      id: cat.id,
      entityType: "category",
      entityName: cat.name,
      slug: cat.slug,
      seoTitle: cat.seoTitle || `${cat.name} — Shop Online | BHAYA INDIA`,
      seoDescription: cat.seoDescription || cat.description || "",
      canonicalUrl: cat.canonicalUrl || `https://bhayaindia.com/products?category=${cat.slug}`,
      robots: cat.robots || "index, follow",
      ogTitle: cat.ogTitle || cat.seoTitle || `${cat.name} | BHAYA INDIA`,
      ogDescription: cat.ogDescription || cat.seoDescription || cat.description || "",
      ogImage: cat.ogImage || cat.image || "/assets/bhaya-india-logo.png",
      focusKeyword: cat.focusKeyword || "",
    });
  };

  const handleSaveEntitySeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!entityEditor) return;
    setSaving(true);

    try {
      const res = await fetch("/api/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: entityEditor.entityType,
          id: entityEditor.id,
          seo: {
            slug: entityEditor.slug,
            seoTitle: entityEditor.seoTitle,
            seoDescription: entityEditor.seoDescription,
            canonicalUrl: entityEditor.canonicalUrl,
            robots: entityEditor.robots,
            ogTitle: entityEditor.ogTitle,
            ogDescription: entityEditor.ogDescription,
            ogImage: entityEditor.ogImage,
            focusKeyword: entityEditor.focusKeyword,
          },
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (entityEditor.entityType === "product" && data.product) {
          setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
        }
        if (entityEditor.entityType === "category" && data.category) {
          setCategories((prev) => prev.map((c) => (c.id === data.category.id ? data.category : c)));
        }
        showNotice("success", `SEO updated for "${entityEditor.entityName}".`);
        setEntityEditor(null);
      } else {
        showNotice("error", data.error || "Could not update SEO metadata.");
      }
    } catch {
      showNotice("error", "Network error while saving SEO metadata.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddRedirect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRedirect.source || !newRedirect.destination) return;

    try {
      const res = await fetch("/api/redirects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRedirect),
      });
      const data = await res.json();
      if (data.success) {
        setRedirects([data.redirect, ...redirects]);
        setNewRedirect({ source: "", destination: "", statusCode: 301 });
        showNotice("success", "301 Redirect added successfully.");
      }
    } catch (err) {
      console.error("Add redirect error:", err);
    }
  };

  const handleDeleteRedirect = async (id: string) => {
    try {
      const res = await fetch(`/api/redirects?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setRedirects(redirects.filter((r) => r.id !== id));
        showNotice("success", "Redirect deleted.");
      }
    } catch (err) {
      console.error("Delete redirect error:", err);
    }
  };

  if (loading) {
    return <p style={{ color: "#64748b", padding: "2rem" }}>Loading SEO configuration...</p>;
  }

  const pageKeys = Object.keys(pagesSeo);
  const filteredProducts = products.filter(
    (p) =>
      !productSearch.trim() ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.slug.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );
  const filteredCategories = categories.filter(
    (c) =>
      !categorySearch.trim() ||
      c.name.toLowerCase().includes(categorySearch.toLowerCase()) ||
      c.slug.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>SEO Control Center</h1>
          <p className={styles.subtitle}>
            Manage SEO titles, meta descriptions, slugs, canonical URLs, robots directives, Open Graph tags, and redirects for pages, products, and categories.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className={styles.editRowBtn} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", padding: "6px 10px" }}>
            <span>sitemap.xml</span>
            <ExternalLink size={12} />
          </a>
          <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className={styles.editRowBtn} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", padding: "6px 10px" }}>
            <span>robots.txt</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {notice && (
        <div
          style={{
            background: notice.type === "success" ? "#ecfdf5" : "#fef2f2",
            border: `1px solid ${notice.type === "success" ? "#a7f3d0" : "#fecaca"}`,
            color: notice.type === "success" ? "#065f46" : "#991b1b",
            padding: "0.75rem 1rem",
            borderRadius: "6px",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          {notice.text}
        </div>
      )}

      {/* Tabs */}
      <div className={styles.tabsBar}>
        <button
          onClick={() => setActiveTab("pages")}
          className={`${styles.tabBtn} ${activeTab === "pages" ? styles.tabBtnActive : ""}`}
        >
          <Sliders size={16} />
          <span>Pages SEO</span>
          <span className={styles.badge}>{pageKeys.length}</span>
        </button>

        <button
          onClick={() => setActiveTab("products")}
          className={`${styles.tabBtn} ${activeTab === "products" ? styles.tabBtnActive : ""}`}
        >
          <Package size={16} />
          <span>Products SEO</span>
          <span className={styles.badge}>{products.length}</span>
        </button>

        <button
          onClick={() => setActiveTab("categories")}
          className={`${styles.tabBtn} ${activeTab === "categories" ? styles.tabBtnActive : ""}`}
        >
          <Tags size={16} />
          <span>Categories SEO</span>
          <span className={styles.badge}>{categories.length}</span>
        </button>

        <button
          onClick={() => setActiveTab("global")}
          className={`${styles.tabBtn} ${activeTab === "global" ? styles.tabBtnActive : ""}`}
        >
          <Globe size={16} />
          <span>Global Defaults</span>
        </button>

        <button
          onClick={() => setActiveTab("audit")}
          className={`${styles.tabBtn} ${activeTab === "audit" ? styles.tabBtnActive : ""}`}
        >
          <FileCheck size={16} />
          <span>Page Audit</span>
        </button>

        <button
          onClick={() => setActiveTab("redirects")}
          className={`${styles.tabBtn} ${activeTab === "redirects" ? styles.tabBtnActive : ""}`}
        >
          <Share2 size={16} />
          <span>301 Redirects</span>
          <span className={styles.badge}>{redirects.length}</span>
        </button>
      </div>

      {/* TAB 1: PAGE SEO EDITOR */}
      {activeTab === "pages" && currentPage && (
        <div>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h2 className={styles.cardTitle}>Page-Level SEO Customizer</h2>
                <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                  Configure Homepage, About Us, Contact Us, Shipping Policy, Return Policy, and all storefront routes.
                </span>
              </div>
              <button
                type="submit"
                form="page-seo-form"
                disabled={saving}
                className={styles.saveBtn}
              >
                <Check size={16} />
                <span>{saving ? "Saving Changes..." : "Save Page SEO"}</span>
              </button>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label className={styles.label}>Select Page to Configure:</label>
              <select
                value={selectedPath}
                onChange={(e) => setSelectedPath(e.target.value)}
                className={styles.select}
                style={{ width: "100%", maxWidth: "450px", fontWeight: 600, color: "var(--navy)" }}
              >
                {pageKeys.map((path) => (
                  <option key={path} value={path}>
                    {pagesSeo[path].pageName} ({path})
                  </option>
                ))}
              </select>
            </div>

            <form id="page-seo-form" onSubmit={handleSavePageSeo} className={styles.formGrid}>
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>
                  <span>Meta Title</span>
                  <span
                    className={`${styles.charCount} ${
                      currentPage.seoTitle.length >= 35 && currentPage.seoTitle.length <= 65
                        ? styles.charGood
                        : styles.charWarning
                    }`}
                  >
                    {currentPage.seoTitle.length} / 60 recommended characters
                  </span>
                </label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.seoTitle}
                  onChange={(e) => handlePageFieldChange("seoTitle", e.target.value)}
                  required
                />
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label className={styles.label}>
                  <span>Meta Description</span>
                  <span
                    className={`${styles.charCount} ${
                      currentPage.metaDescription.length >= 110 && currentPage.metaDescription.length <= 165
                        ? styles.charGood
                        : styles.charWarning
                    }`}
                  >
                    {currentPage.metaDescription.length} / 155 recommended characters
                  </span>
                </label>
                <textarea
                  className={styles.textarea}
                  value={currentPage.metaDescription}
                  onChange={(e) => handlePageFieldChange("metaDescription", e.target.value)}
                  required
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Focus Keyword (Editorial Guidance)</label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.focusKeyword || ""}
                  onChange={(e) => handlePageFieldChange("focusKeyword", e.target.value)}
                  placeholder="e.g. Indian puja samagri online"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Canonical URL</label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.canonicalUrl}
                  onChange={(e) => handlePageFieldChange("canonicalUrl", e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Meta Robots</label>
                <select
                  className={styles.select}
                  value={currentPage.robots}
                  onChange={(e) => handlePageFieldChange("robots", e.target.value)}
                >
                  <option value="index, follow">index, follow (Indexable)</option>
                  <option value="noindex, follow">noindex, follow (Hide from search)</option>
                  <option value="noindex, nofollow">noindex, nofollow (Complete block)</option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Open Graph Image URL</label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.ogImage}
                  onChange={(e) => handlePageFieldChange("ogImage", e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Open Graph Title</label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.ogTitle}
                  onChange={(e) => handlePageFieldChange("ogTitle", e.target.value)}
                  placeholder="Defaults to Meta Title"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Open Graph Description</label>
                <input
                  type="text"
                  className={styles.input}
                  value={currentPage.ogDescription}
                  onChange={(e) => handlePageFieldChange("ogDescription", e.target.value)}
                  placeholder="Defaults to Meta Description"
                />
              </div>
            </form>
          </div>

          <div className={styles.previewLayout}>
            <div className={styles.card}>
              <h3 style={{ fontSize: "1rem", color: "var(--navy)", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Search size={16} />
                <span>Google Search Result Preview</span>
              </h3>
              <div className={styles.serpCard}>
                <div className={styles.serpUrl}>
                  <Globe size={12} color="#5f6368" />
                  <span>{currentPage.canonicalUrl || `https://bhayaindia.com${currentPage.path === "/" ? "" : currentPage.path}`}</span>
                </div>
                <div className={styles.serpTitle}>
                  {currentPage.seoTitle || "BHAYA INDIA — Page Title"}
                </div>
                <div className={styles.serpDesc}>
                  {currentPage.metaDescription}
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <h3 style={{ fontSize: "1rem", color: "var(--navy)", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Share2 size={16} />
                <span>Social Share (Open Graph) Preview</span>
              </h3>
              <div className={styles.socialCard}>
                <div className={styles.socialImageWrapper}>
                  <Image
                    src={currentPage.ogImage || "/assets/bhaya-india-logo.png"}
                    alt={currentPage.seoTitle}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="400px"
                  />
                </div>
                <div className={styles.socialBody}>
                  <div className={styles.socialDomain}>bhayaindia.com</div>
                  <div className={styles.socialTitle}>{currentPage.ogTitle || currentPage.seoTitle}</div>
                  <div className={styles.socialDesc}>{currentPage.ogDescription || currentPage.metaDescription}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS SEO EDITOR */}
      {activeTab === "products" && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Product SEO Manager</h2>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                Edit independent Meta Title, Meta Description, SEO Slug, Canonical URL, Robots, and Open Graph metadata for every product.
              </span>
            </div>
            <input
              type="text"
              className={styles.input}
              placeholder="Search products..."
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              style={{ maxWidth: "260px", width: "100%" }}
            />
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product &amp; Slug</th>
                  <th>Meta Title</th>
                  <th>Meta Description</th>
                  <th>Robots</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod) => (
                  <tr key={prod.id}>
                    <td>
                      <strong>{prod.name}</strong>
                      <span style={{ display: "block", fontFamily: "monospace", fontSize: "0.74rem", color: "#64748b" }}>
                        /products/{prod.slug}
                      </span>
                    </td>
                    <td>
                      <span>{prod.seoTitle || `${prod.name} — ${prod.category} | BHAYA INDIA`}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.8rem", color: "#475569" }}>
                        {(prod.seoDescription || prod.description || "").slice(0, 100)}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.75rem", background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px", whiteSpace: "nowrap" }}>
                        {prod.robots || "index, follow"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => openProductSeoEditor(prod)}
                        className={styles.editRowBtn}
                      >
                        Edit SEO
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORIES SEO EDITOR */}
      {activeTab === "categories" && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Category &amp; Collection SEO Manager</h2>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                Configure unique Meta Title, Meta Description, Slug, Canonical URL, and Open Graph metadata per category.
              </span>
            </div>
            <input
              type="text"
              className={styles.input}
              placeholder="Search categories..."
              value={categorySearch}
              onChange={(e) => setCategorySearch(e.target.value)}
              style={{ maxWidth: "260px", width: "100%" }}
            />
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Category &amp; Slug</th>
                  <th>Meta Title</th>
                  <th>Meta Description</th>
                  <th>Robots</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.map((cat) => (
                  <tr key={cat.id}>
                    <td>
                      <strong>{cat.name}</strong>
                      <span style={{ display: "block", fontFamily: "monospace", fontSize: "0.74rem", color: "#64748b" }}>
                        /products?category={cat.slug}
                      </span>
                    </td>
                    <td>
                      <span>{cat.seoTitle || `${cat.name} — Shop Online | BHAYA INDIA`}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.8rem", color: "#475569" }}>
                        {(cat.seoDescription || cat.description || "").slice(0, 100)}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.75rem", background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px", whiteSpace: "nowrap" }}>
                        {cat.robots || "index, follow"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => openCategorySeoEditor(cat)}
                        className={styles.editRowBtn}
                      >
                        Edit SEO
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: GLOBAL SEO DEFAULTS */}
      {activeTab === "global" && globalSeo && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Global SEO &amp; Verification Control</h2>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                Default metadata applied across pages without explicit overrides, plus search engine verification tags.
              </span>
            </div>
            <button
              type="submit"
              form="global-seo-form"
              disabled={saving}
              className={styles.saveBtn}
            >
              <Check size={16} />
              <span>{saving ? "Saving..." : "Save Global SEO"}</span>
            </button>
          </div>

          <form id="global-seo-form" onSubmit={handleSaveGlobalSeo} className={styles.formGrid}>
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label className={styles.label}>Homepage Title</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.homepageTitle}
                onChange={(e) => setGlobalSeo({ ...globalSeo, homepageTitle: e.target.value })}
                required
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label className={styles.label}>Homepage Meta Description</label>
              <textarea
                className={styles.textarea}
                value={globalSeo.homepageDescription}
                onChange={(e) => setGlobalSeo({ ...globalSeo, homepageDescription: e.target.value })}
                required
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label className={styles.label}>Core Keywords</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.homepageKeywords}
                onChange={(e) => setGlobalSeo({ ...globalSeo, homepageKeywords: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Default Fallback SEO Title</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.defaultTitle}
                onChange={(e) => setGlobalSeo({ ...globalSeo, defaultTitle: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Default Canonical Root</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.defaultCanonical}
                onChange={(e) => setGlobalSeo({ ...globalSeo, defaultCanonical: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Site Name</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.siteName}
                onChange={(e) => setGlobalSeo({ ...globalSeo, siteName: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Organization Name</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.organizationName}
                onChange={(e) => setGlobalSeo({ ...globalSeo, organizationName: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Default Open Graph Image</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.defaultOgImage}
                onChange={(e) => setGlobalSeo({ ...globalSeo, defaultOgImage: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Google Search Console Verification Code</label>
              <input
                type="text"
                className={styles.input}
                value={globalSeo.googleVerificationTag || ""}
                onChange={(e) => setGlobalSeo({ ...globalSeo, googleVerificationTag: e.target.value })}
                placeholder="Optional meta verification content"
              />
            </div>
          </form>
        </div>
      )}

      {/* TAB 5: PAGE SEO AUDIT TABLE */}
      {activeTab === "audit" && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Complete Page SEO Audit</h2>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                Indexability, title length, description quality, canonical URLs, and schema markup across all configured routes.
              </span>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Route</th>
                  <th>Meta Title</th>
                  <th>Robots</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageKeys.map((path) => {
                  const p = pagesSeo[path];
                  const titleOk = p.seoTitle.length >= 25 && p.seoTitle.length <= 75;
                  const descOk = p.metaDescription.length >= 60;

                  return (
                    <tr key={path}>
                      <td>
                        <strong>{p.pageName}</strong>
                      </td>
                      <td>
                        <span style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "var(--navy)" }}>{path}</span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 500 }}>{p.seoTitle}</span>
                        <span style={{ display: "block", fontSize: "0.72rem", color: "#94a3b8" }}>
                          {p.seoTitle.length} chars
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: "0.75rem" }}>{p.robots}</span>
                      </td>
                      <td>
                        {titleOk && descOk ? (
                          <span className={styles.statusPass}>
                            <CheckCircle2 size={12} />
                            <span>Optimized</span>
                          </span>
                        ) : (
                          <span className={styles.statusWarning}>
                            <AlertTriangle size={12} />
                            <span>Needs review</span>
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          onClick={() => {
                            setSelectedPath(path);
                            setActiveTab("pages");
                          }}
                          className={styles.editRowBtn}
                        >
                          Edit SEO
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: 301 REDIRECTS */}
      {activeTab === "redirects" && (
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>301 Permanent Redirects Manager</h2>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
                Preserve search rankings and avoid 404s when URLs change.
              </span>
            </div>
            <Link href="/admin/products" className={styles.editRowBtn} style={{ textDecoration: "none" }}>
              Products Catalogue
            </Link>
          </div>

          <form
            onSubmit={handleAddRedirect}
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-end",
              background: "#f8fafc",
              padding: "1rem",
              borderRadius: "6px",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: 1, minWidth: "180px" }}>
              <label className={styles.label}>Source Path</label>
              <input
                type="text"
                className={styles.input}
                placeholder="/old-page-slug"
                value={newRedirect.source}
                onChange={(e) => setNewRedirect({ ...newRedirect, source: e.target.value })}
                required
                style={{ width: "100%", marginTop: "0.25rem" }}
              />
            </div>

            <div style={{ flex: 1, minWidth: "180px" }}>
              <label className={styles.label}>Destination Path / URL</label>
              <input
                type="text"
                className={styles.input}
                placeholder="/products"
                value={newRedirect.destination}
                onChange={(e) => setNewRedirect({ ...newRedirect, destination: e.target.value })}
                required
                style={{ width: "100%", marginTop: "0.25rem" }}
              />
            </div>

            <button type="submit" className={styles.saveBtn}>
              <Plus size={16} />
              <span>Add 301 Redirect</span>
            </button>
          </form>

          {redirects.length === 0 ? (
            <p style={{ color: "#64748b", fontSize: "0.875rem", textAlign: "center", padding: "1.5rem" }}>
              No redirects configured yet.
            </p>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Destination</th>
                    <th>Code</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {redirects.map((r) => (
                    <tr key={r.id}>
                      <td style={{ fontFamily: "monospace" }}>{r.source}</td>
                      <td style={{ fontFamily: "monospace" }}>{r.destination}</td>
                      <td>{r.statusCode}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleDeleteRedirect(r.id)}
                          className={styles.editRowBtn}
                          style={{ color: "#dc2626" }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* PRODUCT / CATEGORY SEO EDITOR MODAL */}
      {entityEditor && (
        <div className={styles.modalOverlay} onClick={() => setEntityEditor(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.cardTitle}>
                Edit {entityEditor.entityType === "product" ? "Product" : "Category"} SEO — {entityEditor.entityName}
              </h2>
              <button
                type="button"
                onClick={() => setEntityEditor(null)}
                style={{ background: "transparent", border: "none", cursor: "pointer", color: "#64748b" }}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <form id="entity-seo-form" onSubmit={handleSaveEntitySeo} className={styles.modalBody}>
              <div className={styles.formGrid}>
                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>
                    <span>Meta Title</span>
                    <span className={styles.charCount}>{entityEditor.seoTitle.length} chars</span>
                  </label>
                  <input
                    type="text"
                    required
                    className={styles.input}
                    value={entityEditor.seoTitle}
                    onChange={(e) => setEntityEditor({ ...entityEditor, seoTitle: e.target.value })}
                  />
                </div>

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>
                    <span>Meta Description</span>
                    <span className={styles.charCount}>{entityEditor.seoDescription.length} chars</span>
                  </label>
                  <textarea
                    required
                    className={styles.textarea}
                    value={entityEditor.seoDescription}
                    onChange={(e) => setEntityEditor({ ...entityEditor, seoDescription: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>SEO URL Slug</label>
                  <input
                    type="text"
                    required
                    className={styles.input}
                    value={entityEditor.slug}
                    onChange={(e) => setEntityEditor({ ...entityEditor, slug: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Focus Keyword (Optional)</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={entityEditor.focusKeyword}
                    onChange={(e) => setEntityEditor({ ...entityEditor, focusKeyword: e.target.value })}
                    placeholder="e.g. marigold puja mala"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Canonical URL</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={entityEditor.canonicalUrl}
                    onChange={(e) => setEntityEditor({ ...entityEditor, canonicalUrl: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Meta Robots</label>
                  <select
                    className={styles.select}
                    value={entityEditor.robots}
                    onChange={(e) =>
                      setEntityEditor({
                        ...entityEditor,
                        robots: e.target.value as EntitySeoForm["robots"],
                      })
                    }
                  >
                    <option value="index, follow">index, follow</option>
                    <option value="noindex, follow">noindex, follow</option>
                    <option value="noindex, nofollow">noindex, nofollow</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Open Graph Title</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={entityEditor.ogTitle}
                    onChange={(e) => setEntityEditor({ ...entityEditor, ogTitle: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Open Graph Image URL</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={entityEditor.ogImage}
                    onChange={(e) => setEntityEditor({ ...entityEditor, ogImage: e.target.value })}
                  />
                </div>

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>Open Graph Description</label>
                  <textarea
                    className={styles.textarea}
                    value={entityEditor.ogDescription}
                    onChange={(e) => setEntityEditor({ ...entityEditor, ogDescription: e.target.value })}
                  />
                </div>
              </div>
            </form>
            <div className={styles.modalFooter}>
              <button type="button" onClick={() => setEntityEditor(null)} className={styles.editRowBtn} style={{ padding: "0.55rem 1rem" }}>
                Cancel
              </button>
              <button type="submit" form="entity-seo-form" disabled={saving} className={styles.saveBtn}>
                <Check size={15} />
                <span>{saving ? "Saving..." : "Save SEO"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
