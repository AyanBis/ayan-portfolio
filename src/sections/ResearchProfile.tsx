"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const domains = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Machine Learning",
    description: "Developing predictive systems using supervised, unsupervised, deep learning, and hybrid AI approaches.",
    focusAreas: ["Classification", "Anomaly Detection", "Feature Engineering", "Optimization", "Explainability"],
    color: "#6366f1",
    glow: "rgba(99,102,241,0.12)",
    border: "rgba(99,102,241,0.2)",
    gradient: "linear-gradient(135deg, rgba(99,102,241,0.15), transparent)",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Cybersecurity Intelligence",
    description: "Building autonomous cybersecurity systems capable of identifying, analyzing, and responding to adversarial activity.",
    focusAreas: ["Intrusion Detection", "Threat Intelligence", "Attribution", "Behavioral Analytics", "Autonomous Defense"],
    color: "#ef4444",
    glow: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.2)",
    gradient: "linear-gradient(135deg, rgba(239,68,68,0.12), transparent)",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Healthcare Intelligence",
    description: "Developing predictive healthcare systems focused on prevention, explainability, and intelligent decision support.",
    focusAreas: ["Risk Prediction", "Health Scoring", "Explainable AI", "Clinical Decision Support"],
    color: "#10b981",
    glow: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.2)",
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.12), transparent)",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    title: "Scientific Research",
    description: "Researching computational models in nuclear physics and intelligent systems at the intersection of science and AI.",
    focusAreas: ["Nuclear Structure", "Beta Decay", "Computational Modeling", "Scientific Analysis"],
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.2)",
    gradient: "linear-gradient(135deg, rgba(6,182,212,0.12), transparent)",
  },
];

export default function ResearchProfile() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="research-profile" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background orb */}
      <div
        className="orb"
        style={{
          width: "500px",
          height: "500px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          background: "radial-gradient(circle, rgba(99,102,241,0.06), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="section-label mb-4">Research & Engineering</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight tracking-tight">
              Research & Engineering Profile
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed" style={{ fontWeight: 400 }}>
              Combining scientific research, artificial intelligence, and intelligent system design
              to solve complex real-world problems.
            </p>
          </motion.div>

          {/* Domain cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {domains.map((domain, index) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group relative rounded-sm overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${domain.border}`,
                  transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = domain.glow;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${domain.glow}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${domain.color}, transparent)` }}
                />

                <div className="p-8">
                  {/* Icon + title */}
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className="w-12 h-12 flex items-center justify-center rounded-sm flex-shrink-0"
                      style={{
                        background: domain.glow,
                        border: `1px solid ${domain.border}`,
                        color: domain.color,
                      }}
                    >
                      {domain.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{domain.title}</h3>
                      <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: domain.color, opacity: 0.7 }}>
                        Focus Domain
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed text-sm">{domain.description}</p>

                  {/* Focus areas */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 tracking-widest uppercase mb-3">Focus Areas</div>
                    <div className="flex flex-wrap gap-2">
                      {domain.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-sm"
                          style={{
                            background: `${domain.glow}`,
                            border: `1px solid ${domain.border}`,
                            color: "rgba(255,255,255,0.6)",
                          }}
                        >
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: domain.color }}
                          />
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
