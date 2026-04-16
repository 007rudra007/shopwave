"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b" style={{
      background: "rgba(13,17,23,0.92)",
      backdropFilter: "blur(18px)",
      borderColor: "rgba(201,209,217,0.08)"
    }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: "#c9d1d9" }}>
          <span style={{
            background: "linear-gradient(135deg,#7b8cde,#c0c0c0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>ShopWave</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Products", "Categories", "Deals"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`}
              className="text-sm font-medium transition-colors hover:opacity-100"
              style={{ color: "#8b949e" }}>
              {item}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/search" className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm"
            style={{ background: "rgba(255,255,255,0.05)", color: "#8b949e", border: "1px solid rgba(201,209,217,0.08)" }}>
            🔍 Search
          </Link>
          <Link href="/cart" className="relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }}>
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center"
                style={{ background: "#ef4444", color: "#fff" }}>
                {totalItems}
              </span>
            )}
          </Link>
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" style={{ color: "#8b949e" }} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-3"
          style={{ borderColor: "rgba(201,209,217,0.08)", background: "#0d1117" }}>
          {["Products", "Categories", "Deals", "Search"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`}
              className="text-sm font-medium py-2"
              style={{ color: "#8b949e" }}
              onClick={() => setMenuOpen(false)}>
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
