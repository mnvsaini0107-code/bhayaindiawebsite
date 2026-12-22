// BHAYA INDIA Commerce Mode Configuration
// Uses Shopify Storefront API as primary source of truth whenever Shopify
// credentials are configured, with graceful fallback to verified local data.

export type CommerceMode = "standalone" | "shopify";

function hasShopifyEnv(): boolean {
  const domain =
    process.env.SHOPIFY_SHOP?.trim() ||
    process.env.SHOPIFY_STORE_DOMAIN?.trim() ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.trim();
  const token =
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  return Boolean(domain && token);
}

export function getCommerceMode(): CommerceMode {
  const envMode = (
    process.env.COMMERCE_MODE ||
    process.env.NEXT_PUBLIC_COMMERCE_MODE ||
    ""
  )
    .toLowerCase()
    .trim();

  if (envMode === "shopify") {
    return "shopify";
  }

  // If Shopify Storefront credentials are present, prefer Shopify automatically
  if (hasShopifyEnv()) {
    return "shopify";
  }

  return "standalone";
}

export function isStandaloneMode(): boolean {
  return getCommerceMode() === "standalone";
}

export function isShopifyMode(): boolean {
  return getCommerceMode() === "shopify";
}
