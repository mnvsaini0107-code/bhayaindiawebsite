import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  getShopifyProducts,
  getShopifyCollections,
  getBestSellingProducts,
} from "@/lib/shopify";
import { getSiteSettings, getCategoryBySlug } from "@/lib/db";
import { buildPageMetadata, buildCategoryMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import ProductsClient from "./ProductsClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; filter?: string; q?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const catSlug = (sp.category || "").trim();

  if (catSlug && catSlug !== "all") {
    const category = getCategoryBySlug(catSlug);
    if (category) {
      return buildCategoryMetadata(category);
    }
  }

  if (sp.filter === "new") {
    return buildPageMetadata({
      path: "/products",
      fallbackTitle: "New Arrivals — Latest Festive & Puja Collections | BHAYA INDIA",
      fallbackDescription:
        "Discover the newest Puja Malas, Bhagwan Jaymalas, festive decorations, and handcrafted gifts on BHAYA INDIA.",
    });
  }

  if (sp.filter === "bestsellers") {
    return buildPageMetadata({
      path: "/products",
      fallbackTitle: "Best Sellers — Popular Indian Crafts & Puja Essentials | BHAYA INDIA",
      fallbackDescription:
        "Explore customer-favorite Indian Puja Samagri, wedding items, and festive garlands from BHAYA INDIA.",
    });
  }

  return buildPageMetadata({
    path: "/products",
    fallbackTitle: "Shop All Products — Festive, Puja, Wedding & Gift Collections | BHAYA INDIA",
    fallbackDescription:
      "Shop BHAYA INDIA's verified D2C collection — Puja Malas, Bhagwan Jaymalas, Festive Garlands, Wedding Essentials, Handicrafts, and Gift Items delivered across India.",
  });
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const catSlug = (sp.category || "").trim();
  const activeCategory = catSlug && catSlug !== "all" ? getCategoryBySlug(catSlug) : undefined;

  const [allProducts, collections, bestSellers] = await Promise.all([
    getShopifyProducts(),
    getShopifyCollections(),
    getBestSellingProducts(24),
  ]);
  const settings = getSiteSettings();
  const bestSellerIds = bestSellers.map((p) => p.id);

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Shop All", url: "/products" },
    ...(activeCategory
      ? [{ name: activeCategory.name, url: `/products?category=${activeCategory.slug}` }]
      : []),
  ];
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <Header />
      <Suspense
        fallback={
          <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            Loading catalogue...
          </div>
        }
      >
        <ProductsClient
          allProducts={allProducts}
          collections={collections}
          bestSellerIds={bestSellerIds}
          whatsappNumber={settings.whatsapp}
        />
      </Suspense>
      <Footer />
    </>
  );
}
