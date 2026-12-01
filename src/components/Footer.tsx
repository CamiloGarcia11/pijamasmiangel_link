"use client";

import React from "react";
import { MessageCircle, Sparkles, Heart } from "lucide-react";
import { playTapSound } from "@/lib/sound";

export default function Footer() {
  const handleLinkClick = () => {
    playTapSound();
  };

  return (
    <footer className="w-full max-w-md mx-auto pt-4 pb-10 px-4 text-center select-none">
      {/* Social quick pills */}
      <div className="flex items-center justify-center gap-2.5 mb-4">
        <a
          href="https://wa.me/message/RLFHV672HSZ3D1"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkClick}
          className="p-2.5 rounded-full bg-white border border-brand-charcoal/12 text-brand-charcoal/75 shadow-[0_1px_4px_rgba(30,30,30,0.05)] hover:bg-brand-foliage hover:text-white hover:border-brand-foliage transition-all hover:-translate-y-0.5"
          aria-label="WhatsApp Directo"
        >
          <MessageCircle className="w-4 h-4" />
        </a>

        <a
          href="https://www.tiktok.com/@pijamas_miangelpr?_r=1&_t=ZS-9AdWdJrSCCj"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkClick}
          className="p-2.5 rounded-full bg-white border border-brand-charcoal/12 text-brand-charcoal/75 shadow-[0_1px_4px_rgba(30,30,30,0.05)] hover:bg-brand-charcoal hover:text-white hover:border-brand-charcoal transition-all hover:-translate-y-0.5"
          aria-label="TikTok Oficial"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.87-4.49V8.58a8.28 8.28 0 0 0 4.84 1.55v-3.44a4.85 4.85 0 0 1-.94 0z" />
          </svg>
        </a>

        <a
          href="https://whatsapp.com/channel/0029VbBnOwm1NCrQWyXHHl2E"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkClick}
          className="p-2.5 rounded-full bg-white border border-brand-charcoal/12 text-brand-charcoal/75 shadow-[0_1px_4px_rgba(30,30,30,0.05)] hover:bg-brand-charcoal hover:text-white hover:border-brand-charcoal transition-all hover:-translate-y-0.5"
          aria-label="Canal VIP WhatsApp"
        >
          <Sparkles className="w-4 h-4" />
        </a>
      </div>

      {/* Brand Rights */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] font-sans uppercase font-bold tracking-widest text-brand-charcoal/70 mb-1">
        <span>Confección & Amor</span>
        <Heart className="w-3 h-3 text-brand-foliage fill-brand-foliage inline-block" />
        <span>Pijamas Mi Ángel PR</span>
      </div>

      <p className="font-sans text-[10.5px] uppercase tracking-wider text-brand-charcoal/45 font-semibold mb-4">
        © {new Date().getFullYear()} Todos los derechos reservados. Colombia 🇨🇴
      </p>

      {/* VisionWeb Agency Signature Badge */}
      <div className="pt-3 border-t border-brand-charcoal/10 flex flex-col items-center justify-center gap-1.5">
        <span className="text-[9px] font-sans font-bold uppercase tracking-[0.22em] text-brand-charcoal/45">
          Diseño & Desarrollo por
        </span>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-brand-charcoal/12 shadow-xs cursor-default">
          <span className="font-serif font-black text-xs tracking-wider text-brand-charcoal">
            VisionWeb
          </span>
          <span className="text-[8px] font-sans font-bold uppercase px-1.5 py-0.5 rounded bg-brand-pinkSoft text-brand-charcoal/80 tracking-wider">
            STUDIO
          </span>
        </div>
      </div>
    </footer>
  );
}
