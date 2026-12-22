import { getShopifyCollections } from "@/lib/shopify";
import CategoryShowcaseClient from "./CategoryShowcaseClient";

export default async function CategoryShowcase() {
  const allCategories = await getShopifyCollections();
  if (!allCategories || allCategories.length === 0) return null;

  // Prefer categories that actually have active products in the storefront
  const activeCategories = allCategories.filter((c) => c.productCount > 0);
  const categories = activeCategories.length > 0 ? activeCategories : allCategories;

  return <CategoryShowcaseClient categories={categories} />;
}
