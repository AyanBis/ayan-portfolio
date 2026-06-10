"use client";

import { useEffect, useRef } from "react";
import Hero from "@/sections/Hero";
import CurrentWork from "@/sections/CurrentWork";
import Ventures from "@/sections/Ventures";
import Skills from "@/sections/Skills";
import Research from "@/sections/Research";
import Projects from "@/sections/Projects";
import Achievements from "@/sections/Achievements";
import Contact from "@/sections/Contact";
import Navigation from "@/components/Navigation";

function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!spotRef.current) return;
      spotRef.current.style.left = `${e.clientX}px`;
      spotRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={spotRef}
      className="cursor-spotlight"
      aria-hidden="true"
    />
  );
}

export default function Home() {
  return (
    <main style={{ fontFamily: "Inter, sans-serif", background: "var(--bg-hero)" }}>
      {/* Living background grid */}
      <div className="bg-grid" aria-hidden="true" />

      {/* Cursor spotlight */}
      <CursorSpotlight />

      <Navigation />
      <Hero />
      <CurrentWork />
      <Ventures />
      <Skills />
      <Research />
      <Projects />
      <Achievements />
      <Contact />
    </main>
  );
}
