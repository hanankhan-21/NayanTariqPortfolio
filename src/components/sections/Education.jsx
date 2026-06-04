"use client";

import { education, experience } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";
import EducationCard from "@/components/ui/EducationCard";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Education() {
  return (
    <section
      id="education"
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
          eyebrow="Education & Experience"
          title="Academic Background & Industry Experience"
          description="A strong civil engineering academic foundation supported by practical consultancy, CAD design, site assessment, and construction planning experience."
        />

        <div className="responsive-grid">
          {education.map((item, index) => (
            <EducationCard key={item.degree} education={item} index={index} />
          ))}

          {experience.map((item, index) => (
            <ExperienceCard
              key={item.company}
              experience={item}
              index={index + education.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}