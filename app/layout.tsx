import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Automatizado Merch Store | Tech Lifestyle Apparel",
  description:
    "Premium tech lifestyle apparel and accessories from Automatizado. Upgrade your aesthetic with exclusive drops.",
  keywords: ["automatizado", "merch", "tech lifestyle", "apparel", "streetwear", "AI agency"],
  openGraph: {
    title: "Automatizado Merch Store",
    description: "Premium tech lifestyle apparel and accessories.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#121414",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
