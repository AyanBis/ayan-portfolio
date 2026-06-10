"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "100+", label: "AI Projects Built", color: "#6366f1" },
  { value: "2", label: "Ventures Founded", color: "#10b981" },
  { value: "1", label: "Published Research", color: "#06b6d4" },
  { value: "IIT", label: "Research Internship", color: "#8b5cf6" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-32 relative overflow-hidden">
      <div
        className="orb"
        style={{
          width: "500px",
          height: "500px",
          top: "50%",
          left: "-100px",
          transform: "translateY(-50%)",
          background: "radial-gradient(circle, rgba(99,102,241,0.05), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="section-label mb-4">About</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
                Building the future of intelligent systems
              </h2>

              <div className="space-y-5 text-gray-400 leading-relaxed">
                <p>
                  I'm an AI Researcher and Founder with a focus on autonomous intelligence systems —
                  specifically in cybersecurity and preventive healthcare. With 100+ projects built across my learning
                  journey, I combine deep technical engineering with applied research methodology.
                </p>
                <p>
                  My expertise spans Machine Learning, Deep Learning, NLP, Transformers, LLMs, GenAI, RAG,
                  and Agentic AI. I architect systems that solve real problems — from autonomous intrusion detection
                  to explainable clinical decision support.
                </p>
                <p>
                  In parallel, I contribute to academic research in nuclear physics, with a published paper in
                  the 69th DAE Symposium on Nuclear Physics (2025) and a poster presentation at ASAR 2025.
                  I am currently a Research Intern at IIT Guwahati, conducting ongoing research in machine learning
                  and intelligent systems.
                </p>
              </div>
            </motion.div>

            {/* Right — Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="relative rounded-sm overflow-hidden p-6 cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid rgba(255,255,255,0.08)`,
                    transition: "all 0.4s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${stat.color}40`;
                    (e.currentTarget as HTMLElement).style.background = `${stat.color}08`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  }}
                >
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ background: `linear-gradient(90deg, ${stat.color}60, transparent)` }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
