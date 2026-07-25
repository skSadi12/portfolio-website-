import {
  ArrowUpRight,
  Award,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Code2,
  CreditCard,
  Database,
  GraduationCap,
  HeartPulse,
  Layers3,
  LayoutDashboard,
  Map,
  MonitorCog,
  Rocket,
  Server,
  Sparkles,
  Trophy,
  UsersRound,
} from "lucide-react";
import {
  blogs,
  certificates,
  education,
  experience,
  highlights,
  projects,
  skills,
} from "@/data/portfolio";

const iconMap = [Code2, Database, Server, Sparkles, Layers3, Rocket];
const projectIconMap = [
  HeartPulse,
  CreditCard,
  Bot,
  UsersRound,
  BriefcaseBusiness,
  Trophy,
  Map,
  MonitorCog,
  LayoutDashboard,
];

export function AboutSection() {
  return (
    <div className="about-grid">
      <div className="about-copy depth-panel">
        <p>
          I build practical products for businesses that need real workflows, clean dashboards,
          reliable APIs, payment flows, deployment, and automation. My work covers SaaS,
          healthcare, HR, travel, sports, lead generation, AI tools, and Electron desktop apps.
        </p>
        <div className="highlight-grid">
          {highlights.map((item) => (
            <div className="highlight" key={item}>
              <CheckCircle2 size={18} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="about-image-card">
        <div className="about-image-frame">
          <img src="/images/BackyardCricketBatBallStarterKit11.png" alt="Mohammad Shah Israil" />
        </div>
        <div className="about-image-meta">
          <strong>Mohammad Shah Israil</strong>
          <span>Full Stack Developer</span>
        </div>
        <div className="about-image-lines">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export function AboutDetailsSection() {
  const details = [
    {
      title: "Business Systems",
      description: "Dashboards, admin panels, payment flows, reports, role management, and client-ready workflows.",
      Icon: LayoutDashboard,
    },
    {
      title: "Modern Stack",
      description: "React, Next.js, Node.js, MongoDB, PostgreSQL, API design, deployment, and production support.",
      Icon: Code2,
    },
    {
      title: "Delivery Support",
      description: "Planning, clean implementation, server setup, bug fixing, automation, and long-term maintenance.",
      Icon: Rocket,
    },
  ];

  return (
    <div className="about-details-grid">
      {details.map(({ title, description, Icon }) => (
        <article className="about-detail-card depth-card" key={title}>
          <Icon size={24} />
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

export function SkillsSection() {
  return (
    <div className="skills-grid">
      {skills.map((skill, index) => {
        const Icon = iconMap[index] ?? Code2;
        return (
          <div className="skill-card depth-card" key={skill.group}>
            <Icon size={24} />
            <h3>{skill.group}</h3>
            <div className="chip-list">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <div className="split-section">
      <div className="timeline">
        {experience.map((item) => (
          <article className="timeline-item depth-panel" key={`${item.company}-${item.period}`}>
            <span className="timeline-dot" />
            <p className="period">
              <CalendarDays size={15} /> {item.period}
            </p>
            <h3>{item.role}</h3>
            <strong>{item.company}</strong>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <div>
        <div className="edu-list">
          {education.map((item) => (
            <article className="edu-card depth-panel" key={item.institution}>
              <GraduationCap size={22} />
              <div>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <span>{item.period}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="cert-card depth-panel">
          <Award size={24} />
          <h3>Certificates</h3>
          {certificates.map((certificate) => (
            <p key={certificate}>{certificate}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <div className="projects-grid">
      {projects.map((project, index) => {
        const Icon = projectIconMap[index] ?? Layers3;

        return (
          <article className="project-card depth-card" key={project.title}>
            <div className="project-top">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <ArrowUpRight size={18} />
            </div>
            <div className="project-icon">
              <Icon size={24} />
            </div>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="chip-list">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a className="project-card-link" href="/contact">
              Discuss this project <ArrowUpRight size={15} />
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function BlogsSection() {
  return (
    <div className="blog-grid">
      {blogs.map((blog) => (
        <article className="blog-card depth-card" key={blog.title}>
          <BriefcaseBusiness size={20} />
          <h3>{blog.title}</h3>
          <p>{blog.excerpt}</p>
          <a href="/contact">
            Discuss this topic <ArrowUpRight size={15} />
          </a>
        </article>
      ))}
    </div>
  );
}
