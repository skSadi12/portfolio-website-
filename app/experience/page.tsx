import { PageHero } from "@/components/PageHero";
import { ExperienceSection } from "@/components/PortfolioSections";

export default function ExperiencePage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="Experience"
        title="Remote teams, marketplaces and product delivery"
        description="Experience across Canadian remote work, DRT Tech, Admerk Corp, Fiverr Level 2 selling, Upwork projects, and long-term client product development."
      />
      <section className="section compact-section">
        <ExperienceSection />
      </section>
    </main>
  );
}
