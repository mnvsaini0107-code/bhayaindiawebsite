import { NextResponse } from "next/server";
import {
  getUserByPhoneOrEmail,
  saveUser,
  addUserAddress,
  deleteUserAddress,
} from "@/lib/db";
import {
  createCustomerSessionToken,
  verifyCustomerRequest,
  checkRateLimit,
  recordRateLimitAttempt,
} from "@/lib/auth";
import type { CustomerUser } from "@/lib/types";

function sanitizeUser(user: CustomerUser) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    email: user.email || "",
    addresses: user.addresses || [],
    createdAt: user.createdAt,
  };
}

async function attachCustomerSessionCookie(response: NextResponse, user: CustomerUser) {
  const token = await createCustomerSessionToken(user.id, user.phone);
  response.cookies.set("bhaya_customer_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}

export async function GET(req: Request) {
  try {
    const session = await verifyCustomerRequest(req);
    if (!session) {
      return NextResponse.json({ success: false, user: null }, { status: 401 });
    }
    const user = getUserByPhoneOrEmail(session.phone);
    if (!user || user.id !== session.userId) {
      return NextResponse.json({ success: false, user: null }, { status: 401 });
    }
    return NextResponse.json({ success: true, user: sanitizeUser(user) });
  } catch (err) {
    console.error("GET /api/auth/customer error:", err);
    return NextResponse.json({ success: false, error: "Session check failed." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === "logout") {
      const res = NextResponse.json({ success: true });
      res.cookies.delete("bhaya_customer_session");
      return res;
    }

    const forwardedFor = req.headers.get("x-forwarded-for") || "local";
    const clientIp = forwardedFor.split(",")[0].trim();

    if (action === "register") {
      const rateCheck = checkRateLimit(`cust-reg:${clientIp}`, 15, 10 * 60 * 1000);
      if (rateCheck.limited) {
        return NextResponse.json(
          { success: false, error: `Too many requests. Please wait ${rateCheck.retryAfterSeconds}s.` },
          { status: 429 }
        );
      }
      recordRateLimitAttempt(`cust-reg:${clientIp}`, 15, 10 * 60 * 1000);

      const { name, phone, email } = body;
      const cleanPhone = String(phone || "").replace(/[^0-9]/g, "");
      if (!name || cleanPhone.length < 10) {
        return NextResponse.json(
          { success: false, error: "Full name and a valid 10-digit mobile number are required." },
          { status: 400 }
        );
      }

      const existing = getUserByPhoneOrEmail(cleanPhone);
      if (existing) {
        return NextResponse.json(
          { success: false, error: "An account with this mobile number already exists. Please sign in." },
          { status: 400 }
        );
      }

      const newUser = saveUser({
        name: String(name).trim().slice(0, 120),
        phone: cleanPhone,
        email: String(email || "").trim().slice(0, 150),
        addresses: [],
      });

      const res = NextResponse.json({ success: true, user: sanitizeUser(newUser) });
      return attachCustomerSessionCookie(res, newUser);
    }

    if (action === "login") {
      const rateCheck = checkRateLimit(`cust-login:${clientIp}`, 20, 10 * 60 * 1000);
      if (rateCheck.limited) {
        return NextResponse.json(
          { success: false, error: `Too many login attempts. Please wait ${rateCheck.retryAfterSeconds}s.` },
          { status: 429 }
        );
      }
      recordRateLimitAttempt(`cust-login:${clientIp}`, 20, 10 * 60 * 1000);

      const { identifier } = body;
      if (!identifier) {
        return NextResponse.json(
          { success: false, error: "Registered mobile number or email is required." },
          { status: 400 }
        );
      }

      let user = getUserByPhoneOrEmail(String(identifier).trim());
      if (!user) {
        const cleanPhone = String(identifier).replace(/[^0-9]/g, "");
        if (cleanPhone.length >= 10) {
          user = saveUser({
            name: "Customer",
            phone: cleanPhone,
            email: "",
            addresses: [],
          });
        } else {
          return NextResponse.json(
            { success: false, error: "Account not found. Please register with a 10-digit mobile number." },
            { status: 404 }
          );
        }
      }

      const res = NextResponse.json({ success: true, user: sanitizeUser(user) });
      return attachCustomerSessionCookie(res, user);
    }

    // All mutating profile/address operations require a valid signed customer session
    const session = await verifyCustomerRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Please sign in to manage your account." },
        { status: 401 }
      );
    }

    if (action === "add_address") {
      const { address } = body;
      if (!address || !address.street || !address.city || !address.pincode) {
        return NextResponse.json({ success: false, error: "Complete address details are required." }, { status: 400 });
      }

      const updated = addUserAddress(session.userId, address);
      if (!updated) {
        return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      }

      return NextResponse.json({ success: true, user: sanitizeUser(updated) });
    }

    if (action === "delete_address") {
      const { addressId } = body;
      if (!addressId) {
        return NextResponse.json({ success: false, error: "Invalid address ID." }, { status: 400 });
      }

      const updated = deleteUserAddress(session.userId, String(addressId));
      if (!updated) {
        return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      }
      return NextResponse.json({ success: true, user: sanitizeUser(updated) });
    }

    if (action === "update_profile") {
      const existing = getUserByPhoneOrEmail(session.phone);
      if (!existing || existing.id !== session.userId) {
        return NextResponse.json({ success: false, error: "User not found." }, { status: 404 });
      }

      const updated = saveUser({
        id: existing.id,
        name: String(body.name || existing.name).trim().slice(0, 120),
        email: String(body.email ?? existing.email ?? "").trim().slice(0, 150),
        phone: existing.phone,
        addresses: existing.addresses || [],
      });
      return NextResponse.json({ success: true, user: sanitizeUser(updated) });
    }

    return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
  } catch (err) {
    console.error("Customer auth API error:", err);
    return NextResponse.json({ success: false, error: "Internal server error." }, { status: 500 });
  }
}
