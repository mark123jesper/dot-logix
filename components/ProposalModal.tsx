"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Close } from "./Icons";

const projectTypes = ["Website", "Web app", "Mobile app", "Brand", "Marketing"];

type ProposalModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ProposalModal({ open, onClose }: ProposalModalProps) {
  const [sent, setSent] = useState(false);
  const [types, setTypes] = useState<string[]>(["Website"]);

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

  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => setSent(false), 350);
    return () => window.clearTimeout(timer);
  }, [open]);

  const toggleType = (type: string) => {
    setTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type],
    );
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proposal-title"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close dialog">
              <Close width={15} height={15} />
            </button>

            {sent ? (
              <div className="modal-success">
                <div className="tick">
                  <Check width={22} height={22} />
                </div>
                <h2 id="proposal-title">Request received</h2>
                <p className="modal-sub">
                  Thanks — this is where your brief would land in the studio inbox. A producer
                  would reply within one working day.
                </p>
                <button className="modal-submit" onClick={onClose}>
                  Back to the site
                  <ArrowRight width={14} height={14} />
                </button>
              </div>
            ) : (
              <>
                <p className="modal-kicker">Start a project</p>
                <h2 id="proposal-title">Request a proposal</h2>
                <p className="modal-sub">
                  Fill out the form and we will be in touch shortly with a scope, a timeline
                  and a number.
                </p>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="first-name">First name</label>
                      <input id="first-name" name="firstName" autoComplete="given-name" required />
                    </div>
                    <div className="field">
                      <label htmlFor="last-name">Last name</label>
                      <input id="last-name" name="lastName" autoComplete="family-name" required />
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone</label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" />
                    </div>
                    <div className="field">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" autoComplete="organization" />
                    </div>
                    <div className="field">
                      <label htmlFor="budget">Budget</label>
                      <select id="budget" name="budget" defaultValue="">
                        <option value="">Choose a range</option>
                        <option>Under $10k</option>
                        <option>$10k – $25k</option>
                        <option>$25k – $50k</option>
                        <option>$50k +</option>
                      </select>
                    </div>
                    <div className="field full">
                      <span style={{ fontSize: 9.5, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,.55)" }}>
                        Project type
                      </span>
                      <div className="chips">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            className="chip"
                            aria-pressed={types.includes(type)}
                            onClick={() => toggleType(type)}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="field full">
                      <label htmlFor="brief">What are we solving?</label>
                      <textarea id="brief" name="brief" placeholder="A few lines about the project…" />
                    </div>
                  </div>

                  <button className="modal-submit" type="submit">
                    Send request
                    <ArrowRight width={14} height={14} />
                  </button>
                  <p className="modal-note">
                    Demo form — nothing is sent yet. Connect an inbox or CRM before launch.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
