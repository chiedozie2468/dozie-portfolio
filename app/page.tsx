"use client";

import { SmoothScrollController } from "@/components/motion/smooth-scroll-controller";
import { StudioAmbientBg } from "@/components/motion/studio-ambient-bg";
import { StudioFoldSheet } from "@/components/motion/studio-motion";
import { StudioSplashScreen } from "@/components/motion/studio-splash-screen";
import { AboutSection } from "@/components/sections/about-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SelectedWorkSection } from "@/components/sections/selected-work-section";
import { usePortfolioData } from "@/lib/hooks/use-portfolio-data";

export default function Home() {
  const { projects, capabilities, siteSettings, connectionState } =
    usePortfolioData();

  return (
    <div className="relative flex flex-col">
      {/* Kinetic Blur-Glass + Particle Word Splash Screen on entry */}
      <StudioSplashScreen />

      {/* Smooth damped mouse-wheel glide so sections transition calmly beat-by-beat */}
      <SmoothScrollController />

      {/* Blurred matte dark-glass Hero portrait (30% opacity, no text) persisted behind dark sections */}
      <StudioAmbientBg />

      {/* 1. Sticky Hero: Chiedozie rises upward while screen softens into blur-glass (no shrinking!) */}
      <HeroSection
        connectionState={connectionState}
        siteSettings={siteSettings}
        projects={projects}
      />

      {/* 2. Layered Studio Sheets rising cleanly up to cover the Hero */}
      <div className="relative z-20 -mt-[8svh] flex flex-col md:-mt-[16svh]">
        <StudioFoldSheet zIndex={20} variant="butter">
          <SelectedWorkSection projects={projects} />
        </StudioFoldSheet>

        <StudioFoldSheet
          zIndex={30}
          variant="dark"
          className="-mt-8 sm:-mt-11"
        >
          <AboutSection />
        </StudioFoldSheet>

        <StudioFoldSheet zIndex={40} variant="dark">
          <CapabilitiesSection capabilities={capabilities} />
        </StudioFoldSheet>

        <StudioFoldSheet zIndex={50} variant="dark" isLast>
          <ContactSection />
        </StudioFoldSheet>
      </div>
    </div>
  );
}
