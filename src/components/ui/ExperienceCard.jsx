"use client";

import { motion } from "framer-motion";

export default function ExperienceCard({ experience, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "2px",
        padding: "1.8rem",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "80px",
          height: "80px",
          background:
            "radial-gradient(circle at top right, rgba(240,165,0,0.06), transparent 70%)",
        }}
      />

      <div
        style={{
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--gold-dim)",
          border: "1px solid rgba(240,165,0,0.25)",
          borderRadius: "2px",
          marginBottom: "1.2rem",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        >
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
          <path d="M3 12h18" />
        </svg>
      </div>

      <p
        className="label-mono"
        style={{
          fontSize: "0.62rem",
          marginBottom: "0.8rem",
          color: "var(--gold)",
        }}
      >
        WORK EXPERIENCE
      </p>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1rem",
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: "var(--text-primary)",
          lineHeight: 1.3,
          marginBottom: "0.5rem",
        }}
      >
        {experience.position}
      </h3>

      <p
        style={{
          fontSize: "0.82rem",
          color: "var(--text-secondary)",
          marginBottom: "0.25rem",
        }}
      >
        {experience.company}
      </p>

      <p className="label-mono" style={{ fontSize: "0.62rem", marginBottom: "1.2rem" }}>
        {experience.duration}
      </p>

      <ul
        style={{
          display: "grid",
          gap: "0.65rem",
          padding: 0,
          margin: 0,
          listStyle: "none",
        }}
      >
        {experience.responsibilities.map((item) => (
          <li
            key={item}
            style={{
              display: "flex",
              gap: "0.65rem",
              fontSize: "0.82rem",
              color: "var(--text-secondary)",
              lineHeight: 1.55,
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "999px",
                background: "var(--gold)",
                flexShrink: 0,
                marginTop: "0.55rem",
              }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}