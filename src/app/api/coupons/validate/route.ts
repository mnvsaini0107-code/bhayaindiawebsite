import { NextResponse } from "next/server";
import { validateCouponServerSide } from "@/lib/db";
import { checkRateLimit, recordRateLimitAttempt } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "local";
    const clientIp = forwardedFor.split(",")[0].trim();

    const rateCheck = checkRateLimit(`coupon-validate:${clientIp}`, 60, 10 * 60 * 1000);
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many coupon attempts. Please wait ${rateCheck.retryAfterSeconds} seconds.`,
          errorHi: `बहुत ज़्यादा कोशिशें हो गई हैं। कृपया ${rateCheck.retryAfterSeconds} सेकंड बाद कोशिश करें।`,
        },
        { status: 429 }
      );
    }
    recordRateLimitAttempt(`coupon-validate:${clientIp}`, 60, 10 * 60 * 1000);

    const body = await request.json();
    const code = String(body.code || "").trim();
    const items = Array.isArray(body.items) ? body.items : [];
    const customerIdentifier = body.customerIdentifier
      ? String(body.customerIdentifier).trim()
      : undefined;

    if (!code) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a coupon code.",
          errorHi: "कृपया कूपन कोड डालें।",
        },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Your cart is empty.",
          errorHi: "आपका कार्ट खाली है।",
        },
        { status: 400 }
      );
    }

    const result = validateCouponServerSide({
      code,
      items,
      customerIdentifier,
    });

    if (!result.valid || !result.coupon) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: result.error || "Invalid coupon code.",
          errorHi: result.errorHi || "यह कूपन कोड मान्य नहीं है।",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      valid: true,
      code: result.coupon.code,
      discountType: result.coupon.discountType,
      discountValue: result.coupon.discountValue,
      description: result.coupon.description || "",
      subtotal: result.subtotal,
      eligibleSubtotal: result.eligibleSubtotal,
      discountAmount: result.discountAmount,
      freeShipping: result.freeShipping,
      finalTotal: result.finalTotal,
    });
  } catch (error) {
    console.error("POST /api/coupons/validate error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to verify coupon right now. Please try again.",
        errorHi: "अभी कूपन चेक नहीं हो पा रहा है। कृपया थोड़ी देर बाद फिर कोशिश करें।",
      },
      { status: 500 }
    );
  }
}
