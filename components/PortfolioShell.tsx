"use client";

import { useState } from "react";
import type { ExperienceItem } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutSection } from "./AboutSection";
import { ExperienceShowcase } from "./ExperienceShowcase";
import { MunShowcase } from "./MunShowcase";
import { CredentialsSection } from "./CredentialsSection";
import { EducationSection } from "./EducationSection";
import { Footer } from "./Footer";
import { ExperienceModal } from "./ExperienceModal";
import { ContactDrawer } from "./ContactDrawer";
import { KineticMarquee } from "./MotionPrimitives";

const PRIMARY_TICKER = [
  "CS Academy · Erode",
  "Business & Strategy",
  "HMUN India '25 & '26",
  "TEAM-BHP.com",
  "White Rock Minerals",
  "Vignesh Trading Co.",
  "Finance & Tech",
];

const DIPLOMACY_TICKER = [
  "UNDP · Microfinance",
  "04 MUN Conferences",
  "Google CM360 Certified",
  "HP LIFE AI for Business",
  "Grade X · 94%",
  "Entrepreneurship",
];

export function PortfolioShell() {
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main className="flex-1">
        <Hero onOpenContact={() => setContactOpen(true)} />
        <KineticMarquee items={PRIMARY_TICKER} accent="rosso" />
        <AboutSection />
        <ExperienceShowcase onSelectExperience={setSelectedExperience} />
        <KineticMarquee items={DIPLOMACY_TICKER} accent="carbon" />
        <MunShowcase />
        <CredentialsSection />
        <EducationSection />
      </main>
      <Footer onOpenContact={() => setContactOpen(true)} />

      <ExperienceModal
        item={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
      <ContactDrawer
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
