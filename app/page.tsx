"use client";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

const featuredProducts = [
  {
    id: 1,
    name: "Essential Black Tee",
    price: "€49",
    tag: "BESTSELLER",
    emoji: "👕",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)",
  },
  {
    id: 2,
    name: "Minimal Phone Case",
    price: "€29",
    tag: "NEW DROP",
    emoji: "📱",
    gradient: "linear-gradient(135deg, #131414 0%, #1f2020 100%)",
  },
  {
    id: 3,
    name: "Premium Pen",
    price: "€19",
    tag: "LIMITED",
    emoji: "🖊️",
    gradient: "linear-gradient(135deg, #0d0e0f 0%, #1b1c1c 100%)",
  },
];

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "var(--color-bg)",
        maxWidth: "480px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          padding: "40px 20px 32px",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-60px",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(204,255,0,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Hero card */}
        <div
          className="glass"
          style={{
            padding: "32px 24px",
            background:
              "linear-gradient(145deg, rgba(204,255,0,0.06) 0%, rgba(18,20,20,0.8) 50%, rgba(18,20,20,0.6) 100%)",
            border: "1px solid rgba(204,255,0,0.20)",
            minHeight: "320px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Neon line top */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "24px",
              right: "24px",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />

          <div>
            <span className="chip chip-accent" style={{ marginBottom: "20px" }}>
              SS · 2025
            </span>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "40px",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
                marginTop: "12px",
                marginBottom: "16px",
              }}
            >
              Upgrade Your{" "}
              <span style={{ color: "var(--color-accent)" }}>Tech</span>
              <br />
              Lifestyle.
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                marginBottom: "28px",
                maxWidth: "280px",
              }}
            >
              Premium merch designed for the builders, creators, and innovators
              of the AI generation.
            </p>
          </div>

          {/* CTA Hero */}
          <div style={{ display: "flex", gap: "12px" }}>
            <Link href="/catalogo" style={{ textDecoration: "none", flex: 1 }}>
              <button
                id="hero-cta-shop"
                className="btn-primary"
                style={{ width: "100%", fontSize: "13px", padding: "15px 20px" }}
              >
                Shop Collection
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </Link>
            <button
              id="hero-cta-drops"
              className="btn-secondary"
              style={{ flexShrink: 0, padding: "15px 18px" }}
            >
              Drops
            </button>
          </div>

          {/* Hero product visual */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "-20px",
              fontSize: "120px",
              opacity: 0.12,
              transform: "rotate(15deg)",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            👕
          </div>
        </div>
      </section>

      {/* Stats row */}
      <section
        style={{
          padding: "0 20px 32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "12px",
        }}
      >
        {[
          { value: "2.4K+", label: "Clientes" },
          { value: "48h", label: "Envío" },
          { value: "100%", label: "Premium" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass"
            style={{
              padding: "16px 12px",
              textAlign: "center",
              borderRadius: "16px",
            }}
          >
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "var(--color-accent)",
                lineHeight: 1,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                color: "var(--color-text-muted)",
                marginTop: "4px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Featured Drops */}
      <section style={{ padding: "0 0 120px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            marginBottom: "16px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "20px",
              fontWeight: 700,
              color: "var(--color-text)",
            }}
          >
            Featured Drops
          </h2>
          <Link
            href="/catalogo"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--color-accent)",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            VER TODO →
          </Link>
        </div>

        {/* Horizontal scroll */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            padding: "4px 20px 8px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="glass"
              style={{
                flexShrink: 0,
                width: "200px",
                scrollSnapAlign: "start",
                padding: "20px 16px",
                background: product.gradient,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Tag */}
              <span
                className="chip chip-accent"
                style={{ fontSize: "9px", marginBottom: "32px", display: "inline-flex" }}
              >
                {product.tag}
              </span>

              {/* Emoji product visual */}
              <div
                style={{
                  fontSize: "72px",
                  textAlign: "center",
                  marginBottom: "16px",
                  lineHeight: 1,
                }}
              >
                {product.emoji}
              </div>

              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--color-text)",
                  marginBottom: "4px",
                }}
              >
                {product.name}
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "var(--color-accent)",
                }}
              >
                {product.price}
              </div>

              {/* Add button */}
              <button
                id={`featured-add-${product.id}`}
                style={{
                  position: "absolute",
                  bottom: "16px",
                  right: "16px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "9999px",
                  background: "var(--color-accent)",
                  color: "#121414",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "20px",
                  lineHeight: 1,
                  transition: "transform 0.1s ease",
                }}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
