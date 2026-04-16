"use client";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<"address" | "payment" | "success">("address");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "" });
  const [payment, setPayment] = useState("upi");
  const [loading, setLoading] = useState(false);

  const shipping = totalPrice > 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.18);
  const total = totalPrice + shipping + tax;

  const handleOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
      clearCart();
    }, 2000);
  };

  if (step === "success") {
    return (
      <div className="max-w-lg mx-auto px-6 py-32 text-center">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-3" style={{ color: "#c9d1d9" }}>Order Confirmed!</h1>
        <p className="mb-2" style={{ color: "#8b949e" }}>Your order has been placed successfully.</p>
        <p className="text-sm mb-8" style={{ color: "#8b949e" }}>
          Estimated delivery: <strong style={{ color: "#10b981" }}>3–5 business days</strong>
        </p>
        <div className="p-4 rounded-xl mb-8 text-sm" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", color: "#10b981" }}>
          Order ID: <strong>SW-{Math.random().toString(36).slice(2,10).toUpperCase()}</strong>
        </div>
        <Link href="/" className="inline-block px-8 py-3.5 rounded-xl font-semibold"
          style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }}>
          Continue Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8" style={{ color: "#c9d1d9" }}>Checkout</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-4 mb-10">
        {[{ key: "address", label: "1. Address" }, { key: "payment", label: "2. Payment" }].map((s, i) => (
          <div key={s.key} className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold`}
              style={step === s.key
                ? { background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }
                : { background: "#161b22", color: "#8b949e", border: "1px solid rgba(201,209,217,0.08)" }}>
              {s.label}
            </div>
            {i === 0 && <span style={{ color: "#374151" }}>→</span>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === "address" && (
            <div className="rounded-2xl p-6 flex flex-col gap-5"
              style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
              <h2 className="font-bold text-lg" style={{ color: "#c9d1d9" }}>Delivery Address</h2>
              {[
                { key: "name",    label: "Full Name",    type: "text",  placeholder: "Rudra Trivedi" },
                { key: "email",   label: "Email",        type: "email", placeholder: "you@email.com" },
                { key: "phone",   label: "Phone",        type: "tel",   placeholder: "+91 98765 43210" },
                { key: "address", label: "Address",      type: "text",  placeholder: "Flat / Street / Building" },
                { key: "city",    label: "City",         type: "text",  placeholder: "Mumbai" },
                { key: "pincode", label: "PIN Code",     type: "text",  placeholder: "400050" },
              ].map(field => (
                <div key={field.key} className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#8b949e" }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    className="px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ background: "#1c2333", border: "1px solid rgba(201,209,217,0.1)", color: "#c9d1d9" }}
                  />
                </div>
              ))}
              <button
                onClick={() => setStep("payment")}
                disabled={!form.name || !form.email || !form.address}
                className="w-full py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === "payment" && (
            <div className="rounded-2xl p-6 flex flex-col gap-5"
              style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
              <h2 className="font-bold text-lg" style={{ color: "#c9d1d9" }}>Payment Method</h2>
              <div className="flex flex-col gap-3">
                {[
                  { key: "upi",  label: "UPI",           icon: "📱", desc: "Pay via GPay, PhonePe, Paytm" },
                  { key: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
                  { key: "cod",  label: "Cash on Delivery", icon: "💵", desc: "Pay when your order arrives" },
                ].map(opt => (
                  <button key={opt.key} onClick={() => setPayment(opt.key)}
                    className="flex items-center gap-4 p-4 rounded-xl text-left transition-all"
                    style={payment === opt.key
                      ? { border: "1px solid rgba(123,140,222,0.5)", background: "rgba(123,140,222,0.08)" }
                      : { border: "1px solid rgba(201,209,217,0.08)", background: "rgba(255,255,255,0.02)" }}>
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "#c9d1d9" }}>{opt.label}</div>
                      <div className="text-xs" style={{ color: "#8b949e" }}>{opt.desc}</div>
                    </div>
                    <div className="ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: payment === opt.key ? "#7b8cde" : "#374151" }}>
                      {payment === opt.key && <div className="w-2 h-2 rounded-full" style={{ background: "#7b8cde" }} />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep("address")} className="flex-1 py-4 rounded-xl font-semibold"
                  style={{ background: "#1c2333", color: "#c9d1d9", border: "1px solid rgba(201,209,217,0.08)" }}>
                  ← Back
                </button>
                <button onClick={handleOrder} disabled={loading}
                  className="flex-1 py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(135deg,#7b8cde,#9badea)", color: "#0d1117" }}>
                  {loading ? "Placing Order..." : `Place Order · ₹${total.toLocaleString()}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="self-start sticky top-24 rounded-2xl p-6"
          style={{ background: "#161b22", border: "1px solid rgba(201,209,217,0.08)" }}>
          <h2 className="font-bold text-lg mb-4" style={{ color: "#c9d1d9" }}>Order ({items.length} items)</h2>
          <div className="flex flex-col gap-3 mb-4 max-h-48 overflow-y-auto pr-1">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm gap-2">
                <span className="line-clamp-1 flex-1" style={{ color: "#8b949e" }}>{item.name} × {item.quantity}</span>
                <span style={{ color: "#c9d1d9", whiteSpace: "nowrap" }}>₹{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex flex-col gap-2 text-sm" style={{ borderColor: "rgba(201,209,217,0.06)", color: "#8b949e" }}>
            <div className="flex justify-between"><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span style={{ color: shipping === 0 ? "#10b981" : undefined }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
            <div className="flex justify-between"><span>GST (18%)</span><span>₹{tax.toLocaleString()}</span></div>
            <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t" style={{ borderColor: "rgba(201,209,217,0.06)", color: "#c9d1d9" }}>
              <span>Total</span><span>₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
