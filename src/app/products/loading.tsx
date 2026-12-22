import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function ProductsLoading() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "70vh", padding: "3rem 0", background: "var(--ivory, #FDFDFD)" }}>
        <div className="container">
          <div style={{ height: "2.5rem", width: "280px", background: "#ECEAE4", borderRadius: "6px", marginBottom: "1rem" }} />
          <div style={{ height: "1rem", width: "420px", maxWidth: "100%", background: "#F2F0EB", borderRadius: "4px", marginBottom: "2.5rem" }} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(18,52,86,0.08)",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                <div style={{ aspectRatio: "1 / 1", background: "#F4F3EE" }} />
                <div style={{ padding: "1rem" }}>
                  <div style={{ height: "0.75rem", width: "45%", background: "#EFECE5", borderRadius: "4px", marginBottom: "0.6rem" }} />
                  <div style={{ height: "1rem", width: "90%", background: "#E8E6E0", borderRadius: "4px", marginBottom: "0.85rem" }} />
                  <div style={{ height: "2rem", width: "100%", background: "#F2F0EB", borderRadius: "6px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
