import { NextResponse } from "next/server";
import {
  getGlobalSeoSettings,
  updateGlobalSeoSettings,
  getAllPageSeo,
  getPageSeo,
  savePageSeo,
  getProducts,
  getCategories,
  updateProduct,
  updateCategory,
  logActivity,
} from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { sanitizeSeoString, sanitizeSlug, isValidSeoUrlOrPath } from "@/lib/seo";
import type { PageSeoRecord } from "@/lib/types";

const VALID_ROBOTS = ["index, follow", "noindex, follow", "noindex, nofollow"] as const;
type RobotsVal = (typeof VALID_ROBOTS)[number];

function normalizeRobots(val: unknown): RobotsVal {
  const s = String(val || "index, follow").trim().toLowerCase();
  return (VALID_ROBOTS as readonly string[]).includes(s) ? (s as RobotsVal) : "index, follow";
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");

    if (path) {
      const pageSeo = getPageSeo(path);
      return NextResponse.json({ success: true, page: pageSeo || null });
    }

    const globalSeo = getGlobalSeoSettings();
    const pagesSeo = getAllPageSeo();

    return NextResponse.json({
      success: true,
      global: globalSeo,
      pages: pagesSeo,
      totalPages: Object.keys(pagesSeo).length,
    });
  } catch (error) {
    console.error("GET /api/seo error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch SEO configuration" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    if (body.type === "global" && body.settings) {
      const s = body.settings;
      if (s.defaultCanonical && !isValidSeoUrlOrPath(String(s.defaultCanonical))) {
        return NextResponse.json({ success: false, error: "Invalid default canonical URL." }, { status: 400 });
      }
      if (s.defaultOgImage && !isValidSeoUrlOrPath(String(s.defaultOgImage))) {
        return NextResponse.json({ success: false, error: "Invalid default OG image URL." }, { status: 400 });
      }
      const updated = updateGlobalSeoSettings({
        homepageTitle: sanitizeSeoString(s.homepageTitle, 140),
        homepageDescription: sanitizeSeoString(s.homepageDescription, 320),
        homepageKeywords: sanitizeSeoString(s.homepageKeywords, 500),
        defaultTitle: sanitizeSeoString(s.defaultTitle, 140),
        defaultDescription: sanitizeSeoString(s.defaultDescription, 320),
        defaultOgImage: sanitizeSeoString(s.defaultOgImage, 500),
        defaultTwitterImage: sanitizeSeoString(s.defaultTwitterImage, 500),
        defaultCanonical: sanitizeSeoString(s.defaultCanonical, 300),
        siteName: sanitizeSeoString(s.siteName, 100),
        organizationName: sanitizeSeoString(s.organizationName, 120),
        defaultRobots: normalizeRobots(s.defaultRobots),
        googleVerificationTag: sanitizeSeoString(s.googleVerificationTag, 160),
      });
      return NextResponse.json({ success: true, global: updated });
    }

    if (body.type === "page") {
      const rawPath = String(body.path || "").trim();
      if (!rawPath || !rawPath.startsWith("/")) {
        return NextResponse.json({ success: false, error: "Valid page path starting with '/' is required." }, { status: 400 });
      }
      const seo = body.seo || {};
      const canonical = sanitizeSeoString(seo.canonicalUrl, 400);
      const ogImage = sanitizeSeoString(seo.ogImage, 500);

      if (canonical && !isValidSeoUrlOrPath(canonical)) {
        return NextResponse.json({ success: false, error: "Invalid Canonical URL format." }, { status: 400 });
      }
      if (ogImage && !isValidSeoUrlOrPath(ogImage)) {
        return NextResponse.json({ success: false, error: "Invalid Open Graph Image URL." }, { status: 400 });
      }

      const robots = normalizeRobots(seo.robots);
      const sanitizedPage: Partial<PageSeoRecord> = {
        pageName: sanitizeSeoString(seo.pageName || rawPath, 100),
        pageNameHi: seo.pageNameHi ? sanitizeSeoString(seo.pageNameHi, 100) : undefined,
        slug: seo.slug ? sanitizeSlug(seo.slug) : undefined,
        seoTitle: sanitizeSeoString(seo.seoTitle, 140),
        metaDescription: sanitizeSeoString(seo.metaDescription, 320),
        canonicalUrl: canonical || `https://bhayaindia.com${rawPath === "/" ? "" : rawPath}`,
        ogTitle: sanitizeSeoString(seo.ogTitle || seo.seoTitle, 140),
        ogDescription: sanitizeSeoString(seo.ogDescription || seo.metaDescription, 320),
        ogImage: ogImage || "/assets/bhaya-india-logo.png",
        twitterTitle: sanitizeSeoString(seo.twitterTitle || seo.ogTitle || seo.seoTitle, 140),
        twitterDescription: sanitizeSeoString(seo.twitterDescription || seo.ogDescription || seo.metaDescription, 320),
        twitterImage: sanitizeSeoString(seo.twitterImage || ogImage || "/assets/bhaya-india-logo.png", 500),
        robots,
        schemaType: seo.schemaType || "WebSite",
        focusKeyword: sanitizeSeoString(seo.focusKeyword, 100),
        isIndexable: !robots.includes("noindex"),
      };

      const updated = savePageSeo(rawPath, sanitizedPage);
      return NextResponse.json({ success: true, page: updated });
    }

    if (body.type === "product") {
      const productId = String(body.id || "").trim();
      if (!productId) {
        return NextResponse.json({ success: false, error: "Product ID is required." }, { status: 400 });
      }
      const seo = body.seo || {};
      const canonical = sanitizeSeoString(seo.canonicalUrl, 400);
      const ogImage = sanitizeSeoString(seo.ogImage, 500);
      if (canonical && !isValidSeoUrlOrPath(canonical)) {
        return NextResponse.json({ success: false, error: "Invalid Canonical URL format." }, { status: 400 });
      }
      if (ogImage && !isValidSeoUrlOrPath(ogImage)) {
        return NextResponse.json({ success: false, error: "Invalid Open Graph Image URL." }, { status: 400 });
      }

      let nextSlug: string | undefined;
      if (typeof seo.slug === "string" && seo.slug.trim()) {
        nextSlug = sanitizeSlug(seo.slug);
        if (!nextSlug) {
          return NextResponse.json({ success: false, error: "Invalid SEO slug." }, { status: 400 });
        }
        const conflict = getProducts().some((p) => p.id !== productId && p.slug === nextSlug);
        if (conflict) {
          return NextResponse.json({ success: false, error: `Slug "${nextSlug}" is already used by another product.` }, { status: 409 });
        }
      }

      const updated = updateProduct(productId, {
        ...(nextSlug ? { slug: nextSlug } : {}),
        seoTitle: sanitizeSeoString(seo.seoTitle, 140),
        seoDescription: sanitizeSeoString(seo.seoDescription, 320),
        canonicalUrl: canonical || undefined,
        robots: normalizeRobots(seo.robots),
        ogTitle: sanitizeSeoString(seo.ogTitle, 140) || undefined,
        ogDescription: sanitizeSeoString(seo.ogDescription, 320) || undefined,
        ogImage: ogImage || undefined,
        focusKeyword: sanitizeSeoString(seo.focusKeyword, 100) || undefined,
      });

      if (!updated) {
        return NextResponse.json({ success: false, error: "Product not found." }, { status: 404 });
      }
      logActivity("Admin", "Updated Product SEO", updated.name);
      return NextResponse.json({ success: true, product: updated });
    }

    if (body.type === "category") {
      const categoryId = String(body.id || "").trim();
      if (!categoryId) {
        return NextResponse.json({ success: false, error: "Category ID is required." }, { status: 400 });
      }
      const seo = body.seo || {};
      const canonical = sanitizeSeoString(seo.canonicalUrl, 400);
      const ogImage = sanitizeSeoString(seo.ogImage, 500);
      if (canonical && !isValidSeoUrlOrPath(canonical)) {
        return NextResponse.json({ success: false, error: "Invalid Canonical URL format." }, { status: 400 });
      }
      if (ogImage && !isValidSeoUrlOrPath(ogImage)) {
        return NextResponse.json({ success: false, error: "Invalid Open Graph Image URL." }, { status: 400 });
      }

      let nextSlug: string | undefined;
      if (typeof seo.slug === "string" && seo.slug.trim()) {
        nextSlug = sanitizeSlug(seo.slug);
        if (!nextSlug) {
          return NextResponse.json({ success: false, error: "Invalid category slug." }, { status: 400 });
        }
        const conflict = getCategories().some((c) => c.id !== categoryId && c.slug === nextSlug);
        if (conflict) {
          return NextResponse.json({ success: false, error: `Slug "${nextSlug}" is already used by another category.` }, { status: 409 });
        }
      }

      const updated = updateCategory(categoryId, {
        ...(nextSlug ? { slug: nextSlug } : {}),
        seoTitle: sanitizeSeoString(seo.seoTitle, 140),
        seoDescription: sanitizeSeoString(seo.seoDescription, 320),
        canonicalUrl: canonical || undefined,
        robots: normalizeRobots(seo.robots),
        ogTitle: sanitizeSeoString(seo.ogTitle, 140) || undefined,
        ogDescription: sanitizeSeoString(seo.ogDescription, 320) || undefined,
        ogImage: ogImage || undefined,
        focusKeyword: sanitizeSeoString(seo.focusKeyword, 100) || undefined,
      });

      if (!updated) {
        return NextResponse.json({ success: false, error: "Category not found." }, { status: 404 });
      }
      logActivity("Admin", "Updated Category SEO", updated.name);
      return NextResponse.json({ success: true, category: updated });
    }

    return NextResponse.json({ success: false, error: "Invalid SEO update type" }, { status: 400 });
  } catch (error) {
    console.error("PUT /api/seo error:", error);
    return NextResponse.json({ success: false, error: "Failed to update SEO configuration" }, { status: 500 });
  }
}
