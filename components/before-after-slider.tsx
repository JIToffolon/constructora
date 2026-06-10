"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "ANTES",
  afterLabel = "REMODELADO",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    // Prevent default touch/click behaviors to avoid scrolling while dragging
    if (e.cancelable) {
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[280px] sm:h-[400px] md:h-[500px] overflow-hidden select-none border-2 border-zinc-800"
    >
      {/* After Image (Background) */}
      <div className="absolute inset-0 w-full h-full bg-zinc-900">
        <Image
          src={afterImage}
          alt="Después"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover pointer-events-none"
          priority
        />
        <div className="absolute right-4 bottom-4 bg-primary text-primary-foreground px-3 py-1 font-mono text-xs font-bold border border-black z-10">
          {afterLabel}
        </div>
      </div>

      {/* Before Image (Foreground, clipped) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <Image
          src={beforeImage}
          alt="Antes"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover pointer-events-none"
          priority
        />
        <div className="absolute left-4 bottom-4 bg-zinc-900 text-zinc-100 px-3 py-1 font-mono text-xs font-bold border border-zinc-700 z-10">
          {beforeLabel}
        </div>
      </div>

      {/* Divider / Slider bar */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-primary cursor-ew-resize z-20 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className="absolute w-8 h-8 bg-primary border-2 border-black flex items-center justify-center cursor-ew-resize shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] select-none">
          <div className="flex gap-1 text-black font-bold text-xs select-none">
            <span>◀</span>
            <span>▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}
