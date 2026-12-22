import { NextResponse } from "next/server";
import { getOrders } from "@/lib/db";
import { verifyCustomerRequest } from "@/lib/auth";

export async function GET(request: Request) {
  const session = await verifyCustomerRequest(request);
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Customer sign-in required." },
      { status: 401 }
    );
  }

  try {
    const cleanPhone = session.phone.replace(/[^0-9]/g, "");
    const last10 = cleanPhone.slice(-10);

    const orders = getOrders().filter((o) => {
      const orderDigits = (o.phone || "").replace(/[^0-9]/g, "");
      return last10.length === 10 && orderDigits.endsWith(last10);
    });

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("GET /api/orders/customer error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch customer orders." },
      { status: 500 }
    );
  }
}
