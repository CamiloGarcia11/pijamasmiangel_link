"use client";

import React from "react";

const tickerItems = [
  "RIB PREMIUM 100% SUAVE",
  "ENVÍOS A TODO EL PAÍS",
  "PRECIOS MAYORISTAS & DETAL",
  "TALLAS U • S • M • L",
  "CONFECCIÓN COLOMBIANA",
  "ATENCIÓN DIRECTA POR WHATSAPP",
];

export default function TickerBar() {
  return (
    <div className="w-full bg-[#5B6A54] text-white py-2 overflow-hidden select-none">
      <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite]">
        {[...tickerItems, ...tickerItems].map((item, idx) => (
          <span
            key={idx}
            className="mx-5 text-[10.5px] font-sans font-semibold tracking-[0.2em] uppercase flex items-center gap-2.5"
          >
            <span className="text-[#FDE2E8]/80">✦</span>
            <span className="text-white font-bold">{item}</span>
            <span className="text-[#FDE2E8]/80">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
