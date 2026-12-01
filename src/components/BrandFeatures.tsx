"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Truck, Sparkles, Scissors, ChevronDown } from "lucide-react";
import { playTapSound } from "@/lib/sound";

export default function BrandFeatures() {
  const [isExpanded, setIsExpanded] = useState(false);

  const features = [
    {
      icon: <Sparkles className="w-4 h-4 text-brand-foliage" />,
      title: "Tela Rib Premium",
      desc: "Textura acanalada ultra suave, elástica y fresca que conserva su forma y color lavado tras lavado.",
    },
    {
      icon: <Scissors className="w-4 h-4 text-brand-foliage" />,
      title: "Tallas U & S • M • L",
      desc: "Diseños pensados para brindar ajuste perfecto, máxima libertad de movimiento y horma hermosa.",
    },
    {
      icon: <Truck className="w-4 h-4 text-brand-foliage" />,
      title: "Envíos a Todo el País",
      desc: "Despachos rápidos y protegidos con número de guía a cualquier rincón de Colombia.",
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-brand-foliage" />,
      title: "Precios de Fábrica Mayoristas",
      desc: "Excelentes márgenes de ganancia para emprendedoras y boutiques desde 6 prendas.",
    },
  ];

  const handleToggle = () => {
    playTapSound();
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full select-none">
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-brand-charcoal/12 text-brand-charcoal shadow-[0_2px_10px_-2px_rgba(30,30,30,0.04)] hover:shadow-[0_6px_16px_-4px_rgba(30,30,30,0.08)] hover:border-brand-charcoal/25 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-brand-pinkSoft border border-brand-charcoal/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-brand-foliage" />
          </div>
          <span className="font-cutie text-sm font-bold tracking-tight text-brand-charcoal">
            ¿Por qué elegir nuestras pijamas?
          </span>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-7 h-7 rounded-full bg-brand-cream border border-brand-charcoal/10 flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-brand-charcoal/70" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2.5">
              {features.map((feat, index) => (
                <div
                  key={index}
                  className="p-3.5 rounded-2xl bg-white/95 border border-brand-charcoal/10 shadow-[0_2px_8px_-2px_rgba(30,30,30,0.04)]"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="p-1.5 rounded-lg bg-brand-pinkSoft/70 border border-brand-charcoal/10">
                      {feat.icon}
                    </div>
                    <h4 className="font-cutie text-xs font-bold text-brand-charcoal">
                      {feat.title}
                    </h4>
                  </div>
                  <p className="font-sans text-[11px] text-brand-charcoal/65 leading-relaxed font-medium">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
