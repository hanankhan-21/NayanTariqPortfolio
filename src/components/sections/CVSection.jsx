"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolioData";

export default function CVSection() {
  return (
    <section style={{ padding: "5rem 1.5rem", background: "var(--bg-void)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: "relative", padding: "4rem", background: "var(--bg-surface)", borderRadius: "2px", overflow: "hidden", textAlign: "center" }}
        >
          {/* Animated border gradient */}
          <div style={{ position: "absolute", inset: 0, borderRadius: "2px", padding: "1px", background: "linear-gradient(135deg, rgba(240,165,0,0.5), rgba(26,63,111,0.3), rgba(240,165,0,0.5))", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", pointerEvents: "none" }} />

          {/* Background glow */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(240,165,0,0.04), transparent 70%)" }} />

          {/* Blueprint grid overlay */}
          <div className="blueprint-grid" style={{ position: "absolute", inset: 0, opacity: 0.3 }} />

          <div style={{ position: "relative" }}>
            <p className="label-mono" style={{ marginBottom: "1rem" }}>Curriculum Vitae</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "0.02em", textTransform: "uppercase", color: "var(--text-primary)", lineHeight: 1, marginBottom: "1rem" }}>
              Download My Professional CV
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8, maxWidth: "520px", margin: "0 auto 2rem", fontWeight: 300 }}>
              Complete experience, education, technical skills, certifications, and civil engineering project history.
            </p>
            <motion.a
              href={profile.cvUrl}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--bg-void)", background: "var(--gold)", padding: "1rem 2.5rem", borderRadius: "2px", textDecoration: "none" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download CV
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
