import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import ShippingPolicyClient from "./ShippingPolicyClient";

export const metadata: Metadata = {
  title: "Shipping Policy — BHAYA INDIA",
  description:
    "Shipping, pre-dispatch quality inspection, courier delivery, and order tracking policy for BHAYA INDIA orders across India.",
};

export default function ShippingPolicyPage() {
  const settings = getSiteSettings();
  return (
    <>
      <Header />
      <ShippingPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
