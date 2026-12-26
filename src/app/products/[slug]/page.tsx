import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import CredibilityStrip from "@/components/CredibilityStrip/CredibilityStrip";
import ProductDetailView from "@/components/ProductDetail/ProductDetailView";
import { getShopifyProductBySlug, getShopifyProducts } from "@/lib/shopify";
import { getSiteSettings, getProductBySlug } from "@/lib/db";
import { buildProductMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, safeJsonLd } from "@/lib/schema";
import styles from "./product-detail.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [product, dbProduct] = await Promise.all([
    getShopifyProductBySlug(slug),
    Promise.resolve(getProductBySlug(slug)),
  ]);
  if (!product && !dbProduct) return { title: "Product Not Found | BHAYA INDIA" };

  const source = product || dbProduct!;
  return buildProductMetadata({
    name: source.name,
    slug: source.slug,
    category: source.category,
    description: source.description,
    images: source.images,
    seoTitle: dbProduct?.seoTitle || source.seoTitle,
    seoDescription: dbProduct?.seoDescription || source.seoDescription,
    canonicalUrl: dbProduct?.canonicalUrl,
    robots: dbProduct?.robots,
    ogTitle: dbProduct?.ogTitle,
    ogDescription: dbProduct?.ogDescription,
    ogImage: dbProduct?.ogImage,
    focusKeyword: dbProduct?.focusKeyword,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getShopifyProductBySlug(slug);
  if (!product) notFound();

  const settings = getSiteSettings();
  const allProducts = await getShopifyProducts();
  const sameCategory = allProducts.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const additional =
    sameCategory.length < 3
      ? allProducts.filter(
          (p) => p.id !== product.id && p.categorySlug !== product.categorySlug && p.isFeatured
        )
      : [];
  const relatedProducts = [...sameCategory, ...additional].slice(0, 3);

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: (product.images || []).map((img) =>
      img.startsWith("http") ? img : `https://bhayaindia.com${img}`
    ),
    brand: {
      "@type": "Brand",
      name: "BHAYA INDIA",
    },
  };

  if (product.price !== null && product.price > 0) {
    productJsonLd.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://bhayaindia.com/products/${product.slug}`,
      seller: {
        "@type": "Organization",
        name: "BHAYA INDIA",
      },
    };
  }

  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    ...(product.categorySlug
      ? [{ name: product.category, url: `/products?category=${product.categorySlug}` }]
      : []),
    { name: product.name, url: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <Header />
      <main className={styles.main}>
        <ProductDetailView
          product={product}
          whatsappNumber={settings.whatsapp}
          phone={settings.phone}
          relatedProducts={relatedProducts}
        />
        <CredibilityStrip />
      </main>
      <Footer />
    </>
  );
}
