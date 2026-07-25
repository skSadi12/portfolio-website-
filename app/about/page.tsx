import { PageHero } from "@/components/PageHero";
import { AboutDetailsSection, AboutSection } from "@/components/PortfolioSections";
import { profile } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="About Me"
        title="Developer for real business systems"
        description={profile.summary}
      />
      <section className="section compact-section">
        <AboutSection />
        <AboutDetailsSection />
      </section>
    </main>
  );
}
