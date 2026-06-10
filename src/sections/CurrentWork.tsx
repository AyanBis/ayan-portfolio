"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const cards = [
  {
    id: "infiltrix-card",
    badge: <span className="badge-active">Active Development</span>,
    title: "Infiltrix",
    subtitle: "Cybersecurity Intelligence",
    description: "Autonomous cybersecurity intelligence infrastructure.",
    focus: [
      "Threat Detection",
      "Threat Attribution",
      "Behavioral Intelligence",
      "Threat Intelligence",
      "Adversarial Analytics",
    ],
    note: "Future autonomous defense systems",
    color: "#ef4444",
    glow: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.18)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "preventra-card",
    badge: <span className="badge-active">Active Development</span>,
    title: "Preventra",
    subtitle: "Healthcare Intelligence",
    description: "Preventive healthcare intelligence platform.",
    focus: [
      "Health Risk Prediction",
      "Explainable AI",
      "Personalized Health Intelligence",
      "Clinical Decision Support",
      "Predictive Healthcare",
    ],
    note: null,
    color: "#10b981",
    glow: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.18)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    id: "iit-card",
    badge: <span className="badge-ongoing">Ongoing</span>,
    title: "Research Internship",
    subtitle: "IIT Guwahati",
    description: "Conducting research in machine learning, intelligent systems, experimentation, and applied AI research.",
    focus: [
      "Machine Learning Research",
      "Intelligent Systems",
      "Experimentation",
      "Applied AI Research",
    ],
    note: null,
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.08)",
    border: "rgba(6,182,212,0.18)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: "dae-card",
    badge: <span className="badge-published">Published</span>,
    title: "Research Publication",
    subtitle: "69th DAE Symposium · Nuclear Physics",
    description: "Shell-Driven Features in the β⁻-Decay of Neutron-Rich Iodine Isotopes",
    focus: [
      "Nuclear Structure",
      "Beta Decay",
      "Computational Physics",
      "Shell Model",
    ],
    note: "Proceedings of the 69th DAE Symposium on Nuclear Physics (2025)",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.08)",
    border: "rgba(99,102,241,0.18)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

export default function CurrentWork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="current-work"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-current-work)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "400px", height: "400px", top: "50%", right: "-100px", transform: "translateY(-50%)", background: "radial-gradient(circle, rgba(99,102,241,0.06), transparent 70%)",  }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="section-label mb-3">Status</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Currently Building</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.08 }}
              className="relative rounded-sm overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${card.border}`,
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = card.glow;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${card.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }} />
              <div className="p-5">
                {/* Icon + badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: `${card.color}15`, border: `1px solid ${card.color}25`, color: card.color }}>
                    {card.icon}
                  </div>
                  {card.badge}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white mb-0.5">{card.title}</h3>
                <div className="text-xs font-medium mb-3" style={{ color: `${card.color}99` }}>{card.subtitle}</div>

                {/* Description */}
                <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>{card.description}</p>

                {/* Focus tags */}
                <div className="flex flex-wrap gap-1.5">
                  {card.focus.map((f) => (
                    <span key={f} className="text-[10px] px-2 py-0.5 rounded-sm font-medium" style={{ background: `${card.color}10`, border: `1px solid ${card.color}20`, color: "rgba(255,255,255,0.45)" }}>
                      {f}
                    </span>
                  ))}
                </div>

                {/* Note */}
                {card.note && (
                  <div className="mt-3 pt-3 text-[10px] leading-relaxed" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.28)" }}>
                    {card.note}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
