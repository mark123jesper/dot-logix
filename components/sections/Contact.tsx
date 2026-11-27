"use client";

import { useState } from "react";
import { menuLinks } from "@/lib/content";
import Reveal from "../Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  IconDribbble,
  IconInstagram,
  IconLinkedIn,
  IconX,
} from "../Icons";

export default function Contact() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-top">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-index">06</span>
                <span className="eyebrow-rule" />
                Get in touch
              </p>
              <Reveal>
                <h2 className="contact-title">
                  Let&rsquo;s make the <em>pieces</em> fit.
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.08}>
              <form
                className="newsletter"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label htmlFor="newsletter-email">Newsletter sign-up</label>
                {subscribed ? (
                  <p className="newsletter-note" style={{ color: "var(--cyan)" }}>
                    You&rsquo;re on the list. This demo form doesn&rsquo;t store anything yet.
                  </p>
                ) : (
                  <div className="newsletter-row">
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                    <button type="submit">
                      Subscribe
                      <ArrowRight width={13} height={13} />
                    </button>
                  </div>
                )}
                <p className="newsletter-note">
                  One short letter a month. We&rsquo;ll never share your email.
                </p>
              </form>
            </Reveal>
          </div>

          <div className="contact-details">
            <div className="detail">
              <h4>New business</h4>
              <a href="mailto:info@example.com">info@example.com</a>
              <a href="tel:+16466617828">+1 646 661 7828</a>
            </div>
            <div className="detail">
              <h4>Studio</h4>
              <p>
                Bonifacio Global City
                <br />
                Taguig, Metro Manila
              </p>
            </div>
            <div className="detail">
              <h4>Hours</h4>
              <p>
                Mon – Fri
                <br />
                09:00 – 18:00 PHT
              </p>
            </div>
            <div className="detail">
              <h4>Start here</h4>
              <a href="mailto:info@example.com?subject=Project%20enquiry">
                Request a proposal
              </a>
              <p>Replies within one working day.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/logo.png" alt="" width={42} height={42} />
              <a className="brand" href="#top">
                <span className="brand-name">(dot)Logix</span>
              </a>
              <p className="footer-blurb">
                A design company assembling strategy, design and code into brands that hold
                together.
              </p>
            </div>

            <div>
              <h5>Studio</h5>
              <ul>
                {menuLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5>Quick links</h5>
              <ul>
                <li>
                  <a href="#work">Brand strategy</a>
                </li>
                <li>
                  <a href="#work">Website design</a>
                </li>
                <li>
                  <a href="#work">Web development</a>
                </li>
                <li>
                  <a href="#work">Mobile apps</a>
                </li>
                <li>
                  <a href="#capabilities">Search &amp; social</a>
                </li>
                <li>
                  <a href="#capabilities">Conversion</a>
                </li>
              </ul>
            </div>

            <div>
              <h5>Find us</h5>
              <ul>
                <li>
                  <a href="#offices">112 West 34th Street, New York</a>
                </li>
                <li>
                  <a href="#offices">1101 Connecticut Ave NW, DC</a>
                </li>
                <li>
                  <a href="#offices">424 Church St, Nashville</a>
                </li>
                <li>
                  <a href="#offices">Bonifacio Global City, Manila</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 (dot)Logix — all rights reserved.</span>
            <div className="socials">
              <a href="#contact" aria-label="X">
                <IconX width={15} height={15} />
              </a>
              <a href="#contact" aria-label="Instagram">
                <IconInstagram width={16} height={16} />
              </a>
              <a href="#contact" aria-label="LinkedIn">
                <IconLinkedIn width={16} height={16} />
              </a>
              <a href="#contact" aria-label="Dribbble">
                <IconDribbble width={16} height={16} />
              </a>
            </div>
            <a
              href="#top"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "inherit",
                textDecoration: "none",
              }}
            >
              Back to top
              <ArrowUpRight width={12} height={12} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
