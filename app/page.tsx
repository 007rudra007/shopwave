import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = PRODUCTS.filter(p => p.badge === "Hot" || p.badge === "New").slice(0, 4);
  const deals = PRODUCTS.filter(p => p.originalPrice).slice(0, 3);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden" style={{ background: "#0d1117", minHeight: "520px" }}>
        {/* Grid BG */}
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(rgba(123,140,222,0.04) 1px, transparent 1px), linear-gradient(90deg,rgba(192,192,192,0.03) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)"
        }} />
        {/* Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full" style={{ background: "radial-gradient(circle,rgba(123,140,222,0.12),transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full" style={{ background: "radial-gradient(circle,rgba(192,192,192,0.07),transparent 70%)", filter: "blur(80px)" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(123,140,222,0.1)", border: "1px solid rgba(123,140,222,0.25)", color: "#9badea" }}>
            🔥 Flash Sale — Up to 40% off today only
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{
            background: "linear-gradient(135deg,#c9d1d9 0%,#7b8cde 50%,#c0c0c0 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-2px"
          }}>
            Shop Smarter.<br />Live Better.
          </h1>
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "#8b949e" }}>
            Premium products curated for modern life. Free delivery on orders above ₹999.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products" className="px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117", boxShadow: "0 0 24px rgba(123,140,222,0.3)" }}>
              Shop Now →
            </Link>
            <Link href="/deals" className="px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
              style={{ background: "rgba(255,255,255,0.06)", color: "#c9d1d9", border: "1px solid rgba(201,209,217,0.1)" }}>
              View Deals
            </Link>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-12 mt-16 pt-12 border-t" style={{ borderColor: "rgba(201,209,217,0.06)" }}>
            {[["10K+", "Products"], ["50K+", "Happy Customers"], ["Free", "Returns"], ["24/7", "Support"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold" style={{
                  background: "linear-gradient(135deg,#7b8cde,#c0c0c0)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                }}>{num}</div>
                <div className="text-xs mt-1" style={{ color: "#8b949e" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8" style={{ color: "#c9d1d9" }}>Browse Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { name: "Electronics", icon: "💻" },
            { name: "Clothing",    icon: "👕" },
            { name: "Books",       icon: "📚" },
            { name: "Home",        icon: "🏠" },
            { name: "Sports",      icon: "⚡" },
          ].map(cat => (
            <Link key={cat.name} href={`/products?category=${cat.name}`}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl text-center transition-all hover:-translate-y-1 group"
              style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-sm font-medium" style={{ color: "#8b949e" }}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURED ===== */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold" style={{ color: "#c9d1d9" }}>Featured Products</h2>
          <Link href="/products" className="text-sm font-medium" style={{ color: "#7b8cde" }}>View all →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ===== DEALS BANNER ===== */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-3xl p-10 relative overflow-hidden" style={{
          background: "linear-gradient(135deg,rgba(123,140,222,0.12),rgba(22,27,34,0.8))",
          border: "1px solid rgba(123,140,222,0.2)"
        }}>
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full" style={{ background: "radial-gradient(circle,rgba(123,140,222,0.15),transparent 70%)", filter: "blur(60px)" }} />
          <div className="relative">
            <span className="text-4xl">⚡</span>
            <h2 className="text-3xl font-bold mt-3" style={{ color: "#c9d1d9" }}>Flash Deals</h2>
            <p className="mt-2 mb-6" style={{ color: "#8b949e" }}>Limited time offers — grab them before they&apos;re gone.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {deals.map(p => (
                <Link key={p.id} href={`/products/${p.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all hover:-translate-y-0.5"
                  style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(201,209,217,0.08)" }}>
                  <div className="text-2xl">{p.category === "Electronics" ? "💻" : p.category === "Clothing" ? "👕" : "🏠"}</div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "#c9d1d9" }}>{p.name}</div>
                    <div className="flex gap-2 items-center mt-1">
                      <span className="text-sm font-bold" style={{ color: "#7b8cde" }}>₹{p.price.toLocaleString()}</span>
                      <span className="text-xs line-through" style={{ color: "#8b949e" }}>₹{p.originalPrice?.toLocaleString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
