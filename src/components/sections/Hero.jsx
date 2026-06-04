"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { profile, stats } from "@/data/portfolioData";
import * as THREE from "three";

function WireframeBuilding() {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.18;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.06;
    }
  });
  const gold = "#f0a500";
  const blue = "#1a4f8a";
  return (
    <group ref={groupRef}>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.4, 4, 1.4)]} />
        <lineBasicMaterial color={gold} transparent opacity={0.9} />
      </lineSegments>
      {[-1.5, -0.8, 0, 0.8, 1.5].map((y, i) => (
        <lineSegments key={i} position={[0, y, 0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(1.4, 0.01, 1.4)]} />
          <lineBasicMaterial color={gold} transparent opacity={0.35} />
        </lineSegments>
      ))}
      <lineSegments position={[-1.15, -0.9, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(0.9, 2.2, 0.8)]} />
        <lineBasicMaterial color={blue} transparent opacity={0.8} />
      </lineSegments>
      <lineSegments position={[1.15, -0.9, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(0.9, 2.2, 0.8)]} />
        <lineBasicMaterial color={blue} transparent opacity={0.8} />
      </lineSegments>
      <lineSegments position={[0, 2.7, 0]}>
        <edgesGeometry args={[new THREE.ConeGeometry(0.28, 1.1, 4)]} />
        <lineBasicMaterial color={gold} transparent opacity={0.75} />
      </lineSegments>
      <lineSegments position={[0, -2.2, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(2.8, 0.1, 2.8)]} />
        <lineBasicMaterial color={gold} transparent opacity={0.45} />
      </lineSegments>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 2.54, 64]} />
        <meshBasicMaterial color={blue} transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.11 } } };
const item = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--bg-void)" }}>
      <div className="blueprint-grid" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />
      <div className="blueprint-grid-fine" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 70% at 10% 50%, rgba(240,165,0,0.06) 0%, transparent 70%), radial-gradient(ellipse 55% 70% at 85% 50%, rgba(26,63,111,0.22) 0%, transparent 70%)" }} />

      {/* Blueprint corner marks */}
      {[[true,true,false,false],[true,false,false,true],[false,true,true,false],[false,false,true,true]].map(([t,l,b,r], i) => (
        <div key={i} style={{ position: "absolute", width: "18px", height: "18px", top: t ? "2rem" : "auto", bottom: b ? "2rem" : "auto", left: l ? "2rem" : "auto", right: r ? "2rem" : "auto", borderTop: t ? "1px solid rgba(240,165,0,0.35)" : "none", borderBottom: b ? "1px solid rgba(240,165,0,0.35)" : "none", borderLeft: l ? "1px solid rgba(240,165,0,0.35)" : "none", borderRight: r ? "1px solid rgba(240,165,0,0.35)" : "none" }} />
      ))}

      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "7rem 1.5rem 4rem", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "center" }} className="!grid-cols-1 md:!grid-cols-2" >
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="label-mono" style={{ marginBottom: "1.2rem" }}>
            Civil Engineering Portfolio
          </motion.p>
          <motion.h1 variants={item} style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 0.95, letterSpacing: "0.01em", textTransform: "uppercase", color: "var(--text-primary)" }}>
            {profile.name.split(" ").map((word, i) => (
              <span key={i} style={{ display: "block", color: i === 1 ? "var(--gold)" : "var(--text-primary)" }}>{word}</span>
            ))}
            <span style={{ display: "block", fontWeight: 300, fontSize: "clamp(1.3rem, 3vw, 2.2rem)", color: "var(--steel)", marginTop: "0.4rem", letterSpacing: "0.1em" }}>
              {profile.title}
            </span>
          </motion.h1>
          <motion.div variants={item} style={{ width: "50px", height: "2px", background: "var(--gold)", margin: "1.5rem 0" }} />
          <motion.p variants={item} style={{ maxWidth: "460px", color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.9, fontWeight: 300 }}>
            {profile.tagline}
          </motion.p>
          <motion.div variants={item} style={{ display: "flex", gap: "0.8rem", marginTop: "2rem", flexWrap: "wrap" }}>
            <a href="#projects" style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--bg-void)", background: "var(--gold)", padding: "0.7rem 1.8rem", borderRadius: "2px", textDecoration: "none" }}>
              View Projects
            </a>
            <a href="#contact" style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-primary)", background: "transparent", padding: "0.7rem 1.8rem", borderRadius: "2px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.14)" }}>
              Contact Me
            </a>
          </motion.div>
          <motion.div variants={item} style={{ display: "flex", gap: "2.5rem", marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid var(--border-subtle)" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "0.3rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* 3D Canvas */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          style={{ height: "500px", position: "relative" }} className="hidden md:block">
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "360px", height: "360px", background: "radial-gradient(circle, rgba(26,63,111,0.32) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <p className="label-mono" style={{ position: "absolute", top: "10px", left: "10px", fontSize: "0.58rem", opacity: 0.4, zIndex: 1 }}>STRUCTURAL — 3D RENDER</p>
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <ambientLight intensity={0.25} />
            <pointLight position={[5, 5, 5]} intensity={1.2} color="#f0a500" />
            <pointLight position={[-4, -4, -4]} intensity={0.5} color="#1a4f8a" />
            <Suspense fallback={null}>
              <WireframeBuilding />
            </Suspense>
          </Canvas>
          {[[true,true,false,false],[true,false,false,true],[false,true,true,false],[false,false,true,true]].map(([t,l,b,r], i) => (
            <div key={i} style={{ position: "absolute", width: "12px", height: "12px", top: t ? 0 : "auto", bottom: b ? 0 : "auto", left: l ? 0 : "auto", right: r ? 0 : "auto", borderTop: t ? "1px solid rgba(240,165,0,0.5)" : "none", borderBottom: b ? "1px solid rgba(240,165,0,0.5)" : "none", borderLeft: l ? "1px solid rgba(240,165,0,0.5)" : "none", borderRight: r ? "1px solid rgba(240,165,0,0.5)" : "none" }} />
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
        <p className="label-mono" style={{ fontSize: "0.55rem", opacity: 0.45 }}>SCROLL</p>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          style={{ width: "1px", height: "30px", background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
      </motion.div>
    </section>
  );
}
