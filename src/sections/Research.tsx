"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Research() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="research"
      ref={ref}
      className="relative overflow-hidden py-16"
      style={{ background: "var(--bg-research)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "450px", height: "450px", top: "50%", left: "30%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(99,102,241,0.04), transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12"
        >
          <div className="section-label mb-3">Academic</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Research Portfolio</h2>
          <p className="text-sm text-white/40 max-w-lg">Published research and academic contributions in nuclear physics and applied AI.</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, rgba(99,102,241,0.4), rgba(99,102,241,0.1), transparent)" }} />

          <div className="space-y-8">
            {/* Entry 1 — Published Research */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex gap-8"
            >
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-10 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full mt-1 flex-shrink-0" style={{ background: "#6366f1", border: "3px solid rgba(99,102,241,0.25)", boxShadow: "0 0 16px rgba(99,102,241,0.5)" }} />
              </div>

              {/* Card */}
              <div
                className="flex-1 rounded-sm overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  transition: "all 0.35s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.35)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 50px rgba(99,102,241,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.2)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="h-px" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, transparent)" }} />
                <div className="p-7">
                  <div className="flex flex-wrap items-start gap-3 justify-between mb-5">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="badge-published">Published Research</span>
                      <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.3)" }}>2025</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-5 leading-snug">
                    Shell-Driven Features in the β⁻-Decay of Neutron-Rich Iodine Isotopes
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    {[
                      { key: "Published In", val: "Proceedings of the 69th DAE Symposium on Nuclear Physics (2025)" },
                      { key: "Institution", val: "KIIT Deemed to be University" },
                      { key: "Supervisor", val: "Dr. Bidhubhusan Sahu" },
                      { key: "Year", val: "2025" },
                    ].map(({ key, val }) => (
                      <div key={key}>
                        <div className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.28)" }}>{key}</div>
                        <div className="text-sm text-white/70 font-medium">{val}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-5">
                    <div className="text-[9px] font-semibold tracking-[0.18em] uppercase mb-2.5" style={{ color: "rgba(255,255,255,0.28)" }}>Research Areas</div>
                    <div className="flex flex-wrap gap-2">
                      {["Nuclear Physics", "Computational Physics", "Beta Decay", "Shell Model", "Scientific Modelling"].map((t) => (
                        <span key={t} className="text-[10px] px-2.5 py-1 rounded-sm" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", color: "rgba(255,255,255,0.5)" }}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&as_ylo=2025&q=Shell-Driven+Features+in+the+β-Decay+of+Neutron-Rich+Iodine+Isotopes&btnG="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold transition-all duration-200"
                    style={{ color: "#6366f1" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#818cf8"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#6366f1"; }}
                  >
                    View on Google Scholar
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Entry 2 — ASAR 2025 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="relative flex gap-8"
            >
              <div className="flex-shrink-0 w-10 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full mt-1" style={{ background: "#f59e0b", border: "3px solid rgba(245,158,11,0.25)", boxShadow: "0 0 12px rgba(245,158,11,0.4)" }} />
              </div>

              <div
                className="flex-1 rounded-sm overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(245,158,11,0.18)",
                  transition: "all 0.35s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.32)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(245,158,11,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.18)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="h-px" style={{ background: "linear-gradient(90deg, #f59e0b, transparent)" }} />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="badge-presented">Poster Presentation</span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>March 21–22, 2025</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">ASAR 2025</h3>
                  <p className="text-xs font-medium mb-3" style={{ color: "rgba(245,158,11,0.7)" }}>Advances in Societal Applications of Radiation</p>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
                    Presented research on beta decay phenomena and computational nuclear physics to scientists and researchers.
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="text-[9px] font-semibold tracking-[0.15em] uppercase" style={{ color: "rgba(255,255,255,0.28)" }}>Organized by</div>
                    <span className="text-[10px] text-white/50">KIIT Deemed to be University & NAARRI, Mumbai</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Entry 3 — IIT Guwahati */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="relative flex gap-8"
            >
              <div className="flex-shrink-0 w-10 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full mt-1" style={{ background: "#06b6d4", border: "3px solid rgba(6,182,212,0.25)", boxShadow: "0 0 12px rgba(6,182,212,0.4)" }} />
              </div>

              <div
                className="flex-1 rounded-sm overflow-hidden cursor-default"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(6,182,212,0.18)",
                  transition: "all 0.35s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,182,212,0.32)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(6,182,212,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(6,182,212,0.18)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="h-px" style={{ background: "linear-gradient(90deg, #06b6d4, transparent)" }} />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="badge-ongoing">Research Internship · Ongoing</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">IIT Guwahati</h3>
                  <p className="text-xs font-medium mb-3" style={{ color: "rgba(6,182,212,0.7)" }}>Indian Institute of Technology Guwahati</p>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                    Conducting research in machine learning, intelligent systems, experimentation, and applied AI research at one of India's premier technical institutes.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
