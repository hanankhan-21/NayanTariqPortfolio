import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import CVSection from "@/components/sections/CVSection";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Certifications />
      <CVSection />
      <Contact />
      <Footer />
    </main>
  );
}