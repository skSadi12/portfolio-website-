import { PageHero } from "@/components/PageHero";
import { ProjectsSection } from "@/components/PortfolioSections";
import { ThreeDScene } from "@/components/ThreeDScene";
import { CheckCircle2, Layers3, Rocket, ServerCog } from "lucide-react";

const projectStats = [
  { value: "9+", label: "Project categories" },
  { value: "MERN / PERN", label: "Main stacks" },
  { value: "Cloud", label: "Deployment ready" },
];

const deliverySteps = [
  {
    title: "Discovery",
    description: "Understand workflow, users, roles, data, payment needs, and the first usable version.",
    Icon: Layers3,
  },
  {
    title: "Build",
    description: "Frontend, backend, database, authentication, dashboards, APIs, and integrations.",
    Icon: ServerCog,
  },
  {
    title: "Deploy",
    description: "VPS, AWS, Docker, Nginx, SSL, domain setup, and handover support.",
    Icon: Rocket,
  },
];

export default function ProjectsPage() {
  return (
    <main className="page-main">
      <div className="project-hero-wrap">
        <ThreeDScene />
        <PageHero
          eyebrow="Projects"
          title="3D project gallery for real client systems"
          description="Selected categories from medical systems, payment gateways, formula generators, lead generation, HR, sports, tour management, desktop apps, and SaaS dashboards."
        />
      </div>
      <section className="section compact-section">
        <div className="project-overview">
          {projectStats.map((item) => (
            <div className="project-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
          <div className="project-stack-strip">
            {["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL", "AWS", "Docker"].map((item) => (
              <span key={item}>
                <CheckCircle2 size={15} />
                {item}
              </span>
            ))}
          </div>
        </div>
        <ProjectsSection />
        <div className="project-process">
          <div className="section-heading align-left">
            <p className="eyebrow">Delivery flow</p>
            <h2>Clear process from requirement to launch</h2>
          </div>
          <div className="project-process-grid">
            {deliverySteps.map(({ title, description, Icon }) => (
              <article className="project-process-card depth-card" key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
