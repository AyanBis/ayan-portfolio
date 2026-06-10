"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const expertise = [
  {
    title: "Machine Learning Engineering",
    overview: "Designing, training, and deploying ML models for real-world predictive and classification tasks.",
    applications: ["Threat Detection", "Health Risk Prediction", "Anomaly Detection", "Predictive Analytics"],
    tools: ["Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy"],
    usage: "Applied across Infiltrix IDS and Preventra health scoring systems.",
    color: "#6366f1",
    border: "rgba(99,102,241,0.18)",
    glow: "rgba(99,102,241,0.08)",
  },
  {
    title: "Deep Learning Systems",
    overview: "Building neural network architectures for complex pattern recognition across security and healthcare domains.",
    applications: ["Behavioral Modeling", "Image Analysis", "Sequence Modeling", "Representation Learning"],
    tools: ["PyTorch", "TensorFlow", "Keras", "CUDA", "Weights & Biases"],
    usage: "Core component of Infiltrix behavioral intelligence and Preventra risk models.",
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.18)",
    glow: "rgba(139,92,246,0.08)",
  },
  {
    title: "Cybersecurity Intelligence",
    overview: "Developing AI-powered threat detection, attribution, and behavioral analytics systems.",
    applications: ["Intrusion Detection", "Threat Attribution", "Behavioral Analytics", "Anomaly Detection"],
    tools: ["Network Analysis", "Graph ML", "FastAPI", "Firebase", "Python"],
    usage: "Primary domain of Infiltrix — autonomous cybersecurity intelligence infrastructure.",
    color: "#ef4444",
    border: "rgba(239,68,68,0.18)",
    glow: "rgba(239,68,68,0.08)",
  },
  {
    title: "Healthcare AI",
    overview: "Applying machine learning and explainable AI to preventive health risk assessment and clinical intelligence.",
    applications: ["Risk Prediction", "Health Scoring", "Clinical Decision Support", "Preventive Intelligence"],
    tools: ["XAI (SHAP, LIME)", "Scikit-learn", "Next.js", "Firebase", "Python"],
    usage: "Core domain of Preventra — preventive healthcare intelligence platform.",
    color: "#10b981",
    border: "rgba(16,185,129,0.18)",
    glow: "rgba(16,185,129,0.08)",
  },
  {
    title: "Natural Language Processing",
    overview: "Designing LLM pipelines, RAG systems, and agentic AI frameworks for language understanding tasks.",
    applications: ["RAG Systems", "Agentic AI", "Semantic Search", "Text Classification"],
    tools: ["LangChain", "OpenAI API", "Hugging Face", "spaCy", "BERT"],
    usage: "Applied in AI Personal Finance Advisor (RAG) and 3 AM Buddy (NLP chatbot).",
    color: "#06b6d4",
    border: "rgba(6,182,212,0.18)",
    glow: "rgba(6,182,212,0.08)",
  },
  {
    title: "Computer Vision",
    overview: "Implementing real-time image analysis for security monitoring, agricultural intelligence, and safety detection.",
    applications: ["Object Detection", "Threat Monitoring", "Medical Imaging", "Safety Systems"],
    tools: ["OpenCV", "TensorFlow.js", "YOLO", "CNN", "PIL"],
    usage: "Applied in Infiltrix vision demo, Kisan AI crop detection, and fire detection systems.",
    color: "#f59e0b",
    border: "rgba(245,158,11,0.18)",
    glow: "rgba(245,158,11,0.08)",
  },
  {
    title: "Research & Scientific Computing",
    overview: "Applying computational methods to nuclear physics research and scientific modelling.",
    applications: ["Nuclear Structure Analysis", "Beta Decay Modeling", "Statistical Analysis", "Scientific Visualization"],
    tools: ["Python", "SciPy", "NumPy", "Jupyter", "LaTeX"],
    usage: "Published research at 69th DAE Symposium. Ongoing research at IIT Guwahati.",
    color: "#a78bfa",
    border: "rgba(167,139,250,0.18)",
    glow: "rgba(167,139,250,0.08)",
  },
  {
    title: "AI Product Development",
    overview: "Building full-stack AI-powered applications from research prototype to working product.",
    applications: ["System Architecture", "API Design", "Frontend Integration", "Cloud Deployment"],
    tools: ["Next.js", "FastAPI", "Firebase", "Docker", "REST APIs"],
    usage: "All ventures and projects — bridging AI research with production-ready software.",
    color: "#34d399",
    border: "rgba(52,211,153,0.18)",
    glow: "rgba(52,211,153,0.08)",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="expertise"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-expertise)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "450px", height: "450px", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(99,102,241,0.04), transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="section-label mb-3">Capabilities</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Core Expertise</h2>
          <p className="text-sm text-white/40 max-w-lg">Deep, applied expertise across AI research, engineering, and scientific computing — built through 100+ projects, published research, and active ventures.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.06 + i * 0.06 }}
              className="relative rounded-sm overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${e.border}`,
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(el) => {
                (el.currentTarget as HTMLElement).style.background = e.glow;
                (el.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (el.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${e.glow}`;
              }}
              onMouseLeave={(el) => {
                (el.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                (el.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (el.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${e.color}, transparent)` }} />
              <div className="p-5">
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{e.title}</h3>
                <p className="text-[11px] leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.38)" }}>{e.overview}</p>

                <div className="mb-3">
                  <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>Application Areas</div>
                  <div className="space-y-1">
                    {e.applications.map((a) => (
                      <div key={a} className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: e.color, opacity: 0.7 }} />
                        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.45)" }}>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>Tools</div>
                  <div className="flex flex-wrap gap-1">
                    {e.tools.map((t) => (
                      <span key={t} className="text-[9px] px-1.5 py-0.5 rounded-sm" style={{ background: `${e.color}10`, border: `1px solid ${e.color}18`, color: "rgba(255,255,255,0.4)" }}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>Real-World Usage</div>
                  <p className="text-[10px] leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>{e.usage}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
