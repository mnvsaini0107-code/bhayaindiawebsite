import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { getSiteSettings } from "@/lib/db";
import TermsConditionsClient from "./TermsConditionsClient";

export const metadata: Metadata = {
  title: "Terms & Conditions — BHAYA INDIA",
  description: "Official terms of service and commercial sale conditions for BHAYA INDIA transactions.",
};

export default function TermsConditionsPage() {
  const settings = getSiteSettings();

  return (
    <>
      <Header />
      <TermsConditionsClient />
      <Footer settings={settings} />
    </>
  );
}
