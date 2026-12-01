"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  Clock,
  Sparkles,
  QrCode,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toggleSound, isSoundEnabled } from "@/lib/sound";

export default function DesktopShowcase() {
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSoundOn(isSoundEnabled());
    }
  }, []);

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
  };

  return (
    <aside className="w-full flex flex-col gap-4 select-none sticky top-6">
      {/* Brand Hero Showcase Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full rounded-3xl bg-white/95 backdrop-blur-md border border-brand-charcoal/10 p-5 shadow-soft-card relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-charcoal text-white text-[10px] font-sans font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-brand-pink fill-brand-pink" />
            <span>Experiencia Desktop Exclusiva</span>
          </div>

          {/* Sound FX Toggle Pill */}
          <button
            onClick={handleSoundToggle}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cream hover:bg-brand-pink/50 text-brand-charcoal text-xs font-sans font-bold border border-brand-charcoal/15 transition-colors"
            title={soundOn ? "Silenciar efectos sonoros" : "Activar efectos sonoros"}
          >
            {soundOn ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-brand-charcoal" />
                <span className="text-[10px] tracking-wider uppercase">Audio ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-brand-charcoal/45" />
                <span className="text-[10px] tracking-wider uppercase text-brand-charcoal/55">
                  Audio OFF
                </span>
              </>
            )}
          </button>
        </div>

        {/* Central Brand Identity Presentation */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-brand-charcoal/10">
          <div className="relative w-[72px] h-[72px] rounded-2xl overflow-hidden border border-brand-charcoal/15 shadow-sm bg-white shrink-0 p-1">
            <Image
              src="/logo-prominent.webp"
              alt="Logo Pijamas Mi Ángel PR"
              fill
              sizes="72px"
              className="object-contain p-1"
              priority
            />
          </div>

          <div className="min-w-0">
            <h2 className="font-cutie font-bold text-xl text-brand-charcoal leading-tight tracking-tight">
              Pijamas Mi Ángel
            </h2>
            <p className="font-sans text-xs text-brand-charcoal/65 font-semibold mt-0.5">
              Confección & Venta Mayorista • Colombia
            </p>
            <div className="inline-flex items-center gap-1.5 mt-1.5 text-[11px] font-sans font-bold text-brand-foliage">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Canales Oficiales Activos</span>
            </div>
          </div>
        </div>

        {/* Product Lines Showcase Pills */}
        <div className="mb-4">
          <p className="font-sans text-[10.5px] font-bold uppercase tracking-widest text-brand-charcoal/45 mb-2.5">
            Colección Sweet Dreams
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "Tela Rib Premium", icon: "🌿" },
              { name: "Talla U • S • M • L", icon: "✨" },
              { name: "Precios Mayoristas", icon: "🏷️" },
              { name: "Confección Propia", icon: "🧵" },
            ].map((cat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-cream/80 border border-brand-charcoal/10 text-brand-charcoal text-xs font-sans font-bold"
              >
                <span className="text-sm">{cat.icon}</span>
                <span className="truncate">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Value Badges Grid */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="p-2.5 rounded-2xl bg-brand-pinkSoft/45 border border-brand-charcoal/10 text-center">
            <ShieldCheck className="w-4 h-4 text-brand-foliage mx-auto mb-1" />
            <p className="text-[10.5px] font-sans font-extrabold text-brand-charcoal uppercase tracking-wide">
              Rib Premium
            </p>
            <p className="text-[10px] text-brand-charcoal/60 font-medium leading-tight mt-0.5">
              Alta Calidad
            </p>
          </div>

          <div className="p-2.5 rounded-2xl bg-brand-pinkSoft/45 border border-brand-charcoal/10 text-center">
            <Truck className="w-4 h-4 text-brand-foliage mx-auto mb-1" />
            <p className="text-[10.5px] font-sans font-extrabold text-brand-charcoal uppercase tracking-wide">
              Envíos Seguros
            </p>
            <p className="text-[10px] text-brand-charcoal/60 font-medium leading-tight mt-0.5">
              Toda Colombia
            </p>
          </div>

          <div className="p-2.5 rounded-2xl bg-brand-pinkSoft/45 border border-brand-charcoal/10 text-center">
            <Clock className="w-4 h-4 text-brand-foliage mx-auto mb-1" />
            <p className="text-[10.5px] font-sans font-extrabold text-brand-charcoal uppercase tracking-wide">
              Atención Ágil
            </p>
            <p className="text-[10px] text-brand-charcoal/60 font-medium leading-tight mt-0.5">
              Vía WhatsApp
            </p>
          </div>
        </div>
      </motion.div>

      {/* QR Code Quick Mobile Handoff Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="w-full rounded-3xl bg-white/95 backdrop-blur-md border border-brand-charcoal/10 p-4 shadow-soft-card flex items-center gap-4"
      >
        <div className="relative w-24 h-24 bg-white p-2 rounded-2xl border border-brand-charcoal/15 flex items-center justify-center shrink-0">
          {/* Visual SVG QR representation */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-brand-charcoal"
            fill="currentColor"
          >
            <rect x="10" y="10" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
            <rect x="16" y="16" width="12" height="12" rx="1.5" />
            <rect x="66" y="10" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
            <rect x="72" y="16" width="12" height="12" rx="1.5" />
            <rect x="10" y="66" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
            <rect x="16" y="72" width="12" height="12" rx="1.5" />
            <rect x="42" y="12" width="5" height="10" />
            <rect x="52" y="15" width="6" height="5" />
            <rect x="42" y="26" width="10" height="5" />
            <rect x="12" y="42" width="8" height="5" />
            <rect x="25" y="45" width="6" height="8" />
            <rect x="36" y="38" width="5" height="12" />
            <rect x="48" y="45" width="14" height="6" />
            <rect x="68" y="40" width="8" height="6" />
            <rect x="80" y="45" width="10" height="8" />
            <rect x="45" y="60" width="8" height="8" />
            <rect x="60" y="62" width="10" height="5" />
            <rect x="75" y="60" width="6" height="12" />
            <rect x="40" y="78" width="12" height="6" />
            <rect x="60" y="75" width="8" height="10" />
            <rect x="75" y="80" width="12" height="6" />
          </svg>

          {/* Mini logo inside QR center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-white border border-brand-charcoal/20 overflow-hidden flex items-center justify-center shadow-xs p-0.5">
              <Image
                src="/logo.png"
                alt="Logo Pijamas Mi Ángel"
                width={18}
                height={18}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1 text-brand-foliage font-sans text-[10px] font-bold uppercase tracking-wider">
            <QrCode className="w-3.5 h-3.5 text-brand-charcoal" />
            <span>Escanear con tu Celular</span>
          </div>
          <h4 className="font-cutie font-bold text-sm text-brand-charcoal leading-snug">
            Lleva nuestros enlaces a tu móvil
          </h4>
          <p className="font-sans text-[11px] text-brand-charcoal/65 mt-1 leading-relaxed">
            Apunta la cámara de tu smartphone para abrir al instante y chatear por WhatsApp directo.
          </p>
        </div>
      </motion.div>
    </aside>
  );
}
