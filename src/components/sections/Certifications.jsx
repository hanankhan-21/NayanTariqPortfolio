"use client";

import { certifications } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";
import CertificationCard from "@/components/ui/CertificationCard";

export default function Certifications() {
  return (
    <section
      id="certifications"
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

      <div className="site-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Professional Training & Credentials"
          description="Certifications, technical training, and professional development records."
        />

        <div className="responsive-grid">
          {certifications.map((cert, i) => (
            <CertificationCard
              key={cert.title}
              certification={cert}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}