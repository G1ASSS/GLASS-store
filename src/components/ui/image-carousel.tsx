"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface ImageCarouselProps {
  images: string[];
  alt: string;
}

export function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [direction, setDirection] = useState(0);

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-[var(--g1-card-bg)]">
        {/* Main Image */}
        <div className="relative aspect-square">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center overflow-hidden justify-center bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent"
            >
              {images[currentIndex]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                <video src={images[currentIndex]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
              ) : images[currentIndex] ? (
                <Image src={images[currentIndex]} alt={`${alt} - ${currentIndex + 1}`} fill className="object-cover" />
              ) : (
                <span className="text-4xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/80"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/80"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Fullscreen Button */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/80"
          >
            <Maximize2 size={18} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto p-4">
            {images.map((url, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  index === currentIndex
                    ? "border-[#c8a97e] ring-2 ring-[#c8a97e]/20"
                    : "border-[var(--g1-border)] opacity-60 hover:opacity-100"
                }`}
              >
                <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
                  {url?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                    <video src={url} className="h-full w-full object-cover" muted playsInline />
                  ) : url ? (
                    <Image src={url} alt={`Thumbnail ${index + 1}`} fill className="object-cover" />
                  ) : (
                    <span className="text-xs font-bold text-[var(--g1-text-ghost)]">{index + 1}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullscreen(false)}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-8"
            >
              <div className="relative max-h-full max-w-4xl">
                <div className="relative flex aspect-square overflow-hidden items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--g1-badge-bg)] to-transparent">
                  {images[currentIndex]?.match(/\.(mp4|webm|ogg|mov)$/i) ? (
                    <video src={images[currentIndex]} className="h-full w-full object-cover" autoPlay loop muted playsInline />
                  ) : images[currentIndex] ? (
                    <Image src={images[currentIndex]} alt={`${alt} Fullscreen`} fill className="object-cover" />
                  ) : (
                    <span className="text-6xl font-bold text-[var(--g1-text-ghost)]">G1ASS</span>
                  )}
                </div>
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="absolute right-4 top-4 rounded-full bg-black/60 p-3 text-white backdrop-blur-sm transition-all hover:bg-black/80"
                >
                  <ChevronRight size={24} className="rotate-45" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
