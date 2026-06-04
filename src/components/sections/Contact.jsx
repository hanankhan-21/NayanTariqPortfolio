"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolioData";
import SectionHeading from "@/components/ui/SectionHeading";

function ContactItem({ icon, label, value, href }) {
  return (
    <div className="contact-item">
      <div className="contact-icon">{icon}</div>

      <div className="contact-item-content">
        <p className="label-mono contact-label">{label}</p>

        {href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="contact-link"
          >
            {value}
          </a>
        ) : (
          <p className="contact-value">{value}</p>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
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
            "linear-gradient(90deg, transparent, rgba(240,165,0,0.25), transparent)",
        }}
      />

      <div className="site-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Discuss Your Project"
          description="Available for project opportunities, employment discussions, collaborations, and professional networking."
        />

        <div className="contact-grid">
          {/* Contact info */}
          <motion.div
            className="contact-card mobile-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="contact-card-title">Contact Details</p>

            <div className="contact-list">
              <ContactItem
                icon={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.5"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                }
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />

              <ContactItem
                icon={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.5"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 010.13 2.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                }
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone}`}
              />

              <ContactItem
                icon={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.5"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
                label="Location"
                value={profile.location}
              />

              <ContactItem
                icon={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.5"
                  >
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                }
                label="LinkedIn"
                value="View Profile"
                href={profile.linkedin}
              />
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            className="contact-card mobile-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={(e) => e.preventDefault()}
          >
            <p className="contact-card-title">Send a Message</p>

            <div className="contact-form-fields">
              {[
                { placeholder: "Your Name", type: "text" },
                { placeholder: "Your Email", type: "email" },
              ].map((field) => (
                <input
                  key={field.placeholder}
                  type={field.type}
                  placeholder={field.placeholder}
                  className="contact-input"
                />
              ))}

              <textarea
                rows="5"
                placeholder="Your Message"
                className="contact-input contact-textarea"
              />

              <button type="submit" className="contact-submit">
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}