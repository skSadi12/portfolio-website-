import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { profile } from "@/data/portfolio";

const projectFit = [
  "Responsive business websites",
  "Modern React & Next.js applications",
  "Landing pages and portfolio websites",
  "Admin dashboards and frontend UI development",
];

export default function ContactPage() {
  return (
    <main className="page-main">
      <PageHero
  eyebrow="Contact"
  title="Let's build your next frontend project"
  description="Available for responsive websites, React & Next.js applications, modern UI development, landing pages, dashboards, and long-term frontend collaboration."
/>
      <section className="section compact-section contact-page-grid">
        <div className="contact-panel contact-main depth-panel">
          <p className="eyebrow">
            <Sparkles size={16} /> Ready for client work
          </p>
          <h2>Tell me what you want to build. I will help shape the system.</h2>
          <p className="contact-intro">
  Share your project idea, design, feature requirements, or frontend challenges. I can help build responsive, high-performance React and Next.js applications with modern UI, clean code, and an excellent user experience.
</p>
          <div className="contact-actions">
            <a className="primary-btn" href={`mailto:${profile.email}`}>
              <Send size={18} /> Email Me
            </a>
            <a className="ghost-btn" href={`https://wa.me/88${profile.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={17} />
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
