"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { playTapSound } from "@/lib/sound";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    playTapSound();
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end pointer-events-auto select-none">
      <motion.a
        href="https://wa.me/message/RLFHV672HSZ3D1"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="w-13 h-13 sm:w-14 sm:h-14 p-3 rounded-full bg-[#25D366] border border-white/25 flex items-center justify-center text-white shadow-[0_6px_20px_rgba(37,211,102,0.35)] hover:shadow-[0_8px_26px_rgba(37,211,102,0.45)] transition-shadow"
        aria-label="Contactar por WhatsApp Directo"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-[#25D366]" />
      </motion.a>
    </div>
  );
}
