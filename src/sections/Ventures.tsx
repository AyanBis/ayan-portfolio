"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ventures = [
  {
    name: "Infiltrix",
    tagline: "Autonomous Adversarial Intelligence Infrastructure",
    role: "Founder",
    status: "Active Development",
    currentFocus: "Autonomous Threat Intelligence & Behavioral Analytics",
    coreInnovation:
      "Containment-first cybersecurity intelligence architecture combining behavioral analytics, threat attribution, knowledge graphs, and predictive defense.",
    vision:
      "Build a self-evolving autonomous defense infrastructure capable of understanding, predicting, and neutralizing advanced cyber threats.",
    impact:
      "Enterprise-grade autonomous security accessible to organizations of all sizes.",
    focus: [
      "Behavioral Intelligence",
      "Threat Attribution",
      "Adversarial Analytics",
      "Knowledge Graphs",
      "Predictive Security",
    ],
    color: "#ef4444",
    glow: "rgba(239,68,68,0.06)",
    border: "rgba(239,68,68,0.14)",
    topLine: "rgba(239,68,68,0.7)",
  },
  {
    name: "Preventra",
    tagline: "Preventive Healthcare Intelligence Platform",
    role: "Founder",
    status: "Active Development",
    currentFocus: "Preventive Health Intelligence & Risk Prediction",
    coreInnovation:
      "Explainable AI-driven health risk assessment models designed to support early intervention and preventive healthcare.",
    vision:
      "Enable proactive health management through clinically interpretable AI systems.",
    impact:
      "Enabling early intervention that prevents disease progression and reduces healthcare costs.",
    focus: [
      "Health Risk Prediction",
      "Explainable AI",
      "Clinical Decision Support",
      "Personalized Health Intelligence",
      "Preventive Healthcare",
    ],
    color: "#10b981",
    glow: "rgba(16,185,129,0.06)",
    border: "rgba(16,185,129,0.14)",
    topLine: "rgba(16,185,129,0.7)",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: "easeOut" as const },
  }),
};

export default function Ventures() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="ventures"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-ventures)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.3 }} />

      {/* Ambient orbs — static, no animation */}
      <div
        className="orb"
        style={{
          width: "480px",
          height: "480px",
          top: "-60px",
          right: "-120px",
          background: "radial-gradient(circle, rgba(239,68,68,0.04), transparent 70%)",
        }}
      />
      <div
        className="orb"
        style={{
          width: "380px",
          height: "380px",
          bottom: "-60px",
          left: "-80px",
          background: "radial-gradient(circle, rgba(16,185,129,0.04), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10"
        >
          <div className="section-label mb-3">Ventures</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Companies I&apos;m Building
          </h2>
          <p
            className="text-sm max-w-lg leading-relaxed"
            style={{ color: "rgba(255,255,255,0.38)" }}
          >
            Two AI-native ventures at the frontier of autonomous cybersecurity
            and preventive healthcare intelligence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {ventures.map((v, i) => (
            <motion.div
              key={v.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="relative overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.022)",
                border: `1px solid ${v.border}`,
                transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${v.color}30`;
                el.style.boxShadow = `0 20px 50px ${v.glow}`;
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = v.border;
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Top accent line */}
              <div
                className="h-px w-full"
                style={{
                  background: `linear-gradient(90deg, ${v.topLine}, ${v.color}30, transparent)`,
                }}
              />

              <div className="p-7">
                {/* Header row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      {/* Active status badge */}
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1"
                        style={{
                          background: "rgba(16,185,129,0.08)",
                          border: "1px solid rgba(16,185,129,0.2)",
                          color: "#10b981",
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                          style={{ animation: "pulse-dot 2.5s ease-in-out infinite" }}
                        />
                        {v.status}
                      </span>

                      {/* Founder badge */}
                      <span
                        className="text-[10px] font-semibold tracking-[0.12em] uppercase px-2.5 py-1"
                        style={{
                          background: `${v.color}10`,
                          border: `1px solid ${v.color}22`,
                          color: `${v.color}cc`,
                        }}
                      >
                        {v.role}
                      </span>
                    </div>

                    <h3
                      className="text-2xl font-bold tracking-tight mb-1"
                      style={{ color: "#fff", letterSpacing: "-0.02em" }}
                    >
                      {v.name}
                    </h3>
                    <p
                      className="text-xs font-medium"
                      style={{ color: `${v.color}90` }}
                    >
                      {v.tagline}
                    </p>
                  </div>
                </div>

                {/* Current Focus */}
                <div className="mb-5">
                  <div
                    className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-1.5"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    Current Focus
                  </div>
                  <p
                    className="text-sm font-medium"
                    style={{ color: `${v.color}cc` }}
                  >
                    {v.currentFocus}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className="mb-5 h-px"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                />

                {/* Core Innovation */}
                <div className="mb-4">
                  <div
                    className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-1.5"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    Core Innovation
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {v.coreInnovation}
                  </p>
                </div>

                {/* Long-Term Vision */}
                <div className="mb-4">
                  <div
                    className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-1.5"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    Long-Term Vision
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {v.vision}
                  </p>
                </div>

                {/* Impact */}
                <div className="mb-5">
                  <div
                    className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-1.5"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    Impact
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {v.impact}
                  </p>
                </div>

                {/* Key Research Areas */}
                <div>
                  <div
                    className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-2.5"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    Key Research Areas
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {v.focus.map((f) => (
                      <span
                        key={f}
                        className="text-[10px] px-2.5 py-1 font-medium"
                        style={{
                          background: `${v.color}0c`,
                          border: `1px solid ${v.color}1e`,
                          color: "rgba(255,255,255,0.48)",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
