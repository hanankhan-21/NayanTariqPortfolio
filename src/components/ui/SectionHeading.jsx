"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const isLeft = align === "left";

  return (
    <motion.div
      className={`section-heading ${isLeft ? "section-heading-left" : ""}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <p className="label-mono section-eyebrow">
          <span />
          {eyebrow}
        </p>
      )}

      <h2 className="section-title">{title}</h2>

      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}