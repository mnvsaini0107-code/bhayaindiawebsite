import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function ProductDetailLoading() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "70vh", padding: "3rem 0", background: "var(--ivory, #FDFDFD)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
            <div style={{ aspectRatio: "1 / 1", background: "#F2F0EB", borderRadius: "10px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ height: "1rem", width: "35%", background: "#EFECE5", borderRadius: "4px" }} />
              <div style={{ height: "2.25rem", width: "85%", background: "#E8E6E0", borderRadius: "6px" }} />
              <div style={{ height: "4rem", width: "100%", background: "#F4F3EE", borderRadius: "8px" }} />
              <div style={{ height: "3rem", width: "100%", background: "#EFECE5", borderRadius: "6px" }} />
              <div style={{ height: "6rem", width: "100%", background: "#F7F6F2", borderRadius: "6px" }} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
