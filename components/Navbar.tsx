"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="nav">
        <Link className="brand" href="/" aria-label="Home">
          <span>MSI</span>
          <strong>{profile.domain}</strong>
        </Link>
        <div className="nav-links">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link className={isActive ? "active" : undefined} href={item.href} key={item.href}>
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="nav-actions">
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
          <a href={`https://wa.me/88${profile.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <MessageCircle size={18} />
          </a>
        </div>
      </nav>
    </header>
  );
}
