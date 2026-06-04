"use client";

import { motion } from "framer-motion";

export default function CertificationCard({ certification, index = 0 }) {
  return (
    <motion.article
      className="certification-card"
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
      <div className="certification-card-glow" />

      <div className="certification-icon">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      </div>

      <h3 className="certification-title">{certification.title}</h3>

      <p className="certification-issuer">{certification.issuer}</p>

      <p className="label-mono certification-year">{certification.year}</p>

      {certification.fileUrl !== "#" && (
        <a
          href={certification.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="certification-link"
        >
          View Certificate
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
            <polyline points="15,3 21,3 21,9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      )}
    </motion.article>
  );
}