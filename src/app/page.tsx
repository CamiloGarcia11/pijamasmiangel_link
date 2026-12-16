"use client";

import React, { useState } from "react";
import BackgroundWatermark from "@/components/BackgroundWatermark";
import HeaderProfile from "@/components/HeaderProfile";
import TickerBar from "@/components/TickerBar";
import DesktopShowcase from "@/components/DesktopShowcase";
import PhotoCarousel from "@/components/PhotoCarousel";
import LinkCard, { LinkItem } from "@/components/LinkCard";
import BrandFeatures from "@/components/BrandFeatures";
import Footer from "@/components/Footer";
import ShareModal from "@/components/ShareModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// Links ordered precisely:
// 1. Atención por WhatsApp
// 2. Canal VIP: Fotos y Videos
// 3. Catálogo Mayorista
// 4. TikTok Oficial
const LINKS_DATA: LinkItem[] = [
  {
    id: "whatsapp-directo",
    title: "Atención por WhatsApp 💬",
    subtitle: "Asesoría personalizada y pedidos al instante",
    url: "https://wa.me/message/RLFHV672HSZ3D1",
    badge: "ASESOR EN LÍNEA 🟢",
    highlight: true,
    tags: ["Respuesta Rápida", "Despachos"],
    iconType: "whatsapp",
    imagePreview: "/carousel/pijama-1.webp",
  },
  {
    id: "canal-vip",
    title: "Canal VIP: Fotos y Videos 💖🫶🏻",
    subtitle: "Lanzamientos exclusivos, prendas reales y novedades",
    url: "https://whatsapp.com/channel/0029VbBnOwm1NCrQWyXHHl2E",
    badge: "COMUNIDAD VIP ✨",
    highlight: false,
    tags: ["Contenido Diario", "Videos Reales"],
    iconType: "channel",
    imagePreview: "/carousel/pijama-2.webp",
  },
  {
    id: "catalogo-mayorista",
    title: "Catálogo Mayorista 💖",
    subtitle: "RIB PREMIUM • PRECIOS DIRECTOS DE FÁBRICA",
    url: "https://canva.link/8ckhdaeo0xmw1tn",
    badge: "MÁS VISITADO 🔥",
    highlight: false,
    tags: ["Rib Premium", "Talla U", "S • M • L"],
    iconType: "catalog",
    imagePreview: "/carousel/pijama-3.webp",
  },
  {
    id: "tiktok-oficial",
    title: "TikTok Oficial 🎵",
    subtitle: "@pijamas_miangelpr • Tendencias, tips y outfits",
    url: "https://www.tiktok.com/@pijamas_miangelpr?_r=1&_t=ZS-9AdWdJrSCCj",
    badge: "TRENDING 🚀",
    highlight: false,
    tags: ["@pijamas_miangelpr", "Tendencias"],
    iconType: "tiktok",
    imagePreview: "/carousel/pijama-1.webp",
  },
];

export default function Home() {
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <main className="relative min-h-screen min-h-[100dvh] bg-[#FDF0F4] overflow-x-hidden flex flex-col justify-between selection:bg-brand-charcoal selection:text-white">
      {/* Background with watermark logo and subtle ambient glows */}
      <BackgroundWatermark />

      <div className="relative z-10 w-full flex flex-col items-center flex-1">
        {/* Continuous Top Ticker Bar */}
        <div className="w-full">
          <TickerBar />
        </div>

        {/* Responsive Container: Dual-pane Desktop Layout & Focused Mobile View */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Desktop Hero Showcase (Visible on lg+ screens) */}
            <div className="hidden lg:block lg:col-span-5 sticky top-6">
              <DesktopShowcase />
            </div>

            {/* Right Column (Mobile: Full Width / Desktop: Links Hub) */}
            <div className="w-full lg:col-span-7 flex flex-col items-center">
              {/* Profile Header */}
              <div className="w-full max-w-md mx-auto">
                <HeaderProfile onOpenShare={() => setShareOpen(true)} />
              </div>

              {/* Photo Carousel & Official Links List */}
              <div className="w-full max-w-md mx-auto pt-2 flex flex-col gap-3">
                <div className="mb-1.5">
                  <PhotoCarousel />
                </div>

                {LINKS_DATA.map((link, idx) => (
                  <LinkCard key={link.id} link={link} index={idx} />
                ))}

                {/* Fabric & Brand Features Accordion */}
                <div className="pt-1.5">
                  <BrandFeatures />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Footer */}
      <div className="relative z-10 w-full mt-4">
        <Footer />
      </div>

      {/* Floating Action WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Share Profile Modal */}
      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} />
    </main>
  );
}
