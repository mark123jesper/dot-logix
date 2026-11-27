"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./Nav";
import Hero from "./Hero";
import Marquee from "./Marquee";
import MenuOverlay from "./MenuOverlay";
import ProposalModal from "./ProposalModal";
import Work from "./sections/Work";
import Offices from "./sections/Offices";
import Capabilities from "./sections/Capabilities";
import Experience from "./sections/Experience";
import Expertise from "./sections/Expertise";
import Founders from "./sections/Founders";
import Contact from "./sections/Contact";
import { Grip } from "./Icons";

export default function Site() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [ctaHidden, setCtaHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1050);
    return () => window.clearTimeout(timer);
  }, []);

  // The footer already carries its own proposal CTA — get out of its way.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCtaHidden(entry.isIntersecting),
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
          >
            <div className="loader-inner">
              <div className="loader-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="loader-text">(dot)Logix</p>
              <div className="loader-bar" aria-hidden="true">
                <span />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Nav onOpenMenu={() => setMenuOpen(true)} />

      <main>
        <Hero />
        <Marquee />
        <Work />
        <Offices />
        <Capabilities />
        <Experience />
        <Expertise />
        <Founders />
        <Contact />
      </main>

      <button
        className={`proposal-btn${ctaHidden ? " is-hidden" : ""}`}
        onClick={() => setProposalOpen(true)}
      >
        <Grip width={13} height={13} />
        Proposal
      </button>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <ProposalModal open={proposalOpen} onClose={() => setProposalOpen(false)} />
    </div>
  );
}
