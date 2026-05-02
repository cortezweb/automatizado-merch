"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

const categories = ["All", "Apparel", "Accesorios", "Desk"];

const products = [
  { id: 1, name: "Essential Black Tee", price: "€49", category: "Apparel", emoji: "👕", tag: "BESTSELLER" },
  { id: 2, name: "Minimal Phone Case", price: "€29", category: "Accesorios", emoji: "📱", tag: "NEW" },
  { id: 3, name: "Premium Pen Set", price: "€19", category: "Desk", emoji: "🖊️", tag: "LIMITED" },
  { id: 4, name: "Hoodie Oversize", price: "€89", category: "Apparel", emoji: "🧥", tag: "NEW" },
  { id: 5, name: "Desk Mat XL", price: "€39", category: "Desk", emoji: "🖱️", tag: "" },
  { id: 6, name: "Tote Bag", price: "€24", category: "Accesorios", emoji: "👜", tag: "LIMITED" },
  { id: 7, name: "Cap Premium", price: "€34", category: "Accesorios", emoji: "🧢", tag: "" },
  { id: 8, name: "Long Sleeve Tee", price: "€59", category: "Apparel", emoji: "👔", tag: "" },
];

export default function Catalogo() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  const handleAdd = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "var(--color-bg)",
        maxWidth: "480px",
        margin: "0 auto",
      }}
    >
      <Navbar />

      {/* Page title */}
      <div style={{ padding: "24px 20px 0" }}>
        <span className="label-caps" style={{ color: "var(--color-text-muted)" }}>
          Automatizado Store
        </span>
        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "28px",
            fontWeight: 700,
            color: "var(--color-text)",
            marginTop: "4px",
            letterSpacing: "-0.01em",
          }}
        >
          Catálogo
        </h1>
      </div>

      {/* Category tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "20px 20px 0",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              id={`cat-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              style={{
                flexShrink: 0,
                padding: "8px 18px",
                borderRadius: "9999px",
                border: active ? "1px solid var(--color-accent)" : "1px solid rgba(255,255,255,0.12)",
                background: active ? "rgba(204,255,0,0.1)" : "transparent",
                color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sort + count */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px 12px",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "13px",
            color: "var(--color-text-muted)",
          }}
        >
          {filtered.length} productos
        </span>
        <select
          id="sort-select"
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "8px",
            color: "var(--color-text)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.06em",
            padding: "6px 12px",
            cursor: "pointer",
            textTransform: "uppercase",
            outline: "none",
          }}
        >
          <option value="newest" style={{ background: "#1f2020" }}>Newest</option>
          <option value="price-asc" style={{ background: "#1f2020" }}>Price ↑</option>
          <option value="price-desc" style={{ background: "#1f2020" }}>Price ↓</option>
        </select>
      </div>

      {/* Product grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
          padding: "0 20px 120px",
        }}
      >
        {filtered.map((product) => {
          const inCart = cart.includes(product.id);
          return (
            <div
              key={product.id}
              className="glass"
              style={{ padding: "16px", position: "relative", overflow: "hidden" }}
            >
              {/* Tag */}
              {product.tag && (
                <span
                  className="chip chip-accent"
                  style={{
                    fontSize: "8px",
                    marginBottom: "12px",
                    display: "inline-flex",
                    padding: "3px 8px",
                  }}
                >
                  {product.tag}
                </span>
              )}

              {/* Product visual */}
              <div
                style={{
                  fontSize: "56px",
                  textAlign: "center",
                  lineHeight: 1,
                  padding: "8px 0 12px",
                }}
              >
                {product.emoji}
              </div>

              {/* Name */}
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--color-text)",
                  marginBottom: "4px",
                  lineHeight: 1.3,
                }}
              >
                {product.name}
              </div>

              {/* Price + add button */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "8px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "var(--color-accent)",
                  }}
                >
                  {product.price}
                </span>
                <button
                  id={`add-product-${product.id}`}
                  onClick={() => handleAdd(product.id)}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "9999px",
                    background: inCart ? "rgba(204,255,0,0.2)" : "var(--color-accent)",
                    color: inCart ? "var(--color-accent)" : "#121414",
                    border: inCart ? "1px solid var(--color-accent)" : "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "18px",
                    lineHeight: 1,
                    transition: "all 0.15s ease",
                    flexShrink: 0,
                  }}
                >
                  {inCart ? "✓" : "+"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
