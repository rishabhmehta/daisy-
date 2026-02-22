"use client";

import { useCallback, useEffect, useRef } from "react";
import { CollageItem } from "./CollageItem";

type IdleAnimation =
  | "animate-float"
  | "animate-float-reverse"
  | "animate-bounce-gentle"
  | "animate-wiggle"
  | "animate-spin-slow"
  | "animate-pulse-soft";

interface StickerData {
  src: string;
  alt: string;
  size: "sm" | "md" | "lg";
  idle: IdleAnimation;
  delay: number;
  className: string;
  rotation: string;
}

interface TagData {
  label: string;
  delay: number;
  idle: IdleAnimation;
  className: string;
  rotation: string;
}

interface CollageCanvasProps {
  stickers: StickerData[];
  tags: TagData[];
}

const REPEL_RADIUS = 180;
const REPEL_STRENGTH = 100;
const LERP_PUSH = 0.15;
const LERP_RETURN = 0.06;
const MOBILE_IMPULSE_DURATION = 800;
const MOBILE_REPEL_RADIUS = 250;
const MOBILE_REPEL_STRENGTH = 140;

export function CollageCanvas({ stickers, tags }: CollageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemEls = useRef<Map<string, HTMLElement>>(new Map());
  const offsets = useRef<Map<string, { x: number; y: number }>>(new Map());
  const mousePos = useRef({ x: -9999, y: -9999 });
  const rafId = useRef(0);
  const impulse = useRef<{ x: number; y: number; t: number } | null>(null);

  const registerRef = useCallback((key: string, el: HTMLElement | null) => {
    if (el) {
      itemEls.current.set(key, el);
      if (!offsets.current.has(key)) offsets.current.set(key, { x: 0, y: 0 });
    } else {
      itemEls.current.delete(key);
      offsets.current.delete(key);
    }
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseLeave = () => {
      mousePos.current = { x: -9999, y: -9999 };
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      impulse.current = { x: t.clientX, y: t.clientY, t: Date.now() };
    };

    const animate = () => {
      const now = Date.now();

      // Determine force source and parameters
      let forceX = mousePos.current.x;
      let forceY = mousePos.current.y;
      let radius = REPEL_RADIUS;
      let strength = REPEL_STRENGTH;
      let hasForce = forceX > -9000;

      if (impulse.current) {
        const elapsed = now - impulse.current.t;
        if (elapsed < MOBILE_IMPULSE_DURATION) {
          forceX = impulse.current.x;
          forceY = impulse.current.y;
          const decay = 1 - elapsed / MOBILE_IMPULSE_DURATION;
          radius = MOBILE_REPEL_RADIUS * decay;
          strength = MOBILE_REPEL_STRENGTH * decay;
          hasForce = true;
        } else {
          impulse.current = null;
        }
      }

      itemEls.current.forEach((el, key) => {
        const cur = offsets.current.get(key)!;
        const rect = el.getBoundingClientRect();
        // Get home center by subtracting current offset
        const homeX = rect.left + rect.width / 2 - cur.x;
        const homeY = rect.top + rect.height / 2 - cur.y;

        let targetX = 0;
        let targetY = 0;

        if (hasForce) {
          const dx = homeX - forceX;
          const dy = homeY - forceY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius && dist > 1) {
            const factor = (1 - dist / radius) * strength;
            targetX = (dx / dist) * factor;
            targetY = (dy / dist) * factor;
          }
        }

        // Lerp — faster when pushing, slower when returning
        const isBeingPushed =
          Math.abs(targetX) > Math.abs(cur.x) ||
          Math.abs(targetY) > Math.abs(cur.y);
        const lerp = isBeingPushed ? LERP_PUSH : LERP_RETURN;

        cur.x += (targetX - cur.x) * lerp;
        cur.y += (targetY - cur.y) * lerp;

        if (Math.abs(cur.x) < 0.3 && Math.abs(cur.y) < 0.3) {
          cur.x = 0;
          cur.y = 0;
          el.style.transform = "";
        } else {
          el.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
        }
      });

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchstart", onTouchStart);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <main
      ref={containerRef}
      className="
        grid grid-cols-4 md:grid-cols-8
        auto-rows-[minmax(80px,auto)] md:auto-rows-[minmax(100px,auto)]
        gap-2 md:gap-3
        max-w-5xl mx-auto
        px-4 md:px-8
        pb-16
      "
    >
      {stickers.map((s, i) => (
        <CollageItem
          key={`sticker-${i}`}
          itemKey={`s-${i}`}
          type="sticker"
          src={s.src}
          alt={s.alt}
          size={s.size}
          idle={s.idle}
          delay={s.delay}
          rotation={s.rotation}
          className={s.className}
          lazy={i > 5}
          registerRef={registerRef}
        />
      ))}

      {tags.map((t, i) => (
        <CollageItem
          key={`tag-${i}`}
          itemKey={`t-${i}`}
          type="tag"
          label={t.label}
          idle={t.idle}
          delay={t.delay}
          rotation={t.rotation}
          className={t.className}
          registerRef={registerRef}
        />
      ))}
    </main>
  );
}
