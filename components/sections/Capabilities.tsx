"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { capabilities, quotes } from "@/lib/content";
import Reveal from "../Reveal";
import SectionHead from "../SectionHead";
import { ArrowLeft, ArrowRight } from "../Icons";

const QUOTE_MS = 7000;

export default function Capabilities() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % quotes.length),
      QUOTE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced]);

  const go = (dir: number) =>
    setIndex((current) => (current + dir + quotes.length) % quotes.length);

  return (
    <section id="capabilities" className="section">
      <div className="container">
        <SectionHead
          index="03"
          label="Our capabilities"
          title="Everything the brand touches, in one room."
        />

        <div className="cap-grid">
          <Reveal>
            <div
              className="quote-panel"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <span className="quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <div className="quote-stage">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure
                    key={index}
                    style={{ margin: 0 }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <blockquote className="quote-text">{quotes[index].text}</blockquote>
                    <figcaption className="quote-author">— {quotes[index].author}</figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <div className="quote-controls">
                <button className="quote-nav" onClick={() => go(-1)} aria-label="Previous quote">
                  <ArrowLeft width={15} height={15} />
                </button>
                <button className="quote-nav" onClick={() => go(1)} aria-label="Next quote">
                  <ArrowRight width={15} height={15} />
                </button>
                <div className="quote-progress">
                  {!reduced && !paused ? <span key={index} /> : null}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="eyebrow">We are experts in</p>
            <ul className="cap-list">
              {capabilities.map((item, i) => (
                <li key={item} className="cap-item">
                  <span>{item}</span>
                  <span className="idx">0{i + 1}</span>
                  <ArrowUpRightLocal />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ArrowUpRightLocal() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
