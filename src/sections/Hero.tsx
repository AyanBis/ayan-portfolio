"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "100+", label: "AI/ML Experiments & Projects", color: "#6366f1", glow: "rgba(99,102,241,0.12)" },
  { value: "2", label: "Ventures Founded", color: "#10b981", glow: "rgba(16,185,129,0.12)" },
  { value: "1", label: "Published Research Paper", color: "#06b6d4", glow: "rgba(6,182,212,0.12)" },
  { value: "1", label: "Research Internship", color: "#8b5cf6", glow: "rgba(139,92,246,0.12)" },
];

const profileItems = [
  {
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    label: "Research Publication",
    value: "69th DAE Symposium on Nuclear Physics",
    color: "#6366f1",
    badge: null,
  },
  {
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
    label: "Research Internship",
    value: "IIT Guwahati",
    color: "#06b6d4",
    badge: "ongoing",
  },
  {
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    label: "Ventures",
    value: "Infiltrix · Preventra",
    color: "#8b5cf6",
    badge: null,
  },
  {
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    label: "Projects",
    value: "100+ AI/ML Experiments",
    color: "#10b981",
    badge: null,
  },
  {
    icon: <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>,
    label: "Education",
    value: "KIIT University · B.Tech CSE (AI/ML) · 2024–2028",
    color: "#f59e0b",
    badge: null,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden flex flex-col"
      style={{
        minHeight: "72vh",
        background: "var(--bg-hero)",
        paddingTop: "88px",
      }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-100" />

      {/* Animated orbs */}
      <div className="orb" style={{ width: "500px", height: "500px", top: "-80px", left: "-120px", background: "radial-gradient(circle, rgba(99,102,241,0.08), transparent 65%)",  }} />
      <div className="orb" style={{ width: "400px", height: "400px", bottom: "0", right: "-80px", background: "radial-gradient(circle, rgba(139,92,246,0.07), transparent 65%)",  }} />
      <div className="orb" style={{ width: "300px", height: "300px", top: "40%", right: "30%", background: "radial-gradient(circle, rgba(6,182,212,0.08), transparent 65%)",  }} />

      {/* Radial vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, rgba(7,8,15,0.7) 100%)" }} />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col justify-center" style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem", flex: 1 }}>
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">

          {/* ── LEFT COLUMN ── */}
          <div>
            {/* Role label */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5"
            >
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase"
                style={{ color: "rgba(165,180,252,0.8)" }}
              >
                <span className="w-4 h-px" style={{ background: "rgba(165,180,252,0.5)" }} />
                AI Researcher • Machine Learning Engineer • Founder
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-bold leading-none tracking-tight mb-6"
              style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
            >
              <span className="gradient-text-name">AYAN</span>
              <br />
              <span className="gradient-text-name">BISWAS</span>
            </motion.h1>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mb-8 space-y-1.5 max-w-lg"
            >
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)", fontWeight: 400 }}>
                Building autonomous intelligence systems for cybersecurity, preventive healthcare, and scientific discovery.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                Founder building AI-native ventures in cybersecurity and preventive healthcare. Published author in nuclear physics research and currently conducting machine learning research at IIT Guwahati.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button
                onClick={() => document.getElementById("research")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  boxShadow: "0 0 24px rgba(99,102,241,0.28), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(99,102,241,0.45), inset 0 1px 0 rgba(255,255,255,0.1)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(99,102,241,0.28), inset 0 1px 0 rgba(255,255,255,0.1)"; }}
              >
                View Research
              </button>
              <button
                onClick={() => document.getElementById("ventures")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 text-sm font-medium rounded-sm border transition-all duration-300"
                style={{ borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.65)", background: "rgba(255,255,255,0.03)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.22)";
                  (e.currentTarget as HTMLElement).style.color = "#fff";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                }}
              >
                Explore Ventures
              </button>
            </motion.div>

            {/* Metric cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.42 + i * 0.07 }}
                  className="relative rounded-sm p-4 cursor-default overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: `1px solid ${m.color}22`,
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = m.glow;
                    (e.currentTarget as HTMLElement).style.borderColor = `${m.color}44`;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${m.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.025)";
                    (e.currentTarget as HTMLElement).style.borderColor = `${m.color}22`;
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, ${m.color}60, transparent)` }} />
                  <div className="text-2xl font-bold mb-1" style={{ color: m.color }}>{m.value}</div>
                  <div className="text-xs leading-tight" style={{ color: "rgba(255,255,255,0.38)", fontWeight: 500 }}>{m.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN — Profile Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div
              className="rounded-sm overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(32px)",
                boxShadow: "0 0 60px rgba(99,102,241,0.06), inset 0 0 40px rgba(255,255,255,0.01)",
              }}
            >
              {/* Header */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.18em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Profile Overview</div>
                  <div className="text-sm font-semibold text-white">Ayan Biswas</div>
                </div>
                <span className="badge-active">Active</span>
              </div>

              {/* Items */}
              <div className="p-3 space-y-1.5">
                {profileItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + i * 0.08 }}
                    className="flex items-start gap-3 p-3 rounded-sm cursor-default transition-all duration-250"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${item.color}0d`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${item.color}25`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.04)";
                    }}
                  >
                    <div className="w-7 h-7 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${item.color}15`, border: `1px solid ${item.color}25`, color: item.color }}>
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-[10px] font-semibold tracking-widest uppercase mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{item.label}</div>
                        {item.badge === "ongoing" && <span className="badge-ongoing" style={{ fontSize: "9px", padding: "2px 7px" }}>Ongoing</span>}
                      </div>
                      <div className="text-xs font-medium text-white/75 leading-snug">{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Subtle accent corner */}
            <div
              className="absolute -top-3 -right-3 w-16 h-16 rounded-sm opacity-20 pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.4), rgba(139,92,246,0.2))", border: "1px solid rgba(99,102,241,0.2)", backdropFilter: "blur(8px)" }}
            />
          </motion.div>
        </div>
      </div>


    </section>
  );
}
