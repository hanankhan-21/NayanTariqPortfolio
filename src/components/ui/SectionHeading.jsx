"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const isLeft = align === "left";

  return (
    <motion.div
      className={`mb-16 max-w-2xl ${isLeft ? "" : "mx-auto text-center"}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <p
          className="label-mono mb-4 flex items-center gap-3"
          style={{ justifyContent: isLeft ? "flex-start" : "center" }}
        >
          <span
            style={{
              display: "inline-block",
              width: "20px",
              height: "1px",
              background: "var(--gold)",
            }}
          />
          {eyebrow}
        </p>
      )}
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 5vw, 3.4rem)",
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: "0.01em",
          color: "var(--text-primary)",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-5"
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            lineHeight: 1.85,
            fontWeight: 300,
          }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
