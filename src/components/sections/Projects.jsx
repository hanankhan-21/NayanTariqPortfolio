"use client";

import { projects } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "7rem 1.5rem", background: "var(--bg-void)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.25), transparent)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <SectionHeading eyebrow="Projects" title="Selected Engineering Projects" description="A showcase of civil engineering projects, site work, structural planning, and construction management." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
