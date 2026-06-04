"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { about, stats } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

function CountUp({ target, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const num = parseInt(target);
    const duration = 1200;
    const step = Math.ceil(num / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, num);
      if (ref.current) ref.current.textContent = current + suffix;
      if (current >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" style={{ padding: "7rem 1.5rem", background: "var(--bg-void)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.3), transparent)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <SectionHeading eyebrow="About" title="Engineering With Precision" description={about.description} align="left" />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="grid-cols-1 lg:grid-cols-2">
          {/* Highlights */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="grid-cols-1 sm:grid-cols-2">
            {about.highlights.map((item, i) => (
              <motion.div key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                style={{ position: "relative", padding: "1.5rem", background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderLeft: "3px solid var(--gold)", borderRadius: "2px", cursor: "default" }}>
                <div style={{ position: "absolute", top: "1rem", right: "1rem", width: "6px", height: "6px", background: "var(--gold)", borderRadius: "50%", opacity: 0.6 }} />
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.7, fontWeight: 300 }}>{item}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats panel */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "2.5rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: "120px", height: "120px", background: "radial-gradient(circle at top right, rgba(240,165,0,0.08), transparent 70%)" }} />
            <p className="label-mono" style={{ marginBottom: "2rem" }}>By The Numbers</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {stats.map((s) => {
                const num = s.value.replace(/\D/g, "");
                const suffix = s.value.replace(/\d/g, "");
                return (
                  <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "1.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--border-subtle)" }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "3rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1, minWidth: "90px" }}>
                      <CountUp target={num} suffix={suffix} />
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.5, fontWeight: 300 }}>{s.label}</p>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: "2rem" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Location</p>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>London, United Kingdom</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
