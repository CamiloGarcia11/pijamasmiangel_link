"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Share2, QrCode } from "lucide-react";
import Image from "next/image";
import { playTapSound } from "@/lib/sound";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const currentUrl =
        typeof window !== "undefined"
          ? window.location.href
          : "https://pijamasmiangel.com";
      await navigator.clipboard.writeText(currentUrl);
      playTapSound();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async () => {
    playTapSound();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Pijamas Mi Ángel PR",
          text: "¡Descubre la nueva colección Sweet Dreams de Pijamas Mi Ángel y catálogo mayorista! 💖",
          url: window.location.href,
        });
      } catch {
        // User cancelled or error
      }
    } else {
      handleCopy();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-charcoal/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-sm rounded-3xl bg-white border border-brand-charcoal/15 p-6 shadow-[0_20px_50px_-12px_rgba(30,30,30,0.2)] z-10 text-brand-charcoal"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Cerrar modal"
              className="absolute top-4 right-4 p-2 rounded-full text-brand-charcoal/60 hover:text-brand-charcoal hover:bg-brand-pinkSoft/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center mt-1 mb-5">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-pinkSoft border border-brand-charcoal/10 mb-3">
                <QrCode className="w-6 h-6 text-brand-charcoal" />
              </div>
              <h3 className="font-cutie text-xl font-bold tracking-tight">
                Compartir Perfil
              </h3>
              <p className="text-[11px] uppercase font-sans tracking-widest text-brand-charcoal/60 mt-1 font-bold">
                Pijamas Mi Ángel PR
              </p>
            </div>

            {/* QR Code Graphic Box */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-brand-pinkSoft/45 border border-brand-charcoal/10 mb-5">
              <div className="relative w-44 h-44 bg-white p-3 rounded-2xl border border-brand-charcoal/12 flex items-center justify-center shadow-xs">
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

                {/* Central mini logo emblem */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white border border-brand-charcoal/15 flex items-center justify-center shadow-sm overflow-hidden">
                    <Image
                      src="/logo.png"
                      alt="Logo Pijamas Mi Ángel"
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-sans uppercase font-bold tracking-wider text-brand-charcoal/65 mt-2.5">
                Escanea desde tu móvil 📱
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-charcoal text-white font-sans text-xs uppercase font-bold tracking-wider shadow-sm hover:bg-brand-charcoal/90 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>¡Enlace Copiado al Portapapeles!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar Enlace Directo</span>
                  </>
                )}
              </button>

              <button
                onClick={handleNativeShare}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-pinkSoft border border-brand-charcoal/15 text-brand-charcoal font-sans text-xs uppercase font-bold tracking-wider hover:bg-brand-pink transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Compartir en Redes</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
