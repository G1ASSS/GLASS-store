"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ZoomIn, ZoomOut, X, ChevronLeft, ChevronRight } from "lucide-react";
import { getCategoryGradient } from "@/lib/category-gradients";

interface ImageGalleryProps {
  images: string[];
  alt: string;
  category?: string;
  badges?: React.ReactNode;
  actions?: React.ReactNode;
}

export function ImageGallery({
  images,
  alt,
  category,
  badges,
  actions,
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Use placeholder slots if images are empty
  const gallery = images.length > 0 ? images : ["/placeholder.jpg", "/placeholder.jpg", "/placeholder.jpg", "/placeholder.jpg"];
  const total = Math.min(gallery.length, 4);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isZoomed || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoomPosition({ x, y });
    },
    [isZoomed]
  );

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onClick={() => setIsZoomed(!isZoomed)}
        className={cn(
          "relative aspect-square overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-gradient-to-br",
          category ? getCategoryGradient(category) : "from-white/[0.04] to-transparent",
          isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
            style={
              isZoomed
                ? {
                    transform: "scale(2)",
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    transition: "transform-origin 0.1s ease",
                  }
                : undefined
            }
          >
            {gallery[activeIndex]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
              <video 
                src={gallery[activeIndex]} 
                className="h-full w-full object-cover" 
                controls 
                autoPlay 
                muted 
                playsInline 
              />
            ) : (
              <Image 
                src={gallery[activeIndex] === "/placeholder.jpg" ? "https://via.placeholder.com/600" : gallery[activeIndex]} 
                alt={`${alt} image ${activeIndex + 1}`} 
                fill 
                className="object-cover" 
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Zoom indicator */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-black/40 px-2 py-1 text-[9px] text-white/60 backdrop-blur-xl">
          {isZoomed ? <ZoomOut size={10} /> : <ZoomIn size={10} />}
          {isZoomed ? "Click to reset" : "Click to zoom"}
        </div>

        {/* Navigation arrows */}
        {total > 1 && !isZoomed && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white/60 backdrop-blur-xl transition-all hover:bg-black/60 hover:text-white"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1.5 text-white/60 backdrop-blur-xl transition-all hover:bg-black/60 hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Badges */}
        {badges && (
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {badges}
          </div>
        )}

        {/* Actions (wishlist, share) */}
        {actions}

        {/* Image counter */}
        {total > 1 && !isZoomed && (
          <div className="absolute bottom-3 right-3 rounded-lg bg-black/40 px-2 py-1 text-[9px] text-white/60 backdrop-blur-xl">
            {activeIndex + 1} / {total}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="flex gap-2">
          {gallery.slice(0, total).map((url, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveIndex(i);
                setIsZoomed(false);
              }}
              className={cn(
                "relative aspect-square flex-1 overflow-hidden rounded-xl border transition-all",
                i === activeIndex
                  ? "border-[#c8a97e]/40 ring-1 ring-[#c8a97e]/20"
                  : "border-[var(--g1-border)] hover:border-[var(--g1-border-hover)]"
              )}
            >
              <div className={cn("flex relative h-full w-full items-center justify-center bg-gradient-to-br", category ? getCategoryGradient(category) : "from-white/[0.04] to-transparent")}>
                {url.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                  <video src={url} className="h-full w-full object-cover" muted playsInline />
                ) : (
                  <Image src={url === "/placeholder.jpg" ? "https://via.placeholder.com/150" : url} alt={`Thumbnail ${i + 1}`} fill className="object-cover" />
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Fullscreen Lightbox (optional overlay) ── */
export function Lightbox({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-lg"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-white/40 transition-colors hover:text-white"
        >
          <X size={24} />
        </button>
        <div className="flex h-[80vh] w-[80vw] items-center justify-center">
          <span className="text-6xl font-bold text-white/10">G1ASS</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
