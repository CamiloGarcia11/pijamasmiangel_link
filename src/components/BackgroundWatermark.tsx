"use client";

import React from "react";
import Image from "next/image";

export default function BackgroundWatermark() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Subtle brand pink & foliage radial ambient glows */}
      <div className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#FCE4EC]/70 via-[#FDE2E8]/35 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-gradient-to-tl from-[#5B6A54]/10 via-[#F8D7E3]/30 to-transparent blur-3xl" />

      {/* Subtle Brand Logo Watermark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[540px] lg:h-[540px] rounded-full overflow-hidden opacity-[0.035] filter grayscale contrast-125 blur-[1px]">
          <Image
            src="/logo-watermark.webp"
            alt="Watermark Pijamas Mi Ángel PR"
            fill
            sizes="(max-width: 768px) 280px, 540px"
            className="object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
