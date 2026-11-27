"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Grip } from "./Icons";

export default function Nav({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="(dot)Logix home">
        <img src="/logo.png" alt="" width={38} height={38} />
        <span className="brand-name">(dot)Logix</span>
      </a>

      <div className="nav-right">
        <a className="nav-link" href="#work">
          Work
        </a>
        <a className="nav-link" href="#offices">
          Offices
        </a>
        <a className="nav-link" href="#contact">
          Contact
        </a>
        <button className="nav-cta" onClick={onOpenMenu}>
          Learn more
          <ArrowUpRight width={13} height={13} />
        </button>
      </div>

      <button className="nav-burger" onClick={onOpenMenu} aria-label="Open menu">
        <Grip width={20} height={20} />
      </button>
    </header>
  );
}
