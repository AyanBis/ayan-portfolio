"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const certifications = [
  {
    title: "Gemini Certified Student",
    issuer: "Google for Education",
    program: "Google AI Implementation Program",
    date: "2024",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.1)",
    border: "rgba(99,102,241,0.2)",
    initial: "G",
    issuerColor: "#6366f1",
  },
  {
    title: "Artificial Intelligence Internship",
    issuer: "Industrial AI Program",
    program: "Industrial Program in Artificial Intelligence",
    date: "2024",
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.1)",
    border: "rgba(6,182,212,0.2)",
    initial: "AI",
    issuerColor: "#06b6d4",
  },
  {
    title: "Artificial Intelligence Program",
    issuer: "AI Certification Authority",
    program: "Advanced AI Specialization",
    date: "2024",
    color: "#8b5cf6",
    glow: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.2)",
    initial: "AI",
    issuerColor: "#8b5cf6",
  },
  {
    title: "Machine Learning Foundations",
    issuer: "Technical Certification Board",
    program: "ML Engineering Track",
    date: "2024",
    color: "#10b981",
    glow: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
    initial: "ML",
    issuerColor: "#10b981",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "AI Research Institute",
    program: "Neural Networks & Deep Learning",
    date: "2023",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
    initial: "DL",
    issuerColor: "#f59e0b",
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" ref={ref} className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <div className="section-label mb-4">Credentials</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight">Certifications</h2>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              Formal credentials validating expertise in artificial intelligence, machine learning, and related domains.
            </p>
          </motion.div>

          {/* Certification cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                className="relative rounded-sm overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid ${cert.border}`,
                  transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = cert.glow;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px ${cert.glow}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div
                  className="h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
                />
                <div className="p-7">
                  {/* Issuer logo placeholder + verified badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-sm flex items-center justify-center font-bold text-sm"
                      style={{
                        background: cert.glow,
                        border: `1px solid ${cert.border}`,
                        color: cert.color,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {cert.initial}
                    </div>
                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-semibold"
                      style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.2)",
                        color: "#10b981",
                      }}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Verified
                    </div>
                  </div>

                  {/* Cert name */}
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">{cert.title}</h3>

                  {/* Program */}
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">{cert.program}</p>

                  {/* Issuer + date */}
                  <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="text-xs font-medium" style={{ color: cert.issuerColor, opacity: 0.8 }}>
                      {cert.issuer}
                    </span>
                    <span className="text-xs text-gray-600">{cert.date}</span>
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
