"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold mb-3" style={{ color: "#c9d1d9" }}>Your cart is empty</h1>
        <p className="mb-8" style={{ color: "#8b949e" }}>Looks like you haven&apos;t added anything yet.</p>
        <Link href="/products" className="inline-block px-8 py-3.5 rounded-xl font-semibold"
          style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }}>
          Browse Products →
        </Link>
      </div>
    );
  }

  const shipping = totalPrice > 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.18);
  const total = totalPrice + shipping + tax;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold" style={{ color: "#c9d1d9" }}>Your Cart ({items.length} items)</h1>
        <button onClick={clearCart} className="text-sm" style={{ color: "#8b949e" }}>Clear all</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map(item => (
            <div key={item.id} className="flex gap-4 p-4 rounded-2xl"
              style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
              <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link href={`/products/${item.id}`} className="font-semibold hover:opacity-80" style={{ color: "#c9d1d9" }}>
                    {item.name}
                  </Link>
                  <p className="text-xs mt-0.5" style={{ color: "#8b949e" }}>{item.category}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-bold transition-opacity hover:opacity-80"
                      style={{ background: "#1c2333", color: "#c9d1d9" }}>−</button>
                    <span className="w-6 text-center text-sm font-medium" style={{ color: "#c9d1d9" }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-bold transition-opacity hover:opacity-80"
                      style={{ background: "#1c2333", color: "#c9d1d9" }}>+</button>
                  </div>
                  <div className="text-right">
                    <div className="font-bold" style={{ color: "#c9d1d9" }}>₹{(item.price * item.quantity).toLocaleString()}</div>
                    <button onClick={() => removeFromCart(item.id)} className="text-xs mt-0.5 hover:opacity-80" style={{ color: "#ef4444" }}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl p-6 flex flex-col gap-4"
            style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
            <h2 className="font-bold text-lg" style={{ color: "#c9d1d9" }}>Order Summary</h2>
            <div className="flex flex-col gap-3" style={{ color: "#8b949e", fontSize: "0.9rem" }}>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? "#10b981" : undefined }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{tax.toLocaleString()}</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-lg" style={{ borderColor: "rgba(201,209,217,0.08)", color: "#c9d1d9" }}>
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            {shipping === 0 && (
              <p className="text-xs text-center" style={{ color: "#10b981" }}>🎉 You qualify for free shipping!</p>
            )}
            <Link href="/checkout" className="block text-center w-full py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117", boxShadow: "0 0 20px rgba(123,140,222,0.25)" }}>
              Proceed to Checkout →
            </Link>
            <Link href="/products" className="block text-center w-full py-3 rounded-xl text-sm"
              style={{ color: "#8b949e" }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
