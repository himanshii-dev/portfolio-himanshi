"use client";

import React, { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { CharacterHero } from "@/components/CharacterHero";
import { EditorialAbout } from "@/components/EditorialAbout";
import { ResultsArchHub } from "@/components/ResultsArchHub";
import { RazorpayWorkspace } from "@/components/RazorpayWorkspace";
import { SkillsOrbitSection } from "@/components/SkillsOrbitSection";
import { SelectedWorkShowcase } from "@/components/SelectedWorkShowcase";
import { ExperienceSection } from "@/components/ExperienceSection";
import { DsaSection } from "@/components/DsaSection";
import { GithubSection } from "@/components/GithubSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function PortfolioApp() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".eyebrow").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -10 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        className="relative min-h-screen bg-bg text-ink"
      >
        <Navbar />
        <main>
          {/* Reel 1 Signature: Animated 3D Girl Tracking Cursor */}
          <CharacterHero />

          {/* Reel 2 Signature: Sky-Blue Arch-Framed Editorial About */}
          <EditorialAbout />

          {/* Reel 2 Signature: Dark "Code that earns real results" Arch Door + 4 Stats */}
          <ResultsArchHub />

          {/* Razorpay AI Builders Signature: Dark Dot-Matrix Interactive Workspace */}
          <RazorpayWorkspace />

          {/* Reel 2 Signature: Interactive Physics Draggable Skill Orbs */}
          <SkillsOrbitSection />

          {/* Reel 2 Signature: 3D Perspective Screening Carousel + Split Core Projects */}
          <SelectedWorkShowcase />

          {/* Reel 2 Cinematic Screening Stage: Experience, Community & Recognition */}
          <ExperienceSection />

          {/* Dedicated Problem Solving & DSA Precision Showcase */}
          <DsaSection />

          {/* Verified Live GitHub Showcase (himanshii-dev) */}
          <GithubSection />

          {/* Beyond Code & Contact */}
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
