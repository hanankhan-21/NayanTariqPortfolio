"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolioData";

export default function CVSection() {
  return (
    <section className="cv-section">
      <div className="cv-container">
        <motion.div
          className="cv-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cv-border" />

          <div className="cv-glow" />

          <div className="blueprint-grid cv-grid-overlay" />

          <div className="cv-content">
            <p className="label-mono cv-label">Curriculum Vitae</p>

            <h2 className="cv-title">Download My Professional CV</h2>

            <p className="cv-description">
              Complete experience, education, technical skills, certifications,
              and civil engineering project history.
            </p>

            <motion.a
              href={profile.cvUrl}
              className="cv-button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}