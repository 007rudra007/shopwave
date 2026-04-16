"use client";
import { getProduct, PRODUCTS } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { use } from "react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProduct(id);
  if (!product) notFound();

  const { addToCart } = useCart();
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex gap-2 items-center text-sm mb-8" style={{ color: "#8b949e" }}>
        <Link href="/" className="hover:opacity-80">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:opacity-80">Products</Link>
        <span>/</span>
        <span style={{ color: "#c9d1d9" }}>{product.name}</span>
      </div>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Image */}
        <div className="relative rounded-2xl overflow-hidden" style={{ height: "420px", background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
          <Image src={product.image} alt={product.name} fill className="object-cover" />
          {discount && (
            <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-bold"
              style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}>
              -{discount}% OFF
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center gap-5">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: "rgba(123,140,222,0.1)", color: "#9badea" }}>
              {product.category}
            </span>
            <h1 className="text-3xl font-bold mt-3 leading-tight" style={{ color: "#c9d1d9" }}>{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(s => (
                <span key={s} style={{ color: s <= Math.round(product.rating) ? "#f59e0b" : "#374151" }}>★</span>
              ))}
            </div>
            <span className="text-sm" style={{ color: "#8b949e" }}>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold" style={{ color: "#c9d1d9" }}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xl line-through" style={{ color: "#8b949e" }}>₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          <p style={{ color: "#8b949e", lineHeight: "1.7" }}>{product.description}</p>

          {/* Stock */}
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full" style={{ background: product.inStock ? "#10b981" : "#ef4444" }} />
            <span style={{ color: product.inStock ? "#10b981" : "#ef4444" }}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <button
              onClick={() => product.inStock && addToCart(product)}
              disabled={!product.inStock}
              className="flex-1 py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5"
              style={product.inStock ? {
                background: "linear-gradient(135deg,#7b8cde,#9badea)",
                color: "#0d1117",
                boxShadow: "0 0 24px rgba(123,140,222,0.3)"
              } : {
                background: "rgba(255,255,255,0.05)",
                color: "#8b949e",
                cursor: "not-allowed"
              }}>
              {product.inStock ? "🛒 Add to Cart" : "Out of Stock"}
            </button>
            <Link href="/cart" className="px-6 py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5 text-center"
              style={{ background: "#161b22", color: "#c9d1d9", border: "1px solid rgba(201,209,217,0.1)" }}>
              View Cart
            </Link>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#c9d1d9" }}>Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
