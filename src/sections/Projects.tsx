"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    type: "Cybersecurity AI",
    title: "Infiltrix IDS",
    status: "Active",
    statusColor: "#10b981",
    color: "#ef4444",
    border: "rgba(239,68,68,0.18)",
    glow: "rgba(239,68,68,0.07)",
    problem: "Organizations lack adaptive, AI-driven intrusion detection that evolves with adversarial behavior.",
    solution: "Hybrid ML/DL system for behavioral anomaly detection, threat classification, and explainable alerting.",
    features: ["Real-time behavioral analysis", "Anomaly detection", "Explainable threat alerts", "Adaptive learning"],
    research: "Behavioral modeling using unsupervised learning; knowledge graph-based attribution research.",
    tech: ["Deep Learning", "Behavioral Analytics", "Python", "FastAPI", "Firebase"],
    github: "https://github.com/AyanBis/infiltrix-secure-ai-vision",
  },
  {
    type: "Healthcare AI",
    title: "Preventra AI",
    status: "Active",
    statusColor: "#10b981",
    color: "#10b981",
    border: "rgba(16,185,129,0.18)",
    glow: "rgba(16,185,129,0.07)",
    problem: "No accessible AI tool provides preventive health intelligence that is accurate and clinically interpretable.",
    solution: "Explainable ML models for personalized health risk scoring with clinical-grade transparency.",
    features: ["Risk prediction dashboard", "XAI model explanations", "Personalized recommendations", "Risk trend analysis"],
    research: "Explainability research using SHAP/LIME on healthcare datasets; feature importance analysis.",
    tech: ["XAI", "Scikit-learn", "Next.js", "Firebase", "SHAP"],
    github: "https://github.com/AyanBis",
  },
  {
    type: "Agricultural AI",
    title: "Kisan AI",
    status: "Open Source",
    border: "rgba(245,158,11,0.18)",
    glow: "rgba(245,158,11,0.07)",
    problem: "Indian farmers lack accessible AI tools for early crop disease detection and yield optimization.",
    solution: "Computer vision CNN for crop disease identification with NLP-based farming recommendations.",
    features: ["Crop disease detection", "Yield prediction", "NLP farming advice", "Mobile-first design"],
    research: "Transfer learning on domain-specific agricultural datasets; multilingual NLP for farmer accessibility.",
    tech: ["Computer Vision", "CNN", "NLP", "Python", "Image Recognition"],
    github: "https://github.com/AyanBis/Project-Kisan-AI-Farmer-Assistant",
  },
  {
    type: "Mental Health AI",
    title: "3 AM Buddy",
    status: "Open Source",
    statusColor: "#6366f1",
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.18)",
    glow: "rgba(139,92,246,0.07)",
    problem: "Mental health support is unavailable at 3 AM when people need it most.",
    solution: "Empathetic AI chatbot using NLP and sentiment analysis for 24/7 context-aware mental health support.",
    features: ["Sentiment-aware responses", "Crisis detection", "Empathetic NLP", "Context memory"],
    research: "Sentiment analysis using Transformer models; crisis intervention NLP pattern research.",
    tech: ["NLP", "Sentiment Analysis", "Transformers", "TensorFlow", "Python"],
    github: "https://github.com/AyanBis/3-Am-Buddy-Mental-Health-Bot",
  },
  {
    type: "LLM Engineering",
    title: "AI Personal Finance Advisor",
    status: "Open Source",
    statusColor: "#6366f1",
    color: "#06b6d4",
    border: "rgba(6,182,212,0.18)",
    glow: "rgba(6,182,212,0.07)",
    problem: "Personalized financial advice is expensive and inaccessible to most people.",
    solution: "LLM + RAG pipeline for personalized financial planning, budgeting, and investment guidance.",
    features: ["RAG-powered knowledge base", "Natural language Q&A", "Budget analysis", "Investment guidance"],
    research: "RAG architecture with hallucination mitigation; embedding optimization for financial document retrieval.",
    tech: ["LLMs", "RAG", "LangChain", "OpenAI API", "Python"],
    github: "https://github.com/AyanBis/AI-Personal-Finance-Advisor-FullStack",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-projects)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "450px", height: "450px", top: "50%", right: "-150px", transform: "translateY(-50%)", background: "radial-gradient(circle, rgba(52,211,153,0.05), transparent 70%)",  }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="section-label mb-3">Portfolio</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Featured Projects</h2>
          <p className="text-sm text-white/40 max-w-lg">5 selected builds from 100+ AI/ML experiments — each solving a real problem with research-driven engineering.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.08 }}
              className="relative rounded-sm overflow-hidden group"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${p.border}`,
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = p.glow;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 50px ${p.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-semibold tracking-[0.15em] uppercase px-2 py-1 rounded-sm" style={{ background: `${p.color}12`, border: `1px solid ${p.color}20`, color: p.color }}>{p.type}</span>
                  <span className="text-[9px] font-semibold tracking-[0.12em] uppercase" style={{ color: p.statusColor }}>{p.status}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-4">{p.title}</h3>

                {/* Problem / Solution */}
                <div className="space-y-3 mb-4">
                  <div>
                    <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>Problem</div>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{p.problem}</p>
                  </div>
                  <div>
                    <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>Solution</div>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{p.solution}</p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-3">
                  <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.25)" }}>Features</div>
                  <div className="grid grid-cols-2 gap-1">
                    {p.features.map((f) => (
                      <div key={f} className="flex items-center gap-1.5">
                        <span style={{ color: "#10b981", fontSize: "9px", fontWeight: "bold" }}>✓</span>
                        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.45)" }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Research */}
                <div className="mb-4 p-3 rounded-sm" style={{ background: `${p.color}08`, border: `1px solid ${p.color}15` }}>
                  <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>Research Elements</div>
                  <p className="text-[10px] leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{p.research}</p>
                </div>

                {/* Tech + GitHub */}
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-1">
                    {p.tech.map((t) => (
                      <span key={t} className="text-[9px] px-1.5 py-0.5 rounded-sm" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.35)" }}>{t}</span>
                    ))}
                  </div>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="flex-shrink-0 text-[10px] font-semibold flex items-center gap-1 transition-all duration-200"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = p.color ?? "#fff"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.3)"; }}
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <a href="https://github.com/AyanBis" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm border text-sm font-medium transition-all duration-300"
            style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.02)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.16)"; (e.currentTarget as HTMLElement).style.color = "#fff"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            View All 100+ Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
