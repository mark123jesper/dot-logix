"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { slides } from "@/lib/content";
import { ArrowLeft, ArrowRight } from "./Icons";

const LogoScene = dynamic(() => import("./LogoScene"), { ssr: false });

const SLIDE_MS = 9000;

function readViewport() {
  return { compact: window.innerWidth < 768 };
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const reduced = useReducedMotion();

  const active = inView && pageVisible;

  useEffect(() => {
    const sync = () => setCompact(readViewport().compact);
    sync();

    let frame = 0;
    const onResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(sync);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(el);

    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const go = useCallback((dir: number) => {
    setIndex((current) => (current + dir + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, reduced, go]);

  useEffect(() => {
    if (reduced) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    import("@/lib/gsap").then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        gsap.to(".hero-poster", {
          yPercent: 14,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".hero-content, .hero-bar", {
          y: -50,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "80% top",
            scrub: true,
          },
        });
      }, heroRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchX.current = touch.clientX;
    touchY.current = touch.clientY;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const startX = touchX.current;
    const startY = touchY.current;
    touchX.current = null;
    touchY.current = null;
    if (startX === null || startY === null) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    // Horizontal swipes only — vertical gestures stay with the page scroll.
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-media" aria-hidden="true">
        <div className="hero-poster" />
        <div className="hero-canvas">
          {active ? (
            <LogoScene slide={index} paused={!active} compact={compact} />
          ) : null}
        </div>
        <div className="hero-vignette" />
      </div>
      <div className="hero-frame" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-stage">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: compact ? 0.4 : 0.5, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <p className="eyebrow hero-eyebrow">
                <span className="pulse-dot" />
                {slides[index].kicker}
                <span className="eyebrow-rule" />
              </p>
              <h1 className="hero-title">{slides[index].title}</h1>
              <p className="hero-lede">{slides[index].lede}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="hero-arrows">
        <button className="hero-arrow" onClick={() => go(-1)} aria-label="Previous slide">
          <ArrowLeft width={20} height={20} />
        </button>
        <button className="hero-arrow" onClick={() => go(1)} aria-label="Next slide">
          <ArrowRight width={20} height={20} />
        </button>
      </div>

      <div className="container hero-bar">
        <a className="hero-scroll" href="#work">
          <span>Scroll to explore</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
        <div className="hero-slides" role="tablist" aria-label="Hero slides">
          {slides.map((slide, i) => (
            <button
              key={slide.kicker}
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              className={`hero-dot${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
            >
              <span key={`${i}-${index}`} />
            </button>
          ))}
        </div>
        <span className="hero-count">
          0{index + 1} — 0{slides.length}
        </span>
      </div>
    </section>
  );
}
