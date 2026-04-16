// lib/products.ts — Mock product database (replace with Firebase/Mongo)
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
  inStock: boolean;
}

export const CATEGORIES = ["All", "Electronics", "Clothing", "Books", "Home", "Sports"];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "AirPods Pro Max",
    price: 24999,
    originalPrice: 29999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    rating: 4.8,
    reviews: 2341,
    badge: "Hot",
    description: "Premium noise-cancelling over-ear headphones with spatial audio and 20-hour battery life.",
    inStock: true,
  },
  {
    id: "2",
    name: "Minimal Mechanical Keyboard",
    price: 7499,
    originalPrice: 8999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80",
    rating: 4.6,
    reviews: 876,
    badge: "New",
    description: "75% compact mechanical keyboard with hot-swap switches and per-key RGB backlighting.",
    inStock: true,
  },
  {
    id: "3",
    name: "Urban Hoodie — Midnight",
    price: 2199,
    originalPrice: 3499,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80",
    rating: 4.5,
    reviews: 1203,
    badge: "Sale",
    description: "Heavyweight 400gsm cotton hoodie in midnight black. Oversized fit, kangaroo pocket.",
    inStock: true,
  },
  {
    id: "4",
    name: "The Pragmatic Programmer",
    price: 799,
    category: "Books",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
    rating: 4.9,
    reviews: 5427,
    description: "Classic software engineering book — a must-read for every developer.",
    inStock: true,
  },
  {
    id: "5",
    name: "Ergonomic Standing Desk",
    price: 18999,
    originalPrice: 24999,
    category: "Home",
    image: "https://images.unsplash.com/photo-1593640408182-31c228d715aa?w=400&q=80",
    rating: 4.7,
    reviews: 632,
    badge: "Hot",
    description: "Electric height-adjustable desk with memory presets, cable management, and bamboo top.",
    inStock: true,
  },
  {
    id: "6",
    name: "Yoga Mat Pro",
    price: 1299,
    originalPrice: 1799,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
    rating: 4.4,
    reviews: 914,
    description: "6mm non-slip TPE yoga mat with alignment lines, carrying strap, and sweat-proof surface.",
    inStock: true,
  },
  {
    id: "7",
    name: "Mechanical Watch — Obsidian",
    price: 12499,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    rating: 4.8,
    reviews: 321,
    badge: "New",
    description: "Automatic movement, 42mm case, sapphire crystal glass, 100m water resistance.",
    inStock: true,
  },
  {
    id: "8",
    name: "Smart LED Desk Lamp",
    price: 2999,
    originalPrice: 3999,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    rating: 4.3,
    reviews: 487,
    description: "10-level brightness, 4 color modes, USB-C charging port, touch controls.",
    inStock: false,
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: string) {
  if (category === "All") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
