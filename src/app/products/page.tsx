import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  getShopifyProducts,
  getShopifyCollections,
  getBestSellingProducts,
} from "@/lib/shopify";
import { getSiteSettings } from "@/lib/db";
import ProductsClient from "./ProductsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Products — Festive, Puja, Wedding & Gift Collections | BHAYA INDIA",
  description:
    "Shop BHAYA INDIA's verified D2C collection — Puja Malas, Bhagwan Jaymalas, Festive Garlands, Wedding Essentials, Handicrafts, and Gift Items delivered across India.",
};

export default async function ProductsPage() {
  const [allProducts, collections, bestSellers] = await Promise.all([
    getShopifyProducts(),
    getShopifyCollections(),
    getBestSellingProducts(24),
  ]);
  const settings = getSiteSettings();
  const bestSellerIds = bestSellers.map((p) => p.id);

  return (
    <>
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
