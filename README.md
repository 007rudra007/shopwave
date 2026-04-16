# ShopWave 🌊 — Modern E-Commerce Platform

> **Task 2 Submission · Full Stack · Rudra Trivedi · Mithibai College**

A full-stack e-commerce web application built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**, featuring a Dark Core aesthetic, persistent shopping cart, and a complete shopping flow.

---

## 🖥️ Live Demo
**[shopwave-rudra.vercel.app](https://shopwave-rudra.vercel.app)** *(deploy to update)*

---

## ✨ Features

| Feature | Details |
|---|---|
| 🏠 **Homepage** | Hero section, category grid, featured products, flash deals banner |
| 🛍️ **Product Listing** | Search, category filter tabs, sort by price/rating |
| 📦 **Product Detail** | Image, rating, stock status, add to cart, related products |
| 🛒 **Cart** | Quantity controls, remove items, GST calculation, free shipping threshold |
| 🔄 **State Management** | React Context API — cart persists across all pages |
| 📱 **Responsive** | Mobile-first layout, hamburger nav on mobile |
| 🎨 **Dark Core UI** | `#0D1117` base, `#7B8CDE` accent, `#C9D1D9` text |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 15 (App Router), React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **State** | React Context API |
| **Data** | Mock JSON (swap with Firebase / MongoDB) |
| **Hosting** | Vercel |

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/007rudra007/shopwave.git
cd shopwave

# Install dependencies
npm install

# Run locally
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
shopwave/
├── app/
│   ├── page.tsx              # Homepage
│   ├── products/
│   │   ├── page.tsx          # Products listing
│   │   └── [id]/page.tsx     # Product detail
│   ├── cart/page.tsx         # Shopping cart
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.tsx            # Sticky nav with cart badge
│   ├── ProductCard.tsx       # Reusable product card
│   └── Footer.tsx            # Site footer
├── context/
│   └── CartContext.tsx       # Global cart state
└── lib/
    └── products.ts           # Product data layer
```

---

## 🔄 Version History

| Version | Description |
|---|---|
| `v1.0` | Initial scaffold — Next.js + Tailwind setup |
| `v1.1` | Core pages: Home, Products, Product Detail |
| `v1.2` | Cart system with Context API + order summary |
| `v1.3` | UI polish: Dark Core theme, animations, responsive mobile nav |

---

## 🔮 Roadmap (Future Versions)

- [ ] `v2.0` — Firebase Authentication (login/register)
- [ ] `v2.1` — Firestore database replacing mock data
- [ ] `v2.2` — Razorpay payment integration
- [ ] `v2.3` — Order history & user dashboard
- [ ] `v3.0` — Admin panel for product management

---

## 👤 Author

**Rudra Trivedi** · Mithibai College, Mumbai (CS '28)  
[GitHub](https://github.com/007rudra007) · [LinkedIn](https://linkedin.com/in/rudra-trivedi001)
