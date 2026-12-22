import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import ReturnPolicyClient from "./ReturnPolicyClient";

export const metadata: Metadata = {
  title: "Return & Refund Policy — BHAYA INDIA",
  description:
    "Return, replacement for transit damage, and refund assistance guidelines for BHAYA INDIA orders.",
};

export default function ReturnPolicyPage() {
  const settings = getSiteSettings();
  return (
    <>
      <Header />
      <ReturnPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
