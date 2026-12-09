"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { setOrigin } from "@/lib/cart";
import { showShop } from "@/components/shop/ShopGrid";

export interface Slide {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  /** Sets the origin filter on the tea grid before jumping to it. */
  origin?: string | null;
  /** Sets a filter on the tea grid ("rare" shows only rare teas, "use:g:women" a traditional use). */
  filter?: string | null;
  /** Where the photo sits behind the text (CSS object-position). */
  position?: string;
}

const EVERY_MS = 7000;
const SWIPE_PX = 45;

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {dir === "prev" ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
    </svg>
  );
}

const ROUND_BTN =
  "place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/50 backdrop-blur-sm hover:bg-black/60 transition-colors";

export default function HeroSlides({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;

  const go = useCallback((n: number) => setI(((n % count) + count) % count), [count]);

  // Plays on its own until someone steers it; then it waits for them.
  const auto = !hover && !held && count > 1;
  useEffect(() => {
    if (!auto || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % count), EVERY_MS);
    return () => window.clearTimeout(t);
  }, [i, auto, count]);

  const pick = (n: number) => {
    setHeld(true);
    go(n);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.2) pick(dx < 0 ? i + 1 : i - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") pick(i - 1);
        if (e.key === "ArrowRight") pick(i + 1);
      }}
    >
      <div
        className="relative h-[74vh] min-h-[500px] max-h-[700px] overflow-hidden bg-[#1a2318] touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((s, n) => (
          <div
            key={n}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${count}`}
            aria-hidden={n !== i}
            className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100 z-[1]" : "opacity-0 pointer-events-none"}`}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={n === 0}
              sizes="100vw"
              draggable={false}
              className={`object-cover transition-transform duration-[8000ms] ease-out ${n === i ? "scale-105" : "scale-100"} motion-reduce:scale-100`}
              style={{ objectPosition: s.position || "center" }}
            />
            {/* The same dark scrim on every slide, so the words read clearly over any photo. */}
            <div className="absolute inset-0 bg-[#121810]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121810]/95 via-[#121810]/60 to-transparent" />
            <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#121810]/70 via-[#121810]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0">
              <div className="max-w-6xl mx-auto px-5 md:px-20 pb-[88px] md:pb-24 [text-shadow:0_1px_14px_rgba(8,12,7,0.6)]">
                <p className="text-[11px] md:text-xs tracking-[0.32em] uppercase text-[#f1e6d2] font-semibold mb-3">{s.eyebrow}</p>
                <h2 className="font-display text-[38px] leading-[1.04] md:text-7xl text-white max-w-2xl mb-4">{s.title}</h2>
                <p className="text-[15px] md:text-lg text-[#f6f1e7] max-w-md mb-6 md:mb-7 leading-relaxed">{s.body}</p>
                <a
                  href={s.href}
                  tabIndex={n === i ? 0 : -1}
                  onClick={() => {
                    if (s.origin !== undefined) setOrigin(s.origin);
                    if (s.filter !== undefined) showShop(s.filter);
                  }}
                  className="inline-block rounded-full bg-[#f8f4ea] text-[#2b3a28] px-7 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-white transition-colors [text-shadow:none]"
                >
                  {s.cta}
                </a>
              </div>
            </div>
          </div>
        ))}

        {count > 1 && (
          <>
            {/* Side arrows on wider screens */}
            <button type="button" onClick={() => pick(i - 1)} aria-label="Previous slide" className={`hidden md:grid absolute z-[2] left-5 top-1/2 -translate-y-1/2 w-12 h-12 ${ROUND_BTN}`}>
              <Arrow dir="prev" />
            </button>
            <button type="button" onClick={() => pick(i + 1)} aria-label="Next slide" className={`hidden md:grid absolute z-[2] right-5 top-1/2 -translate-y-1/2 w-12 h-12 ${ROUND_BTN}`}>
              <Arrow dir="next" />
            </button>

            {/* Bottom bar: arrows on phones, dots with a timer, slide count */}
            <div className="absolute z-[2] bottom-4 md:bottom-6 inset-x-0">
              <div className="max-w-6xl mx-auto px-5 md:px-20 flex items-center gap-2">
                <button type="button" onClick={() => pick(i - 1)} aria-label="Previous slide" className={`md:hidden grid w-10 h-10 ${ROUND_BTN}`}>
                  <Arrow dir="prev" />
                </button>
                <div className="flex items-center">
                  {slides.map((s, n) => (
                    <button
                      key={n}
                      type="button"
                      aria-label={`Show slide ${n + 1}: ${s.title}`}
                      aria-current={n === i}
                      onClick={() => pick(n)}
                      className="h-10 grid place-items-center px-1"
                    >
                      <span
                        className={`relative block h-1.5 rounded-full overflow-hidden transition-all duration-500 ${
                          n === i ? "w-10 bg-white/35" : "w-4 md:w-6 bg-white/50 hover:bg-white/80"
                        }`}
                      >
                        {n === i && (
                          <span
                            key={`${i}-${auto}`}
                            className={`absolute inset-y-0 left-0 bg-white rounded-full ${auto ? "hero-progress" : "w-full"}`}
                            style={auto ? { animationDuration: `${EVERY_MS}ms` } : undefined}
                          />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => pick(i + 1)} aria-label="Next slide" className={`md:hidden grid w-10 h-10 ${ROUND_BTN}`}>
                  <Arrow dir="next" />
                </button>
                <p className="ml-auto text-xs tracking-[0.2em] text-white/90 tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
