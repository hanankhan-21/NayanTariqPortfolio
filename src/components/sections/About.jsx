"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { about, stats, profile } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;

    // If value is not a simple number like "2+" or "10+", show it directly.
    // This prevents "1:1" becoming a broken counter.
    const hasColon = value.includes(":");
    const hasNoDigit = !/\d/.test(value);

    if (hasColon || hasNoDigit) {
      ref.current.textContent = value;
      return;
    }

    const num = parseInt(value.replace(/\D/g, ""), 10);
    const suffix = value.replace(/\d/g, "");

    if (Number.isNaN(num)) {
      ref.current.textContent = value;
      return;
    }

    const duration = 1200;
    const step = Math.max(1, Math.ceil(num / (duration / 16)));
    let current = 0;

    const timer = setInterval(() => {
      current = Math.min(current + step, num);

      if (ref.current) {
        ref.current.textContent = current + suffix;
      }

      if (current >= num) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>0</span>;
}

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{
        background: "var(--bg-void)",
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
            "linear-gradient(90deg, transparent, rgba(240,165,0,0.3), transparent)",
        }}
      />

      <div className="site-container">
        <SectionHeading
          eyebrow="About"
          title="Engineering With Precision"
          description={about.description}
          align="left"
        />

        <div className="about-grid">
          {/* Highlights */}
          <div className="about-highlights-grid">
            {about.highlights.map((item, i) => (
              <motion.div
                key={item}
                className="about-highlight-card mobile-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <div className="about-highlight-dot" />

                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Stats panel */}
          <motion.div
            className="about-stats-panel mobile-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "120px",
                height: "120px",
                background:
                  "radial-gradient(circle at top right, rgba(240,165,0,0.08), transparent 70%)",
              }}
            />

          
           

             

             
          </motion.div>
        </div>
      </div>
    </section>
  );
}