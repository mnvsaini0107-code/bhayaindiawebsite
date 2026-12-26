import type { Metadata } from "next";
import { getGlobalSeoSettings, getPageSeo } from "@/lib/db";
import type { Category, Product } from "@/lib/types";

interface BuildPageMetadataOptions {
  path: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
  fallbackImage?: string;
  isShopifyResource?: boolean;
  shopifySeoTitle?: string;
  shopifySeoDescription?: string;
  schemaType?: string;
}

const BASE_URL = "https://bhayaindia.com";

export function sanitizeSeoString(input: unknown, maxLen = 300): string {
  return String(input ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeSlug(input: unknown): string {
  return String(input ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

export function isValidSeoUrlOrPath(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//") && !/[<>"'`]/.test(trimmed);
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function resolveAbsoluteImageUrl(img?: string): string {
  const clean = (img || "/assets/bhaya-india-logo.png").trim();
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  return `${BASE_URL}${clean.startsWith("/") ? clean : `/${clean}`}`;
}

export function parseRobotsDirective(robotsStr?: string) {
  const val = (robotsStr || "index, follow").toLowerCase();
  const isNoIndex = val.includes("noindex");
  const isNoFollow = val.includes("nofollow");
  return {
    index: !isNoIndex,
    follow: !isNoFollow,
    googleBot: {
      index: !isNoIndex,
      follow: !isNoFollow,
      "max-video-preview": -1,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
    },
  };
}

/**
 * Builds standard, production-ready Next.js Metadata with a strict priority order:
 * 1. CMS Page-level SEO record (if customized)
 * 2. Connected Storefront SEO metadata (if provided)
 * 3. Fallback title/description passed by route
 * 4. Global default SEO settings
 */
export function buildPageMetadata(options: BuildPageMetadataOptions): Metadata {
  const globalSeo = getGlobalSeoSettings();
  const pageSeo = getPageSeo(options.path);

  const title =
    pageSeo?.seoTitle ||
    options.shopifySeoTitle ||
    options.fallbackTitle ||
    (options.path === "/" ? globalSeo.homepageTitle : globalSeo.defaultTitle);

  const description =
    pageSeo?.metaDescription ||
    options.shopifySeoDescription ||
    options.fallbackDescription ||
    (options.path === "/" ? globalSeo.homepageDescription : globalSeo.defaultDescription);

  const canonicalUrl =
    pageSeo?.canonicalUrl ||
    `${BASE_URL}${options.path === "/" ? "" : options.path}`;

  const image =
    pageSeo?.ogImage ||
    options.fallbackImage ||
    globalSeo.defaultOgImage ||
    "/assets/bhaya-india-logo.png";

  const fullImageUrl = resolveAbsoluteImageUrl(image);
  const robotsSetting = pageSeo?.robots || globalSeo.defaultRobots || "index, follow";
  const keywords = pageSeo?.focusKeyword
    ? [pageSeo.focusKeyword]
    : options.path === "/" && globalSeo.homepageKeywords
    ? globalSeo.homepageKeywords.split(",").map((k) => k.trim()).filter(Boolean)
    : undefined;

  return {
    title: { absolute: title },
    description,
    keywords,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "hi-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    robots: parseRobotsDirective(robotsSetting),
    openGraph: {
      title: pageSeo?.ogTitle || title,
      description: pageSeo?.ogDescription || description,
      url: canonicalUrl,
      siteName: globalSeo.siteName || "BHAYA INDIA",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageSeo?.twitterTitle || pageSeo?.ogTitle || title,
      description: pageSeo?.twitterDescription || pageSeo?.ogDescription || description,
      images: [fullImageUrl],
    },
    other: globalSeo.googleVerificationTag
      ? { "google-site-verification": globalSeo.googleVerificationTag }
      : undefined,
  };
}

/**
 * Builds server-rendered Metadata for individual Product pages with Admin SEO overrides.
 */
export function buildProductMetadata(product: {
  name: string;
  slug: string;
  category: string;
  description: string;
  images?: string[];
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  focusKeyword?: string;
}): Metadata {
  const globalSeo = getGlobalSeoSettings();
  const title = product.seoTitle?.trim() || `${product.name} — ${product.category} | BHAYA INDIA`;
  const description =
    product.seoDescription?.trim() ||
    (product.description || "").slice(0, 160).trim() ||
    globalSeo.defaultDescription;
  const canonicalUrl =
    product.canonicalUrl?.trim() || `${BASE_URL}/products/${product.slug}`;
  const ogImg = resolveAbsoluteImageUrl(
    product.ogImage || product.images?.[0] || globalSeo.defaultOgImage
  );

  return {
    title: { absolute: title },
    description,
    keywords: product.focusKeyword ? [product.focusKeyword, product.category, "BHAYA INDIA"] : undefined,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: parseRobotsDirective(product.robots || globalSeo.defaultRobots || "index, follow"),
    openGraph: {
      title: product.ogTitle?.trim() || title,
      description: product.ogDescription?.trim() || description,
      url: canonicalUrl,
      siteName: globalSeo.siteName || "BHAYA INDIA",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.ogTitle?.trim() || title,
      description: product.ogDescription?.trim() || description,
      images: [ogImg],
    },
  };
}

/**
 * Builds server-rendered Metadata for Category filtered catalogue pages (/products?category=slug).
 */
export function buildCategoryMetadata(category: Category): Metadata {
  const globalSeo = getGlobalSeoSettings();
  const title = category.seoTitle?.trim() || `${category.name} — Shop Online | BHAYA INDIA`;
  const description =
    category.seoDescription?.trim() ||
    category.description ||
    `Explore authentic ${category.name} online at BHAYA INDIA with pan-India delivery.`;
  const canonicalUrl =
    category.canonicalUrl?.trim() || `${BASE_URL}/products?category=${category.slug}`;
  const ogImg = resolveAbsoluteImageUrl(
    category.ogImage || category.image || globalSeo.defaultOgImage
  );

  return {
    title: { absolute: title },
    description,
    keywords: category.focusKeyword ? [category.focusKeyword, category.name, "BHAYA INDIA"] : undefined,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: parseRobotsDirective(category.robots || globalSeo.defaultRobots || "index, follow"),
    openGraph: {
      title: category.ogTitle?.trim() || title,
      description: category.ogDescription?.trim() || description,
      url: canonicalUrl,
      siteName: globalSeo.siteName || "BHAYA INDIA",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: category.ogTitle?.trim() || title,
      description: category.ogDescription?.trim() || description,
      images: [ogImg],
    },
  };
}

export type { Product };
