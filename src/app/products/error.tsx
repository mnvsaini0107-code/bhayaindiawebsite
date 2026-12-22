"use client";

import Link from "next/link";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function ProductsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <Header />
      <main style={{ minHeight: "65vh", display: "flex", alignItems: "center", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "560px" }}>
          <h1 style={{ fontSize: "2rem", color: "var(--sapphire)", marginBottom: "1rem" }}>
            Unable to Load Catalogue
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
            We encountered a temporary issue while loading products. Please try again or contact our support desk.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={() => reset()} className="btn btn-primary">
              Try Again
            </button>
            <Link href="/" className="btn btn-secondary">
              Return Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
