"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuLinks } from "@/lib/content";
import { ArrowUpRight, Close } from "./Icons";

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("is-locked");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button className="menu-close" onClick={onClose}>
            Close
            <Close width={14} height={14} />
          </button>

          <div className="menu-inner">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-index">Menu</span>
                <span className="eyebrow-rule" />
                A design company
              </p>
              <nav className="menu-list" aria-label="Sections">
                {menuLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="menu-item"
                    onClick={onClose}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + i * 0.055,
                      ease: [0.22, 0.61, 0.36, 1],
                    }}
                  >
                    <span className="idx">0{i + 1}</span>
                    {link.label}
                    <ArrowUpRight width={20} height={20} />
                  </motion.a>
                ))}
              </nav>
            </div>

            <motion.aside
              className="menu-aside"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p>
                Our creations always serve up something distinct. A potent mix of digital
                strategy, creative direction and technology, blended as a chaser.
              </p>
              <p>
                Manila · New York · Washington DC · Nashville
                <br />
                Mon – Fri, 9:00 – 18:00
              </p>
              <a className="mail" href="mailto:info@example.com">
                info@example.com
              </a>
              <a className="mail" href="tel:+16466617828">
                +1 646 661 7828
              </a>
            </motion.aside>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
