import { NextResponse } from "next/server";
import { getShopifyStoreDomain, isShopifyConfigured } from "@/lib/shopify";

/**
 * Redirects customers to the official Shopify Customer Account portal
 * when Shopify Storefront credentials are configured.
 */
export async function GET(request: Request) {
  const domain = getShopifyStoreDomain();

  if (isShopifyConfigured() && domain) {
    const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return NextResponse.redirect(`https://${cleanDomain}/account`);
  }

  const fallbackUrl = new URL("/account?shopify=pending", request.url);
  return NextResponse.redirect(fallbackUrl);
}
