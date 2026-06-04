"use client";

import { motion } from "framer-motion";
import { expertise } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = ["⬡", "◈", "⬢", "◇", "⬟", "◆", "⬠", "◉"];

export default function Expertise() {
  return (
    <section id="expertise" style={{ padding: "7rem 1.5rem", background: "var(--bg-deep)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.25), transparent)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(26,63,111,0.08) 0%, transparent 70%)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
        <SectionHeading eyebrow="Expertise" title="Engineering Services & Technical Skills" description="Core areas of civil engineering capability, technical service delivery, and professional practice." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
          {expertise.map((item, i) => (
            <motion.div key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02, borderColor: "rgba(240,165,0,0.5)" }}
              style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "1.4rem 1.2rem", display: "flex", alignItems: "center", gap: "0.85rem", cursor: "default", transition: "border-color 0.25s" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "1rem", color: "var(--gold)", opacity: 0.7, flexShrink: 0 }}>
                {icons[i % icons.length]}
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--text-primary)", lineHeight: 1.2 }}>
                {item}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Decorative horizontal rule */}
        <div style={{ marginTop: "4rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
          <span className="label-mono" style={{ fontSize: "0.6rem", opacity: 0.4 }}>END SECTION</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
        </div>
      </div>
    </section>
  );
}
