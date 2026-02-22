"use client";

import { useCallback } from "react";
import { useInView } from "@/hooks/useInView";

type IdleAnimation =
  | "animate-float"
  | "animate-float-reverse"
  | "animate-bounce-gentle"
  | "animate-wiggle"
  | "animate-spin-slow"
  | "animate-pulse-soft";

interface CollageItemProps {
  type: "sticker" | "tag";
  itemKey: string;
  src?: string;
  alt?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  rotation?: string;
  idle?: IdleAnimation;
  delay?: number;
  className?: string;
  lazy?: boolean;
  registerRef: (key: string, el: HTMLElement | null) => void;
}

export function CollageItem({
  type,
  itemKey,
  src,
  alt,
  label,
  size = "md",
  rotation = "",
  idle = "animate-float",
  delay = 0,
  className = "",
  lazy = false,
  registerRef,
}: CollageItemProps) {
  const { ref, inView } = useInView(0.1);

  const repulseRef = useCallback(
    (el: HTMLDivElement | null) => {
      registerRef(itemKey, el);
    },
    [registerRef, itemKey]
  );

  const sizeClasses = {
    sm: "w-16 h-16 md:w-20 md:h-20",
    md: "w-20 h-20 md:w-28 md:h-28",
    lg: "w-28 h-28 md:w-36 md:h-36",
  };

  if (type === "tag") {
    return (
      <div
        ref={ref}
        className={`
          ${className}
          transition-all duration-700 ease-out
          ${inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-90"}
        `}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <div ref={repulseRef} className="will-change-transform">
          <span
            className={`
              inline-block px-4 py-1.5 md:px-5 md:py-2
              rounded-full
              bg-white/70 backdrop-blur-sm
              border border-pink-200/60
              text-sm md:text-base font-medium
              text-pink-800/80
              shadow-sm
              whitespace-nowrap
              ${rotation}
              ${inView ? idle : ""}
            `}
          >
            {label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`
        ${className}
        transition-all duration-700 ease-out
        ${inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-75"}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div ref={repulseRef} className="will-change-transform">
        <div className={`${rotation} ${inView ? idle : ""}`}>
          <img
            src={src}
            alt={alt || ""}
            loading={lazy ? "lazy" : undefined}
            className={`${sizeClasses[size]} object-contain`}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
