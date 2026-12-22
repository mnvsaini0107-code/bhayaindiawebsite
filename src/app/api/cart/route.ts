import { NextResponse } from "next/server";
import {
  createShopifyCart,
  getShopifyCart,
  addLinesToShopifyCart,
  updateShopifyCartLines,
  removeShopifyCartLines,
  updateShopifyCartDiscountCodes,
  isShopifyConfigured,
} from "@/lib/shopify";

// Handles Shopify Cart operations securely server-side
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, cartId, lines, lineIds, discountCodes } = body;

    if (!isShopifyConfigured()) {
      return NextResponse.json({
        success: true,
        isShopify: false,
        message: "Shopify Storefront credentials are not yet configured.",
      });
    }

    switch (action) {
      case "status": {
        return NextResponse.json({ success: true, isShopify: true });
      }

      case "create": {
        const cart = await createShopifyCart(lines);
        return NextResponse.json({ success: true, isShopify: true, cart });
      }

      case "get": {
        if (!cartId) {
          return NextResponse.json({ success: false, error: "cartId required" }, { status: 400 });
        }
        const cart = await getShopifyCart(cartId);
        return NextResponse.json({ success: true, isShopify: true, cart });
      }

      case "add": {
        if (!cartId) {
          const cart = await createShopifyCart(lines);
          return NextResponse.json({ success: true, isShopify: true, cart });
        }
        const cart = await addLinesToShopifyCart(cartId, lines);
        return NextResponse.json({ success: true, isShopify: true, cart });
      }

      case "update": {
        if (!cartId || !lines) {
          return NextResponse.json({ success: false, error: "cartId and lines required" }, { status: 400 });
        }
        const cart = await updateShopifyCartLines(cartId, lines);
        return NextResponse.json({ success: true, isShopify: true, cart });
      }

      case "remove": {
        if (!cartId || !lineIds) {
          return NextResponse.json({ success: false, error: "cartId and lineIds required" }, { status: 400 });
        }
        const cart = await removeShopifyCartLines(cartId, lineIds);
        return NextResponse.json({ success: true, isShopify: true, cart });
      }

      case "discount": {
        if (!cartId || !Array.isArray(discountCodes)) {
          return NextResponse.json({ success: false, error: "cartId and discountCodes required" }, { status: 400 });
        }
        const result = await updateShopifyCartDiscountCodes(cartId, discountCodes);
        return NextResponse.json({
          success: true,
          isShopify: true,
          cart: result.cart,
          userErrors: result.userErrors,
        });
      }

      default:
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
    }
  } catch (error: unknown) {
    console.error("Cart API error:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Cart operation failed" },
      { status: 500 }
    );
  }
}
