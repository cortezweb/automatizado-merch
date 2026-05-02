"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

const paymentMethods = [
  { id: "card", label: "Tarjeta", icon: "💳" },
  { id: "apple", label: "Apple Pay", icon: "🍎" },
  { id: "google", label: "Google Pay", icon: "G" },
];

const orderItems = [
  { name: "Essential Black Tee", size: "M", price: "€49", emoji: "👕" },
];

export default function Checkout() {
  const [payMethod, setPayMethod] = useState("card");
  const [step, setStep] = useState<"form" | "success">("form");

  const subtotal = 49;
  const shipping = 4.95;
  const total = subtotal + shipping;

  if (step === "success") {
    return (
      <div
        style={{
          minHeight: "100dvh",
          background: "var(--color-bg)",
          maxWidth: "480px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <div
          className="glass glow-accent"
          style={{
            width: "100%",
            padding: "48px 32px",
            border: "1px solid rgba(204,255,0,0.30)",
          }}
        >
          <div style={{ fontSize: "64px", marginBottom: "24px" }}>✅</div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "var(--color-text)",
              marginBottom: "12px",
            }}
          >
            ¡Pedido Realizado!
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
              marginBottom: "32px",
            }}
          >
            Tu pedido ha sido confirmado. Recibirás un email con los detalles de
            tu envío en breve.
          </p>
          <Link href="/" style={{ textDecoration: "none", width: "100%", display: "block" }}>
            <button id="success-back-home" className="btn-primary" style={{ width: "100%" }}>
              Volver a la tienda
            </button>
          </Link>
        </div>
      </div>
    );
  }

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

      <div style={{ padding: "24px 20px 0" }}>
        <span className="label-caps" style={{ color: "var(--color-text-muted)" }}>
          Último paso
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
          Checkout
        </h1>
      </div>

      <div style={{ padding: "20px 20px 120px", display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Order Summary */}
        <div className="glass" style={{ padding: "20px" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Tu pedido
          </h3>
          {orderItems.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingBottom: "16px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  flexShrink: 0,
                }}
              >
                {item.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--color-text)",
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    color: "var(--color-text-muted)",
                    marginTop: "2px",
                  }}
                >
                  Talla: {item.size}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--color-accent)",
                }}
              >
                {item.price}
              </div>
            </div>
          ))}
          {/* Totals */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { label: "Subtotal", value: `€${subtotal.toFixed(2)}` },
              { label: "Envío", value: `€${shipping.toFixed(2)}` },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "var(--color-text-muted)" }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "var(--color-text)" }}>
                  {row.value}
                </span>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingTop: "12px",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                marginTop: "4px",
              }}
            >
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "var(--color-text)",
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "var(--color-accent)",
                }}
              >
                €{total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="glass" style={{ padding: "20px" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Contacto &amp; Envío
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input id="checkout-email" className="input-field" type="email" placeholder="Email" />
            <input id="checkout-name" className="input-field" type="text" placeholder="Nombre completo" />
            <input id="checkout-address" className="input-field" type="text" placeholder="Dirección" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <input id="checkout-city" className="input-field" type="text" placeholder="Ciudad" />
              <input id="checkout-zip" className="input-field" type="text" placeholder="CP" />
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="glass" style={{ padding: "20px" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Método de Pago
          </h3>
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            {paymentMethods.map((method) => {
              const active = payMethod === method.id;
              return (
                <button
                  key={method.id}
                  id={`pay-method-${method.id}`}
                  onClick={() => setPayMethod(method.id)}
                  style={{
                    flex: 1,
                    padding: "12px 8px",
                    borderRadius: "12px",
                    border: active
                      ? "1px solid var(--color-accent)"
                      : "1px solid rgba(255,255,255,0.10)",
                    background: active ? "rgba(204,255,0,0.08)" : "rgba(255,255,255,0.02)",
                    color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ fontSize: "20px" }}>{method.icon}</span>
                  <span
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {method.label}
                  </span>
                </button>
              );
            })}
          </div>

          {payMethod === "card" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input id="checkout-card-number" className="input-field" type="text" placeholder="Número de tarjeta" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <input id="checkout-card-expiry" className="input-field" type="text" placeholder="MM / YY" />
                <input id="checkout-card-cvc" className="input-field" type="text" placeholder="CVC" />
              </div>
            </div>
          )}

          {payMethod !== "card" && (
            <div
              style={{
                textAlign: "center",
                padding: "20px",
                color: "var(--color-text-muted)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
              }}
            >
              Serás redirigido a {payMethod === "apple" ? "Apple Pay" : "Google Pay"} para completar el pago.
            </div>
          )}
        </div>

        {/* CTA Pay Now */}
        <button
          id="checkout-pay-now"
          className="btn-primary glow-accent"
          onClick={() => setStep("success")}
          style={{ width: "100%", fontSize: "15px", padding: "18px 28px" }}
        >
          Pagar Ahora — €{total.toFixed(2)}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        </button>

        <p
          style={{
            textAlign: "center",
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            color: "var(--color-outline)",
            lineHeight: 1.6,
          }}
        >
          🔒 Pago seguro · SSL encriptado · Devolucion 30 días
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
