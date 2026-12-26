import { NextResponse } from "next/server";
import {
  getCouponById,
  updateCoupon,
  deleteCoupon,
  computeCouponStatus,
  getCouponRedemptions,
  normalizeCouponCode,
} from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import type { Coupon, CouponDiscountType, CouponScope } from "@/lib/types";

const VALID_TYPES: CouponDiscountType[] = ["percentage", "fixed", "free_shipping"];
const VALID_SCOPES: CouponScope[] = ["all", "products", "categories"];

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const coupon = getCouponById(id);
  if (!coupon) {
    return NextResponse.json({ success: false, error: "Coupon not found." }, { status: 404 });
  }

  const redemptions = getCouponRedemptions(id);
  return NextResponse.json({
    success: true,
    coupon: { ...coupon, computedStatus: computeCouponStatus(coupon) },
    redemptions,
  });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const existing = getCouponById(id);
    if (!existing) {
      return NextResponse.json({ success: false, error: "Coupon not found." }, { status: 404 });
    }

    const body = await request.json();
    const updates: Partial<Coupon> = {};

    if (body.code !== undefined) {
      const normalized = normalizeCouponCode(body.code);
      if (!normalized || normalized.length < 3 || normalized.length > 32) {
        return NextResponse.json(
          { success: false, error: "Coupon code must be 3–32 alphanumeric characters." },
          { status: 400 }
        );
      }
      updates.code = normalized;
    }

    if (body.description !== undefined) {
      updates.description = String(body.description || "").trim().slice(0, 300);
    }

    const nextType: CouponDiscountType =
      body.discountType && VALID_TYPES.includes(body.discountType)
        ? body.discountType
        : existing.discountType;
    updates.discountType = nextType;

    if (body.discountValue !== undefined || body.discountType !== undefined) {
      const val = nextType === "free_shipping" ? 0 : Number(body.discountValue ?? existing.discountValue);
      if (nextType === "percentage" && (Number.isNaN(val) || val <= 0 || val > 100)) {
        return NextResponse.json(
          { success: false, error: "Percentage discount must be between 1 and 100." },
          { status: 400 }
        );
      }
      if (nextType === "fixed" && (Number.isNaN(val) || val <= 0)) {
        return NextResponse.json(
          { success: false, error: "Fixed discount amount must be greater than 0." },
          { status: 400 }
        );
      }
      updates.discountValue = val;
    }

    if (body.minCartValue !== undefined) {
      updates.minCartValue = Math.max(0, Number(body.minCartValue) || 0);
    }

    if (body.maxDiscountAmount !== undefined || body.discountType !== undefined) {
      if (nextType !== "percentage" || body.maxDiscountAmount === null || body.maxDiscountAmount === "") {
        updates.maxDiscountAmount = null;
      } else {
        const cap = Number(body.maxDiscountAmount);
        updates.maxDiscountAmount = cap > 0 ? cap : null;
      }
    }

    const nextStart = body.startDate !== undefined ? String(body.startDate).trim() : existing.startDate;
    const nextExpiry = body.expiryDate !== undefined ? String(body.expiryDate).trim() : existing.expiryDate;
    if (nextStart && nextExpiry && Date.parse(nextExpiry) < Date.parse(nextStart)) {
      return NextResponse.json(
        { success: false, error: "Expiry date must be on or after the start date." },
        { status: 400 }
      );
    }
    updates.startDate = nextStart;
    updates.expiryDate = nextExpiry;

    if (body.totalUsageLimit !== undefined) {
      const lim = body.totalUsageLimit === null || body.totalUsageLimit === "" ? 0 : parseInt(String(body.totalUsageLimit), 10) || 0;
      updates.totalUsageLimit = lim > 0 ? lim : null;
    }

    if (body.perCustomerLimit !== undefined) {
      const lim = body.perCustomerLimit === null || body.perCustomerLimit === "" ? 0 : parseInt(String(body.perCustomerLimit), 10) || 0;
      updates.perCustomerLimit = lim > 0 ? lim : null;
    }

    if (body.scope !== undefined && VALID_SCOPES.includes(body.scope)) {
      updates.scope = body.scope;
    }
    const nextScope = updates.scope || existing.scope;

    if (body.applicableProductIds !== undefined) {
      updates.applicableProductIds = Array.isArray(body.applicableProductIds)
        ? body.applicableProductIds.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [];
    }
    if (body.applicableCategorySlugs !== undefined) {
      updates.applicableCategorySlugs = Array.isArray(body.applicableCategorySlugs)
        ? body.applicableCategorySlugs.map((x: unknown) => String(x).trim()).filter(Boolean)
        : [];
    }

    if (nextScope === "products" && (updates.applicableProductIds ?? existing.applicableProductIds ?? []).length === 0) {
      return NextResponse.json(
        { success: false, error: "Select at least one product for product-specific coupons." },
        { status: 400 }
      );
    }
    if (nextScope === "categories" && (updates.applicableCategorySlugs ?? existing.applicableCategorySlugs ?? []).length === 0) {
      return NextResponse.json(
        { success: false, error: "Select at least one category for category-specific coupons." },
        { status: 400 }
      );
    }

    if (typeof body.isActive === "boolean") {
      updates.isActive = body.isActive;
    }

    const updated = updateCoupon(id, updates);
    if (!updated) {
      return NextResponse.json({ success: false, error: "Failed to update coupon." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      coupon: { ...updated, computedStatus: computeCouponStatus(updated) },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update coupon.";
    const status = message.toLowerCase().includes("already exists") ? 409 : 400;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await verifyAdminRequest(request))) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const deleted = deleteCoupon(id);
  if (!deleted) {
    return NextResponse.json({ success: false, error: "Coupon not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
