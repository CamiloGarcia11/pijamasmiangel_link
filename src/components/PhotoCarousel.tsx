"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  tag: string;
  title: string;
  subtitle: string;
  badgeEmoji: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    image: "/carousel/pijama-1.webp",
    tag: "CONJUNTO 2 PIEZAS",
    title: "Top Corto Manga Corta & Short",
    subtitle: "Estampado botánico pastel, lazo decorativo y terminaciones onduladas",
    badgeEmoji: "🌸",
  },
  {
    id: 2,
    image: "/carousel/pijama-2.webp",
    tag: "TELA RIB ACANALADA",
    title: "Detalle de Confección & Lazos",
    subtitle: "Estampado de corazones blancos y textura rib acanalada suave",
    badgeEmoji: "🧵",
  },
  {
    id: 3,
    image: "/carousel/pijama-3.webp",
    tag: "CONJUNTO 2 PIEZAS",
    title: "Camiseta Manga Corta & Short",
    subtitle: "Estampado de ositos pastel con lazo en cuello y pretina",
    badgeEmoji: "🧸",
  },
];

export default function PhotoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = SLIDES[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Refined Frame matching Link_encargos card aesthetic */}
      <div className="relative w-full h-[250px] sm:h-[280px] rounded-2xl bg-white border border-brand-charcoal/12 shadow-[0_4px_16px_-4px_rgba(30,30,30,0.08)] overflow-hidden group">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={currentSlide.image}
              alt={currentSlide.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover object-center"
            />

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/15 to-transparent pointer-events-none" />

            {/* Top Tag Badge */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-brand-charcoal/10 text-[10px] font-sans font-bold uppercase tracking-wider text-brand-charcoal shadow-xs">
                <span>{currentSlide.badgeEmoji}</span>
                <span>{currentSlide.tag}</span>
              </span>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-3.5 left-4 right-4 z-10 text-left">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-pink/90 text-[9.5px] font-sans font-bold uppercase tracking-wider text-brand-charcoal mb-1">
                <Sparkles className="w-2.5 h-2.5 text-brand-foliage" />
                <span>Prenda Real</span>
              </div>
              <h3 className="font-cutie text-base sm:text-lg font-bold text-white drop-shadow-sm leading-tight">
                {currentSlide.title}
              </h3>
              <p className="font-sans text-[11px] text-white/90 font-medium tracking-wide truncate">
                {currentSlide.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Foto anterior"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm border border-brand-charcoal/15 text-brand-charcoal flex items-center justify-center opacity-80 hover:opacity-100 shadow-xs transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Siguiente foto"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm border border-brand-charcoal/15 text-brand-charcoal flex items-center justify-center opacity-80 hover:opacity-100 shadow-xs transition-all"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Navigation Dots */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-brand-charcoal/45 backdrop-blur-md py-1 px-2 rounded-full">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              aria-label={`Ir a foto ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-4 bg-brand-pink"
                  : "w-1.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
