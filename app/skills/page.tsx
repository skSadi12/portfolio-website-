import { PageHero } from "@/components/PageHero";
import { SkillsSection } from "@/components/PortfolioSections";

export default function SkillsPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="Skills"
        title="Full stack, cloud, AI and automation toolkit"
        description="A practical engineering stack for frontend, backend, database, DevOps, VPS, AWS, payment systems, SaaS dashboards, AI workflows, and Electron desktop applications."
      />
      <section className="section compact-section">
        <SkillsSection />
      </section>
    </main>
  );
}
