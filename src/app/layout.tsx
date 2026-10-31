import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pijamasmiangel.com"),
  authors: [{ name: "VisionWeb" }],
  creator: "VisionWeb",
  title: "Pijamas Mi Ángel PR | Catálogo Mayorista y Enlaces Oficiales",
  description:
    "Descubre nuestra colección exclusiva de pijamas Rib Premium, catálogo mayorista, atención directa por WhatsApp y canal VIP.",
  keywords: [
    "pijamas",
    "pijamas mayoristas",
    "rib premium",
    "pijamas mi angel",
    "colombia",
    "moda femenina",
    "talla u",
  ],
  openGraph: {
    title: "Pijamas Mi Ángel PR | Enlaces Oficiales",
    description: "Catálogo Mayorista • Rib Premium • Atención Inmediata",
    images: ["/logo.png"],
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FDF0F4",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Quicksand:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen selection:bg-brand-charcoal selection:text-white">
        {children}
      </body>
    </html>
  );
}
