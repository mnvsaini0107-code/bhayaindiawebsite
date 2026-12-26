import { NextResponse } from "next/server";
import {
  getCoupons,
  createCoupon,
  computeCouponStatus,
  getCouponRedemptions,
  normalizeCouponCode,
} from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import type { CouponDiscountType, CouponScope } from "@/lib/types";

const VALID_TYPES: CouponDiscountType[] = ["percentage", "fixed", "free_shipping"];
const VALID_SCOPES: CouponScope[] = ["all", "products", "categories"];

export async function GET(request: Request) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  try {
    const coupons = getCoupons().map((c) => ({
      ...c,
      computedStatus: computeCouponStatus(c),
    }));
    const redemptions = getCouponRedemptions();

    return NextResponse.json({
      success: true,
      coupons,
      redemptions,
    });
  } catch (error) {
    console.error("GET /api/coupons error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch coupons." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const code = normalizeCouponCode(body.code || "");
    if (!code || code.length < 3 || code.length > 32) {
      return NextResponse.json(
        { success: false, error: "Coupon code must be 3–32 alphanumeric characters (A-Z, 0-9, -, _)." },
        { status: 400 }
      );
    }

    const discountType: CouponDiscountType = VALID_TYPES.includes(body.discountType)
      ? body.discountType
      : "percentage";

    const discountValue = Number(body.discountValue ?? 0);
    if (discountType === "percentage") {
      if (Number.isNaN(discountValue) || discountValue <= 0 || discountValue > 100) {
        return NextResponse.json(
          { success: false, error: "Percentage discount must be between 1 and 100." },
          { status: 400 }
        );
      }
    } else if (discountType === "fixed") {
      if (Number.isNaN(discountValue) || discountValue <= 0) {
        return NextResponse.json(
          { success: false, error: "Fixed discount amount must be greater than 0." },
          { status: 400 }
        );
      }
    }

    const minCartValue = Math.max(0, Number(body.minCartValue ?? 0) || 0);
    const maxDiscountAmount =
      discountType === "percentage" && body.maxDiscountAmount !== null && body.maxDiscountAmount !== "" && body.maxDiscountAmount !== undefined
        ? Math.max(0, Number(body.maxDiscountAmount) || 0)
        : null;

    const startDate = String(body.startDate || "").trim();
    const expiryDate = String(body.expiryDate || "").trim();
    if (!startDate || !expiryDate) {
      return NextResponse.json(
        { success: false, error: "Start date and expiry date are required." },
        { status: 400 }
      );
    }
    if (Date.parse(expiryDate) < Date.parse(startDate)) {
      return NextResponse.json(
        { success: false, error: "Expiry date must be on or after the start date." },
        { status: 400 }
      );
    }

    const totalUsageLimit =
      body.totalUsageLimit !== null && body.totalUsageLimit !== "" && body.totalUsageLimit !== undefined
        ? Math.max(0, parseInt(String(body.totalUsageLimit), 10) || 0)
        : null;
    const perCustomerLimit =
      body.perCustomerLimit !== null && body.perCustomerLimit !== "" && body.perCustomerLimit !== undefined
        ? Math.max(0, parseInt(String(body.perCustomerLimit), 10) || 0)
        : null;

    const scope: CouponScope = VALID_SCOPES.includes(body.scope) ? body.scope : "all";
    const applicableProductIds =
      scope === "products" && Array.isArray(body.applicableProductIds)
        ? body.applicableProductIds.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [];
    const applicableCategorySlugs =
      scope === "categories" && Array.isArray(body.applicableCategorySlugs)
        ? body.applicableCategorySlugs.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [];

    if (scope === "products" && applicableProductIds.length === 0) {
      return NextResponse.json(
        { success: false, error: "Select at least one product for product-specific coupons." },
        { status: 400 }
      );
    }
    if (scope === "categories" && applicableCategorySlugs.length === 0) {
      return NextResponse.json(
        { success: false, error: "Select at least one category for category-specific coupons." },
        { status: 400 }
      );
    }

    const coupon = createCoupon({
      code,
      description: String(body.description || "").trim().slice(0, 300),
      discountType,
      discountValue: discountType === "free_shipping" ? 0 : discountValue,
      minCartValue,
      maxDiscountAmount,
      startDate,
      expiryDate,
      totalUsageLimit: totalUsageLimit && totalUsageLimit > 0 ? totalUsageLimit : null,
      perCustomerLimit: perCustomerLimit && perCustomerLimit > 0 ? perCustomerLimit : null,
      scope,
      applicableProductIds,
      applicableCategorySlugs,
      isActive: body.isActive !== false,
    });

    return NextResponse.json(
      {
        success: true,
        coupon: { ...coupon, computedStatus: computeCouponStatus(coupon) },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create coupon.";
    const status = message.toLowerCase().includes("already exists") ? 409 : 400;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}
