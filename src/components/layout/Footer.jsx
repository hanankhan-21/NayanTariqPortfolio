import { profile } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg-deep)", borderTop: "1px solid var(--border-subtle)", padding: "2rem 1.5rem" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ width: "6px", height: "6px", background: "var(--gold)", borderRadius: "50%" }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
            © {new Date().getFullYear()} {profile.name.toUpperCase()} — ALL RIGHTS RESERVED
          </p>
        </div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Professional Civil Engineering Portfolio
        </p>
      </div>
    </footer>
  );
}
