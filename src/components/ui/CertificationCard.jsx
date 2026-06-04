"use client";

import { motion } from "framer-motion";

export default function CertificationCard({ certification, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "1.8rem", position: "relative", overflow: "hidden", cursor: "default" }}
    >
      <div style={{ position: "absolute", top: 0, right: 0, width: "80px", height: "80px", background: "radial-gradient(circle at top right, rgba(240,165,0,0.06), transparent 70%)" }} />

      {/* Icon */}
      <div style={{ width: "44px", height: "44px", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--gold-dim)", border: "1px solid rgba(240,165,0,0.25)", borderRadius: "2px", marginBottom: "1.2rem" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
          <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
        </svg>
      </div>

      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--text-primary)", lineHeight: 1.3, marginBottom: "0.5rem" }}>
        {certification.title}
      </h3>
      <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: "0.25rem" }}>{certification.issuer}</p>
      <p className="label-mono" style={{ fontSize: "0.62rem", marginBottom: "1.2rem" }}>{certification.year}</p>

      {certification.fileUrl !== "#" && (
        <a href={certification.fileUrl} target="_blank"
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", borderBottom: "1px solid rgba(240,165,0,0.3)", paddingBottom: "1px" }}>
          View Certificate
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      )}
    </motion.article>
  );
}
