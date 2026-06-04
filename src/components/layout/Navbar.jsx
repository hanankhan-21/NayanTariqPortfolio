"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/portfolioData";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const firstName = profile.name?.split(" ")[0] || "";
  const lastName = profile.name?.split(" ").slice(1).join(" ") || "";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.4s, border-color 0.4s",
          background: scrolled ? "rgba(6,7,13,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid transparent",
        }}
      >
        <nav
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 1rem",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <a
            href="#home"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.05rem, 5vw, 1.35rem)",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "var(--text-primary)",
              textDecoration: "none",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "70vw",
            }}
            onClick={() => setOpen(false)}
          >
            {firstName}{" "}
            <span style={{ color: "var(--gold)" }}>{lastName}</span>
          </a>

          <div className="desktop-nav">
            {links.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <a
            href={profile.cvUrl}
            className="desktop-cv-button"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--bg-void)",
              background: "var(--gold)",
              padding: "0.55rem 1.4rem",
              borderRadius: "2px",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Download CV
          </a>

          <button
            onClick={() => setOpen((prev) => !prev)}
            className="mobile-menu-button"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              flexDirection: "column",
              gap: "5px",
              padding: "6px",
              zIndex: 70,
            }}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  rotate: open && i === 0 ? 45 : open && i === 2 ? -45 : 0,
                  y: open && i === 0 ? 7 : open && i === 2 ? -7 : 0,
                  opacity: open && i === 1 ? 0 : 1,
                }}
                transition={{ duration: 0.25 }}
                style={{
                  display: "block",
                  width: "22px",
                  height: "1.5px",
                  background: "var(--text-primary)",
                  borderRadius: "1px",
                  transformOrigin: "center",
                }}
              />
            ))}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 40,
                background: "rgba(0,0,0,0.65)",
                backdropFilter: "blur(4px)",
              }}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "min(84vw, 320px)",
                zIndex: 60,
                background: "var(--bg-deep)",
                borderLeft: "1px solid var(--border-mid)",
                padding: "5.5rem 1.4rem 2rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
                overflowY: "auto",
              }}
            >
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    padding: "0.75rem 0",
                    borderBottom: "1px solid var(--border-subtle)",
                  }}
                >
                  {link.label}
                </motion.a>
              ))}

              <a
                href={profile.cvUrl}
                onClick={() => setOpen(false)}
                style={{
                  marginTop: "1.5rem",
                  display: "inline-block",
                  textAlign: "center",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--bg-void)",
                  background: "var(--gold)",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "2px",
                  textDecoration: "none",
                }}
              >
                Download CV
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, children }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        fontFamily: "var(--font-body)",
        fontSize: "0.75rem",
        fontWeight: 400,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: hovered ? "var(--text-primary)" : "var(--text-secondary)",
        textDecoration: "none",
        padding: "4px 0",
        transition: "color 0.2s",
        whiteSpace: "nowrap",
      }}
    >
      {children}

      <motion.span
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "var(--gold)",
          transformOrigin: "left",
        }}
      />
    </a>
  );
}