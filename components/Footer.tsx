"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const services = [
  "Clinic Websites",
  "WhatsApp Automation",
  "AI Marketing",
  "Workflow Automation",
  "Analytics Dashboard",
];

const specialties = [
  "Dermatology",
  "ENT",
  "Orthopaedics",
  "Physiotherapy",
  "Cardiology",
  "View all 8+",
];

const company = [
  { label: "About ClinZX", href: "#" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book a Demo", href: "#" },
  { label: "Contact Us", href: "#" },
];

const socials = [
  {
    href: "#",
    label: "LinkedIn",
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    href: "#",
    label: "Instagram",
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    href: "#",
    label: "Twitter/X",
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    href: "#",
    label: "YouTube",
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0B1629"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0B1629" }}>
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-1">
            <div
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
            >
              <span className="text-white">Clin</span>
              <span style={{ color: "#00C6B3" }}>ZX</span>
            </div>
            <p className="text-sm mb-5 leading-relaxed" style={{ color: "#8A97BA" }}>
              Empowering India's Doctors with AI
            </p>
            <div className="flex gap-3 mb-5">
              {socials.map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.07)", color: "#8A97BA" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#00C6B3";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#070D1B";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#8A97BA";
                  }}
                >
                  {svg}
                </a>
              ))}
            </div>
            <p className="text-xs" style={{ color: "#4A5578" }}>
              🇮🇳 Made with ❤️ in India
            </p>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}>
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="text-sm transition-colors hover:text-[#00C6B3]"
                    style={{ color: "#8A97BA" }}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Specialties */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}>
              Specialties
            </h4>
            <ul className="space-y-2.5">
              {specialties.map((s) => (
                <li key={s}>
                  <a
                    href="#specialties"
                    className="text-sm transition-colors hover:text-[#00C6B3]"
                    style={{
                      color: s === "View all 8+" ? "#00C6B3" : "#8A97BA",
                    }}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Company */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}>
              Company
            </h4>
            <ul className="space-y-2.5">
              {company.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm transition-colors hover:text-[#00C6B3]"
                    style={{ color: "#8A97BA" }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 — Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm" style={{ color: "#8A97BA" }}>
                <Phone size={14} style={{ color: "#00C6B3" }} />
                +91 98XXX XXXXX
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: "#8A97BA" }}>
                <Mail size={14} style={{ color: "#00C6B3" }} />
                hello@clinzx.com
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ color: "#8A97BA" }}>
                <MapPin size={14} style={{ color: "#00C6B3" }} />
                Bangalore, India
              </li>
            </ul>

            <a
              href="https://wa.me/919800000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "#00C6B3", color: "#070D1B" }}
            >
              <MessageCircle size={15} />
              WhatsApp Chat
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            color: "#4A5578",
          }}
        >
          <span>© 2025 ClinZX. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#00C6B3] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#00C6B3] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#00C6B3] transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
