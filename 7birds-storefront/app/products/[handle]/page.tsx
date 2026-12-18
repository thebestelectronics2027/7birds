import Image from "next/image";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/shopify";
import { AddToCart } from "@/components/product-detail-actions";

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = await getProduct(handle, "AE");
  if (!product) notFound();
  return <section className="product-detail section-pad">
    <div className="product-detail-image">{product.featuredImage && <Image src={product.featuredImage.url} alt={product.featuredImage.altText || product.title} fill priority sizes="(max-width: 800px) 100vw, 55vw" />}</div>
    <div className="product-detail-info"><p className="eyebrow">7BIRDS / {product.category.toUpperCase()}</p><h1>{product.title}</h1><p className="detail-price">{product.price.currencyCode} {Number(product.price.amount).toFixed(2)}</p><p className="detail-description">{product.description}</p><div className="detail-rule" /><p className="eyebrow">PRODUCT DETAILS</p><ul className="detail-list"><li>Designed for everyday versatility</li><li>Fit and fabric details confirmed per product</li><li>Care instructions supplied with the garment</li></ul><AddToCart product={product} /><p className="shipping-note">Shipping and returns information will be shown at checkout.</p></div>
  </section>;
}
