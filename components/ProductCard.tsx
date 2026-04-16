"use client";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

const BADGE_COLORS: Record<string, string> = {
  Hot:  "#ef4444",
  New:  "#10b981",
  Sale: "#f59e0b",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="group rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "#161b22",
        border: "1px solid rgba(201,209,217,0.08)",
        boxShadow: "0 0 0 transparent",
      }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 28px rgba(123,140,222,0.18), 0 16px 48px rgba(0,0,0,0.4)")}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 0 transparent")}
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative overflow-hidden block" style={{ height: "220px" }}>
        <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: BADGE_COLORS[product.badge] || "#7b8cde" }}>
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold"
            style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}>
            -{discount}%
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.6)" }}>
            <span className="font-semibold text-sm" style={{ color: "#8b949e" }}>Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ background: "rgba(123,140,222,0.1)", color: "#9badea" }}>
            {product.category}
          </span>
          <Link href={`/products/${product.id}`}>
            <h3 className="mt-2 font-semibold text-sm leading-snug line-clamp-2 hover:opacity-80 transition-opacity"
              style={{ color: "#c9d1d9" }}>
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <span key={s} className="text-xs" style={{ color: s <= Math.round(product.rating) ? "#f59e0b" : "#374151" }}>★</span>
            ))}
          </div>
          <span className="text-xs" style={{ color: "#8b949e" }}>{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-bold text-lg" style={{ color: "#c9d1d9" }}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="ml-2 text-xs line-through" style={{ color: "#8b949e" }}>₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            onClick={() => product.inStock && addToCart(product)}
            disabled={!product.inStock}
            className="px-4 py-2 rounded-lg text-xs font-semibold transition-all"
            style={product.inStock ? {
              background: "linear-gradient(135deg,#7b8cde,#9badea)",
              color: "#0d1117",
            } : {
              background: "rgba(255,255,255,0.05)",
              color: "#8b949e",
              cursor: "not-allowed",
            }}
          >
            {product.inStock ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  );
}
