"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { playTapSound } from "@/lib/sound";
import {
  Sparkles,
  ShoppingBag,
  Video,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

export interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  badge?: string;
  highlight?: boolean;
  tags?: string[];
  iconType: "catalog" | "channel" | "whatsapp" | "tiktok";
  imagePreview?: string;
}

interface LinkCardProps {
  link: LinkItem;
  index: number;
}

export default function LinkCard({ link, index }: LinkCardProps) {
  const handleClick = () => {
    playTapSound();
  };

  const renderIcon = () => {
    const iconColor = link.highlight ? "text-white" : "text-brand-charcoal";
    switch (link.iconType) {
      case "catalog":
        return <ShoppingBag className={`w-[19px] h-[19px] ${iconColor}`} />;
      case "channel":
        return <Video className={`w-[19px] h-[19px] ${iconColor}`} />;
      case "whatsapp":
        return <MessageCircle className={`w-[19px] h-[19px] ${iconColor}`} />;
      case "tiktok":
        return (
          <svg
            className={`w-[19px] h-[19px] fill-current ${iconColor}`}
            viewBox="0 0 24 24"
          >
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.87-4.49V8.58a8.28 8.28 0 0 0 4.84 1.55v-3.44a4.85 4.85 0 0 1-.94 0z" />
          </svg>
        );
      default:
        return <Sparkles className={`w-[19px] h-[19px] ${iconColor}`} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.04 + index * 0.04,
        duration: 0.3,
        ease: "easeOut",
      }}
      className="w-full"
    >
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`group relative flex items-center justify-between w-full rounded-2xl px-4 py-3.5 border transition-all duration-200 ${
          link.highlight
            ? "bg-white border-brand-charcoal/25 shadow-[0_4px_16px_-4px_rgba(30,30,30,0.1)] hover:shadow-[0_8px_24px_-4px_rgba(30,30,30,0.14)] hover:border-brand-charcoal/40 hover:-translate-y-0.5 active:translate-y-0"
            : "bg-white/95 backdrop-blur-sm border-brand-charcoal/12 shadow-[0_2px_10px_-2px_rgba(30,30,30,0.04)] hover:shadow-[0_8px_20px_-4px_rgba(30,30,30,0.08)] hover:border-brand-charcoal/25 hover:bg-white hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          {/* Icon Container */}
          <div
            className={`flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-colors duration-200 ${
              link.highlight
                ? "bg-brand-foliage text-white shadow-sm"
                : "bg-brand-pinkSoft/70 border border-brand-charcoal/10 text-brand-charcoal group-hover:bg-brand-pink"
            }`}
          >
            {renderIcon()}
          </div>

          {/* Title, Inline Badge & Clean Subtitle */}
          <div className="text-left min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2
                className={`font-cutie text-[15px] leading-snug text-brand-charcoal transition-colors truncate ${
                  link.highlight ? "font-bold" : "font-semibold"
                }`}
              >
                {link.title}
              </h2>
              {link.badge && (
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider ${
                    link.highlight
                      ? "bg-brand-foliage text-white"
                      : "bg-brand-pinkSoft text-brand-charcoal border border-brand-charcoal/10"
                  }`}
                >
                  {link.badge}
                </span>
              )}
            </div>

            <p className="font-sans text-xs text-brand-charcoal/65 font-medium truncate mt-0.5">
              {link.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Subtle Thumbnail Preview & Chevron */}
        <div className="flex items-center gap-2.5 flex-shrink-0 ml-3">
          {link.imagePreview && (
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-brand-charcoal/10 shadow-xs hidden sm:block">
              <Image
                src={link.imagePreview}
                alt={link.title}
                fill
                sizes="40px"
                className="object-cover object-center"
              />
            </div>
          )}

          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5 ${
              link.highlight
                ? "bg-brand-foliage/10 text-brand-foliage group-hover:bg-brand-foliage group-hover:text-white"
                : "text-brand-charcoal/40 group-hover:text-brand-charcoal group-hover:bg-brand-pinkSoft/60"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </a>
    </motion.div>
  );
}
