"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setTilt({ x, y });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      style={{
        perspective: "1000px",
        cursor: "default",
      }}
    >
      <motion.div
        animate={{ rotateY: tilt.x, rotateX: tilt.y, scale: hovered ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "2px",
          overflow: "hidden",
          transformStyle: "preserve-3d",
          transition: "border-color 0.3s",
          borderColor: hovered ? "rgba(240,165,0,0.3)" : "var(--border-subtle)",
        }}
      >
        {/* Image area */}
        <div style={{ position: "relative", height: "200px", background: "var(--bg-raised)", overflow: "hidden" }}>
          {project.image && project.image !== "" ? (
            <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s", transform: hovered ? "scale(1.06)" : "scale(1)" }} />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, var(--bg-raised), var(--bg-surface))" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "2rem", color: "rgba(240,165,0,0.2)", marginBottom: "0.5rem" }}>⬡</div>
                <p className="label-mono" style={{ fontSize: "0.55rem", opacity: 0.3 }}>NO IMAGE</p>
              </div>
            </div>
          )}
          {/* Overlay */}
          <div style={{ position: "absolute", inset: 0, background: hovered ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.5)", transition: "background 0.3s" }} />
          {/* Category badge */}
          <div style={{ position: "absolute", top: "0.8rem", left: "0.8rem" }}>
            <span className="label-mono" style={{ fontSize: "0.58rem", background: "rgba(240,165,0,0.15)", border: "1px solid rgba(240,165,0,0.3)", padding: "0.25rem 0.6rem", borderRadius: "1px" }}>
              {project.category}
            </span>
          </div>
          <div style={{ position: "absolute", top: "0.8rem", right: "0.8rem" }}>
            <span className="label-mono" style={{ fontSize: "0.58rem", opacity: 0.6 }}>{project.year}</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "1.4rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700, letterSpacing: "0.03em", textTransform: "uppercase", color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "0.5rem" }}>
            {project.title}
          </h3>
          <p style={{ fontSize: "0.75rem", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: "0.8rem" }}>
            {project.role} — {project.location}
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.75, fontWeight: 300 }}>
            {project.description}
          </p>
        </div>

        {/* Bottom accent bar */}
        <div style={{ height: "2px", background: hovered ? "var(--gold)" : "var(--border-subtle)", transition: "background 0.3s" }} />
      </motion.div>
    </motion.article>
  );
}
