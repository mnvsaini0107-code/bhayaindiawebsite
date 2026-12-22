import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy — BHAYA INDIA",
  description: "Official privacy policy and customer data protection standards of BHAYA INDIA.",
};

export default function PrivacyPolicyPage() {
  const settings = getSiteSettings();

  return (
    <>
      <Header />
      <PrivacyPolicyClient settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
