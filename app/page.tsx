import Link from "next/link";
import { ArrowUpRight, Bot, Braces, CheckCircle2, Code2, LayoutDashboard, Rocket, Server, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import { PageTransition, SectionAnimation, StaggerContainer, StaggerItem } from "@/components/PageTransition";
import { lazy, Suspense } from "react";

const homeServices = [
  {
    title: "Full Stack Web Apps",
    description: "Modern React, Next.js, Node.js, API, authentication, dashboards, and business workflows.",
    Icon: Code2,
  },
  {
    title: "SaaS & Admin Systems",
    description: "Role-based dashboards, subscriptions, reports, payment flows, and production-ready panels.",
    Icon: LayoutDashboard,
  },
  {
    title: "AI Automation",
    description: "Lead tools, formula generators, smart workflows, content helpers, and practical AI features.",
    Icon: Bot,
  },
];

const stackItems = ["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL", "AWS / VPS"];

export default function Home() {
  return (
    <PageTransition>
      <main>
        <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} /> Professional Full Stack Developer
          </p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="lead">{profile.tagline}</p>
          <div className="hero-actions">
            <Link className="primary-btn" href="/projects">
              Explore Projects <ArrowUpRight size={18} />
            </Link>
            <Link className="ghost-btn" href="/contact">
              Hire Me
            </Link>
          </div>
          <div className="stats">
            <div>
              <strong>{profile.experience}</strong>
              <span>Experience</span>
            </div>
            <div>
              <strong>30+</strong>
              <span>Project Types</span>
            </div>
            <div>
              <strong>Level 2</strong>
              <span>Fiverr Seller</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Professional developer profile">
          <div className="profile-shell">
            <div className="profile-photo">
              <img src="/images/BackyardCricketBatBallStarterKit11.png" alt="Mohammad Shah Israil - Full Stack Developer" />
            </div>
          </div>
        </div>
      </section>

      <SectionAnimation>
        <section className="section home-content-section">
        <StaggerContainer>
          <div className="section-heading">
            <p className="eyebrow">
              <Rocket size={16} /> What I can build
            </p>
            <h2>From idea to deployed business system</h2>
          </div>
          <div className="home-service-grid">
            {homeServices.map(({ title, description, Icon }) => (
              <StaggerItem key={title}>
                <article className="home-service-card depth-card">
                  <Icon size={25} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </section>
      </SectionAnimation>

      <SectionAnimation>
        <section className="section home-stack-section">
        <div className="home-stack-panel">
          <div>
            <p className="eyebrow">
              <Braces size={16} /> Tech stack
            </p>
            <h2>Clean code, strong backend, smooth deployment.</h2>
            <p>
              I focus on practical architecture: fast frontend, reliable API, clean database design,
              and deployment support so the product can actually run for real clients.
            </p>
          </div>
          <div className="home-stack-list">
            {stackItems.map((item) => (
              <span key={item}>
                <CheckCircle2 size={16} />
                {item}
              </span>
            ))}
          </div>
        </div>
        </section>
      </SectionAnimation>
      </main>
    </PageTransition>
  );
}
