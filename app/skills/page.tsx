import { PageHero } from "@/components/PageHero";
import { SkillsSection } from "@/components/PortfolioSections";

export default function SkillsPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="Skills"
title="Modern frontend development toolkit"
description="Focused on building fast, responsive, and accessible web applications with React, Next.js, TypeScript, Tailwind CSS, modern UI libraries, and performance-driven frontend development."/>
      <section className="section compact-section">
        <SkillsSection />
      </section>
    </main>
  );
}
