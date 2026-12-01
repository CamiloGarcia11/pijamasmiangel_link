"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Share2, CheckCircle, Truck } from "lucide-react";
import { playTapSound } from "@/lib/sound";

interface HeaderProfileProps {
  onOpenShare: () => void;
}

export default function HeaderProfile({ onOpenShare }: HeaderProfileProps) {
  const handleShareClick = () => {
    playTapSound();
    onOpenShare();
  };

  return (
    <header className="relative w-full flex flex-col items-center text-center pt-1 pb-3 px-4 select-none">
      {/* Top action bar: Share button */}
      <div className="w-full flex justify-end mb-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleShareClick}
          aria-label="Compartir perfil oficial"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-brand-charcoal/15 text-brand-charcoal text-[11px] font-sans font-bold uppercase tracking-wider shadow-[0_1px_4px_rgba(30,30,30,0.05)] hover:shadow-[0_3px_10px_rgba(30,30,30,0.08)] hover:border-brand-charcoal/30 hover:bg-white transition-all"
        >
          <Share2 className="w-3.5 h-3.5 text-brand-charcoal/70" />
          <span>Compartir</span>
        </motion.button>
      </div>

      {/* Profile Avatar: Clean, refined ring without cartoon borders */}
      <div className="relative mb-3.5">
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white ring-1 ring-brand-charcoal/15 shadow-[0_8px_24px_-6px_rgba(30,30,30,0.12)] p-1.5 flex items-center justify-center overflow-hidden"
        >
          <div className="relative w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center p-1">
            <Image
              src="/logo-prominent.webp"
              alt="Logo Pijamas Mi Ángel PR"
              fill
              sizes="(max-width: 768px) 112px, 128px"
              className="object-contain p-1"
              priority
            />
          </div>
        </motion.div>

        {/* Verified Badge */}
        <div
          className="absolute bottom-0.5 right-0.5 bg-brand-charcoal text-white p-1 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
          title="Marca Verificada"
        >
          <CheckCircle className="w-3.5 h-3.5 text-white fill-brand-charcoal" />
        </div>
      </div>

      {/* Collection Eyebrow, Title & Concise Subtitle */}
      <div className="flex items-center justify-center gap-2 mb-1">
        <span className="h-[1px] w-5 bg-brand-charcoal/20" />
        <span className="text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-brand-foliage">
          Colección Sweet Dreams
        </span>
        <span className="h-[1px] w-5 bg-brand-charcoal/20" />
      </div>

      <h1 className="font-cutie text-2xl sm:text-[30px] font-bold tracking-tight text-brand-charcoal leading-tight mb-1">
        Pijamas Mi Ángel
      </h1>

      <p className="font-sans text-xs sm:text-sm text-brand-charcoal/65 font-semibold tracking-wide mb-3">
        Confección & Venta Mayorista • Colombia 🇨🇴
      </p>

      {/* Clean, Subtle Spec Pills */}
      <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-sm">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 border border-brand-charcoal/12 text-[10px] font-sans font-bold tracking-wider uppercase text-brand-charcoal/85 shadow-xs">
          Rib Premium
        </span>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-pinkSoft/80 border border-brand-charcoal/12 text-[10px] font-sans font-bold tracking-wider uppercase text-brand-charcoal/85 shadow-xs">
          Talla U • S • M • L
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-foliage text-white text-[10px] font-sans font-bold tracking-wider uppercase shadow-xs">
          <Truck className="w-3 h-3" />
          <span>Envíos Nacionales</span>
        </span>
      </div>
    </header>
  );
}
