"use client";

import React, { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { CharacterHero } from "@/components/CharacterHero";
import { EditorialAbout } from "@/components/EditorialAbout";
import { ResultsArchHub } from "@/components/ResultsArchHub";
import { SkillsOrbitSection } from "@/components/SkillsOrbitSection";
import { SelectedWorkShowcase } from "@/components/SelectedWorkShowcase";
import { ExperienceSection } from "@/components/ExperienceSection";
import { DsaSection } from "@/components/DsaSection";
import { GithubSection } from "@/components/GithubSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import {
  PresentationControls,
  SlideSpec,
  SlideTransition,
} from "@/components/PresentationDeck";

const SLIDES: SlideSpec[] = [
  { id: "home", label: "Intro" },
  { id: "about", label: "About" },
  { id: "results-hub", label: "Highlights" },
  { id: "skills-orbit", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey Book" },
  { id: "dsa", label: "DSA" },
  { id: "github", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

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
        <PresentationControls slides={SLIDES} />
        <Navbar />
        <main>
          {/* Slide 1: Animated 3D Girl Tracking Cursor (Follow always on) */}
          <div className="deck-slide">
            <CharacterHero />
          </div>

          {/* Slide 2: Arch-Framed Editorial About */}
          <SlideTransition>
            <EditorialAbout />
          </SlideTransition>

          {/* Slide 3: "Code that earns real results" Arch Door + 4 Stats */}
          <SlideTransition>
            <div id="results-hub" className="scroll-mt-16">
              <ResultsArchHub />
            </div>
          </SlideTransition>

          {/* Slide 4: Interactive Physics Draggable Skill Orbs */}
          <SlideTransition>
            <div id="skills-orbit" className="scroll-mt-16">
              <SkillsOrbitSection />
            </div>
          </SlideTransition>

          {/* Slide 5: 3D Perspective Screening Carousel + Split Core Projects */}
          <SlideTransition>
            <SelectedWorkShowcase />
          </SlideTransition>

          {/* Slide 6: Interactive 3D Hardcover Journey Book */}
          <SlideTransition>
            <ExperienceSection />
          </SlideTransition>

          {/* Slide 7: Algorithmic Rigor + Animated Count-Up Stats */}
          <SlideTransition>
            <DsaSection />
          </SlideTransition>

          {/* Slide 8: Engineering Progression Timeline (count-only projects) */}
          <SlideTransition>
            <GithubSection />
          </SlideTransition>

          {/* Slide 9: Interactive Beyond the Codebase + Mini-Game + Contact */}
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
