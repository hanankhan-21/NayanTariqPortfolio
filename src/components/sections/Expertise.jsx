"use client";

import { motion } from "framer-motion";
import { expertise } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = ["⬡", "◈", "⬢", "◇", "⬟", "◆", "⬠", "◉"];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="section-padding"
      style={{
        background: "var(--bg-deep)",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(240,165,0,0.25), transparent)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(26,63,111,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="site-container" style={{ position: "relative" }}>
        <SectionHeading
          eyebrow="Expertise"
          title="Engineering Services & Technical Skills"
          description="Core areas of civil engineering capability, technical service delivery, and professional practice."
        />

        <div className="expertise-grid">
          {expertise.map((item, i) => (
            <motion.div
              key={item}
              className="expertise-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.02,
                borderColor: "rgba(240,165,0,0.5)",
              }}
            >
              <span className="expertise-icon">
                {icons[i % icons.length]}
              </span>

              <span className="expertise-text">{item}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}