import { PageHero } from "@/components/PageHero";
import { BlogsSection } from "@/components/PortfolioSections";

export default function BlogsPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="Blogs"
        title="Technical writing ideas for the portfolio"
        description="Blog topics that show your process, technical range, client experience, deployment knowledge, SaaS thinking, and AI automation skill."
      />
      <section className="section compact-section">
        <BlogsSection />
      </section>
    </main>
  );
}
