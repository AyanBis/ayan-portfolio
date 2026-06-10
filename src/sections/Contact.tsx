"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const channels = [
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    label: "Email",
    value: "biswasayan418@gmail.com",
    href: "mailto:biswasayan418@gmail.com",
    color: "#6366f1",
    border: "rgba(99,102,241,0.18)",
    glow: "rgba(99,102,241,0.08)",
  },
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>,
    label: "LinkedIn",
    value: "Ayan Biswas",
    href: "https://www.linkedin.com/in/ayan-biswas-929082322/",
    color: "#06b6d4",
    border: "rgba(6,182,212,0.18)",
    glow: "rgba(6,182,212,0.08)",
  },
  {
    icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>,
    label: "GitHub",
    value: "AyanBis · 100+ Projects",
    href: "https://github.com/AyanBis",
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.18)",
    glow: "rgba(139,92,246,0.08)",
  },
];

const openTo = [
  "Research Collaborations",
  "Machine Learning Internships",
  "AI Research Opportunities",
  "Technical Discussions",
  "Cybersecurity Research",
  "Healthcare AI Research",
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden pt-16 pb-0"
      style={{ background: "var(--bg-contact)" }}
    >
      <div className="absolute inset-0 grid-bg" style={{ opacity: 0.25 }} />
      <div className="orb" style={{ width: "500px", height: "500px", bottom: "-150px", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(99,102,241,0.06), transparent 70%)" }} />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div className="section-label mb-3 justify-center flex">Contact</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Let's Connect</h2>
          <p className="text-sm text-white/40 max-w-lg mx-auto leading-relaxed">
            Open to research collaborations, ML internships, AI research opportunities, and technical discussions.
          </p>
        </motion.div>

        {/* Contact channels */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("mailto") ? undefined : "_blank"}
              rel={c.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="relative rounded-sm overflow-hidden text-center block"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${c.border}`,
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = c.glow;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${c.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="h-px" style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />
              <div className="p-6">
                <div className="w-11 h-11 rounded-sm flex items-center justify-center mx-auto mb-4" style={{ background: `${c.color}12`, border: `1px solid ${c.color}22`, color: c.color }}>
                  {c.icon}
                </div>
                <div className="text-sm font-bold text-white mb-1">{c.label}</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Open To */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35 }}
          className="rounded-sm overflow-hidden mb-10"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="h-px" style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.5), rgba(139,92,246,0.3), transparent)" }} />
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge-active">Available</span>
              <div className="text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>Open to</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {openTo.map((item) => (
                <span key={item} className="text-xs px-3 py-1.5 rounded-sm font-medium" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", color: "rgba(255,255,255,0.55)" }}>
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Based in India · Open to Remote & Relocation
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              © 2026 Ayan Biswas. All Rights Reserved. &nbsp;·&nbsp; AI Researcher · Machine Learning Engineer · Founder
            </div>
            <div className="flex items-center gap-5 text-xs">
              {[
                { label: "Research", id: "research" },
                { label: "Ventures", id: "ventures" },
                { label: "Projects", id: "projects" },
              ].map((l) => (
                <button key={l.id} onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" })}
                  className="text-white/25 hover:text-white/70 transition-colors duration-200">
                  {l.label}
                </button>
              ))}
              <a href="https://github.com/AyanBis" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-white/70 transition-colors duration-200">GitHub</a>
              <a href="https://www.linkedin.com/in/ayan-biswas-929082322/" target="_blank" rel="noopener noreferrer" className="text-white/25 hover:text-white/70 transition-colors duration-200">LinkedIn</a>
            </div>
          </div>
        </div>
      </motion.footer>
    </section>
  );
}
