"use client";

import { motion } from "framer-motion";

export default function EducationCard({ education, index = 0 }) {
  return (
    <motion.article
      className="education-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
    >
      <div className="education-card-glow" />

      <div className="education-icon">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        >
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
        </svg>
      </div>

      <p className="label-mono education-label">Education</p>

      <h3 className="education-title">{education.degree}</h3>

      <p className="education-university">{education.university}</p>

      <p className="label-mono education-duration">{education.duration}</p>

      <div className="education-achievement-box">
        <p className="education-achievement">{education.achievement}</p>
      </div>
    </motion.article>
  );
}