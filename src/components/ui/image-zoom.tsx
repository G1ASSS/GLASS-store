"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageZoom({ src, alt, className = "" }: ImageZoomProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsZoomed(true)}
      onMouseLeave={() => setIsZoomed(false)}
      onMouseMove={handleMouseMove}
    >
      <motion.img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-300"
        animate={{
          scale: isZoomed ? 2 : 1,
        }}
        style={{
          transformOrigin: `${position.x}% ${position.y}%`,
        }}
      />
      
      {isZoomed && (
        <div className="pointer-events-none absolute right-2 top-2 rounded-lg bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm">
          Hover to zoom
        </div>
      )}
    </div>
  );
}
