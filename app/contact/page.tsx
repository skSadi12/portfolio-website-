import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { profile } from "@/data/portfolio";

const projectFit = [
  "MERN / PERN full stack apps",
  "DevOps, VPS, AWS and cloud deployment",
  "AI tools, lead generation and SaaS automation",
  "Medical, HR, sports, tour and payment systems",
];

export default function ContactPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="Contact"
        title="Let's build your next full stack system"
        description="Available for SaaS products, dashboards, AI automation, server deployment, payment gateway integration, and long-term product maintenance."
      />
      <section className="section compact-section contact-page-grid">
        <div className="contact-panel contact-main depth-panel">
          <p className="eyebrow">
            <Sparkles size={16} /> Ready for client work
          </p>
          <h2>Tell me what you want to build. I will help shape the system.</h2>
          <p className="contact-intro">
            Share your idea, workflow, stack preference, deadline, or existing app problem. I can help with planning,
            frontend, backend, deployment, automation, and ongoing product support.
          </p>
          <div className="contact-actions">
            <a className="primary-btn" href={`mailto:${profile.email}`}>
              <Send size={18} /> Email Me
            </a>
            <a className="ghost-btn" href={`https://wa.me/88${profile.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={17} />
            </a>
            <a className="ghost-btn" href={profile.upwork} target="_blank" rel="noreferrer">
              Upwork <ArrowUpRight size={17} />
            </a>
            <a className="ghost-btn" href={profile.fiverr} target="_blank" rel="noreferrer">
              Fiverr <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="availability-bar">
            <span />
            Available for SaaS, dashboards, AI tools and deployment work
          </div>
        </div>

        <aside className="contact-side">
          <div className="contact-panel contact-card depth-panel">
            <h2>Direct Contact</h2>
            <a className="contact-row" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              <span>
                <small>Email</small>
                {profile.email}
              </span>
            </a>
            <a className="contact-row" href={`tel:${profile.phone}`}>
              <Phone size={18} />
              <span>
                <small>Phone</small>
                {profile.phone}
              </span>
            </a>
            <a className="contact-row" href={`https://wa.me/88${profile.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              <span>
                <small>WhatsApp</small>
                {profile.whatsapp}
              </span>
            </a>
            <a className="contact-row" href={profile.upwork} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={18} />
              <span>
                <small>Upwork</small>
                View Profile
              </span>
            </a>
            <a className="contact-row" href={profile.fiverr} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={18} />
              <span>
                <small>Fiverr</small>
                View Profile
              </span>
            </a>
            <p className="contact-row static">
              <MapPin size={18} />
              <span>
                <small>Location</small>
                {profile.location}
              </span>
            </p>
          </div>

          <div className="contact-panel contact-card depth-panel">
            <h2>Project Fit</h2>
            <div className="fit-list">
              {projectFit.map((item) => (
                <p key={item}>
                  <CheckCircle2 size={17} /> {item}
                </p>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
