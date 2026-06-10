"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const achievements = [
  {
    category: "Research",
    title: "Published Research Author",
    detail: "69th DAE Symposium on Nuclear Physics",
    meta: "2025 · KIIT Deemed to be University",
    badge: <span className="badge-published">Published</span>,
    color: "#6366f1",
    border: "rgba(99,102,241,0.18)",
    glow: "rgba(99,102,241,0.08)",
    icon: "📄",
  },
  {
    category: "Research",
    title: "Research Intern",
    detail: "IIT Guwahati",
    meta: "Indian Institute of Technology Guwahati",
    badge: <span className="badge-ongoing">Ongoing</span>,
    color: "#06b6d4",
    border: "rgba(6,182,212,0.18)",
    glow: "rgba(6,182,212,0.08)",
    icon: "🔬",
  },
  {
    category: "Certification",
    title: "Gemini Certified Student",
    detail: "Google for Education",
    meta: "Google AI Implementation Program",
    badge: null,
    color: "#10b981",
    border: "rgba(16,185,129,0.18)",
    glow: "rgba(16,185,129,0.08)",
    icon: "G",
    isText: true,
  },
  {
    category: "Program",
    title: "Google AI Implementation Program 2026",
    detail: "Google for Education",
    meta: "AI for Education Initiative",
    badge: null,
    color: "#10b981",
    border: "rgba(16,185,129,0.18)",
    glow: "rgba(16,185,129,0.08)",
    icon: "🎓",
  },
  {
    category: "Certification",
    title: "Artificial Intelligence Internship",
    detail: "Personifwy",
    meta: "Industrial AI Program",
    badge: null,
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.18)",
    glow: "rgba(139,92,246,0.08)",
    icon: "⚡",
  },
  {
    category: "Certification",
    title: "Artificial Intelligence Industrial Program",
    detail: "Personifwy",
    meta: "Advanced AI Specialization",
    badge: null,
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.18)",
    glow: "rgba(139,92,246,0.08)",
    icon: "🏭",
  },
  {
    category: "Certification",
    title: "Artificial Intelligence Program",
    detail: "Alcheringa · IIT Guwahati",
    meta: "Technical Festival AI Track",
    badge: null,
    color: "#f59e0b",
    border: "rgba(245,158,11,0.18)",
    glow: "rgba(245,158,11,0.08)",
    icon: "🤖",
  },
  {
    category: "Milestone",
    title: "100+ AI/ML Projects",
    detail: "Self-Driven Research & Engineering",
    meta: "Across cybersecurity, healthcare, NLP, CV, and scientific computing",
    badge: null,
    color: "#ef4444",
    border: "rgba(239,68,68,0.18)",
    glow: "rgba(239,68,68,0.08)",
    icon: "💡",
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-achievements)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "400px", height: "400px", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(245,158,11,0.04), transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="section-label mb-3">Milestones</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Achievements & Certifications</h2>
          <p className="text-sm text-white/40 max-w-lg">Key accomplishments across research, entrepreneurship, and AI engineering — achieved during undergraduate studies.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.06 + i * 0.06 }}
              className="relative rounded-sm overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${a.border}`,
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = a.glow;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${a.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${a.color}, transparent)` }} />
              <div className="p-5">
                {/* Category + badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-semibold tracking-[0.15em] uppercase" style={{ color: a.color, opacity: 0.7 }}>{a.category}</span>
                  {a.badge}
                  {!a.badge && (
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-semibold" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", color: "#10b981" }}>
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      Verified
                    </div>
                  )}
                </div>

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center mb-4 text-xl"
                  style={{ background: `${a.color}12`, border: `1px solid ${a.color}20` }}
                >
                  {a.isText
                    ? <span className="font-bold text-sm" style={{ color: a.color }}>{a.icon}</span>
                    : <span>{a.icon}</span>
                  }
                </div>

                <h3 className="text-sm font-bold text-white mb-1.5 leading-snug">{a.title}</h3>
                <p className="text-xs font-medium mb-1" style={{ color: a.color, opacity: 0.75 }}>{a.detail}</p>
                <p className="text-[10px] leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>{a.meta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
