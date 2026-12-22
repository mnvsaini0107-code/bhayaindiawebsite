import { getBestSellingProducts, getNewArrivalProducts } from "@/lib/shopify";
import { getSiteSettings } from "@/lib/db";
import ProductShelfClient from "./ProductShelfClient";

interface Props {
  type: "new-arrivals" | "best-sellers";
  limit?: number;
}

export default async function ProductShelf({ type, limit = 4 }: Props) {
  const settings = getSiteSettings();
  const products =
    type === "best-sellers"
      ? await getBestSellingProducts(limit)
      : await getNewArrivalProducts(limit);

  // Only render section when verified product data exists
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <ProductShelfClient
      type={type}
      products={products}
      whatsappNumber={settings.whatsapp}
    />
  );
}
