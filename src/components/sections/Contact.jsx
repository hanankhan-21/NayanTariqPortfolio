"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

function ContactItem({ icon, label, value, href }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", paddingBottom: "1.25rem", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ width: "36px", height: "36px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--gold-dim)", border: "1px solid rgba(240,165,0,0.2)", borderRadius: "2px" }}>
        {icon}
      </div>
      <div>
        <p className="label-mono" style={{ fontSize: "0.6rem", marginBottom: "0.2rem", opacity: 0.7 }}>{label}</p>
        {href ? (
          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} style={{ color: "var(--gold)", fontSize: "0.9rem", textDecoration: "none", fontWeight: 400 }}>{value}</a>
        ) : (
          <p style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>{value}</p>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "7rem 1.5rem", background: "var(--bg-void)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,165,0,0.25), transparent)" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <SectionHeading eyebrow="Contact" title="Let's Discuss Your Project" description="Available for project opportunities, employment discussions, collaborations, and professional networking." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "2rem", alignItems: "start" }} className="grid-cols-1 lg:grid-cols-2">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "2.5rem" }}
          >
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.8rem" }}>
              Contact Details
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <ContactItem
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
                label="Email" value={profile.email} href={`mailto:${profile.email}`}
              />
              <ContactItem
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>}
                label="Phone" value={profile.phone} href={`tel:${profile.phone}`}
              />
              <ContactItem
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
                label="Location" value={profile.location}
              />
              <ContactItem
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>}
                label="LinkedIn" value="View Profile" href={profile.linkedin}
              />
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "2.5rem" }}
            onSubmit={(e) => e.preventDefault()}
          >
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.8rem" }}>
              Send a Message
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { placeholder: "Your Name", type: "text" },
                { placeholder: "Your Email", type: "email" },
              ].map((field) => (
                <input key={field.placeholder} type={field.type} placeholder={field.placeholder}
                  style={{ background: "var(--bg-raised)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "0.85rem 1rem", color: "var(--text-primary)", fontSize: "0.88rem", fontFamily: "var(--font-body)", width: "100%", transition: "border-color 0.2s" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
                />
              ))}
              <textarea rows="5" placeholder="Your Message"
                style={{ background: "var(--bg-raised)", border: "1px solid var(--border-subtle)", borderRadius: "2px", padding: "0.85rem 1rem", color: "var(--text-primary)", fontSize: "0.88rem", fontFamily: "var(--font-body)", width: "100%", resize: "vertical", transition: "border-color 0.2s" }}
                onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
              />
              <button type="submit"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--bg-void)", background: "var(--gold)", padding: "0.9rem 2rem", borderRadius: "2px", border: "none", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={(e) => (e.target.style.background = "var(--gold-light)")}
                onMouseLeave={(e) => (e.target.style.background = "var(--gold)")}
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
