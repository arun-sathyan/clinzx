"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Specialties", href: "#specialties" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

interface NavbarProps {
  onBookDemo: () => void;
}

export default function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const getLinkColor = (href: string, isHovered: boolean) => {
    const sectionId = href.replace("#", "");
    const isActive = activeSection === sectionId;
    if (isActive || isHovered) return "#00C6B3";
    return scrolled ? "#C8D0E8" : "#8A97BA";
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(11,22,41,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,198,179,0.12)" : "none",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-0.5 text-[22px] font-bold tracking-tight shrink-0"
            style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
          >
            <span className="text-white">Clin</span>
            <span style={{ color: "#00C6B3" }}>ZX</span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              const isHovered = hoveredLink === link.label;
              const color = getLinkColor(link.href, isHovered);
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                  style={{
                    color,
                    background: isActive
                      ? "rgba(0,198,179,0.08)"
                      : isHovered
                      ? "rgba(0,198,179,0.06)"
                      : "transparent",
                  }}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className="absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full transition-all duration-200"
                    style={{
                      background: "#00C6B3",
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* CTA button */}
          <div className="hidden lg:flex shrink-0">
            <button
              onClick={onBookDemo}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#00E5CF";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,198,179,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#00C6B3";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,198,179,0.25)";
              }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: "#00C6B3",
                color: "#070D1B",
                boxShadow: "0 4px 16px rgba(0,198,179,0.25)",
              }}
            >
              Book Free Demo →
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg transition-colors duration-200"
            style={{ color: "#ffffff" }}
            onClick={() => setMobileOpen(true)}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,198,179,0.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen overlay */}
      <div
        className="fixed inset-0 z-[100] flex flex-col"
        style={{
          background: "#070D1B",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Mobile header */}
        <div
          className="flex items-center justify-between px-6 h-16"
          style={{ borderBottom: "1px solid rgba(0,198,179,0.12)" }}
        >
          <span
            className="text-[22px] font-bold"
            style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
          >
            <span className="text-white">Clin</span>
            <span style={{ color: "#00C6B3" }}>ZX</span>
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-lg transition-colors"
            style={{ color: "#8A97BA" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8A97BA")}
          >
            <X size={22} />
          </button>
        </div>

        {/* Mobile links */}
        <div className="flex flex-col items-start px-6 py-8 flex-1 gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left text-xl font-semibold px-4 py-3 rounded-xl transition-all duration-200"
                style={{
                  color: isActive ? "#00C6B3" : "#C8D0E8",
                  background: isActive ? "rgba(0,198,179,0.08)" : "transparent",
                  borderLeft: isActive ? "3px solid #00C6B3" : "3px solid transparent",
                  fontFamily: "var(--font-plus-jakarta-sans)",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#00C6B3";
                    e.currentTarget.style.background = "rgba(0,198,179,0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#C8D0E8";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </button>
            );
          })}

          <div className="mt-auto pt-6 w-full" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <button
              onClick={() => { setMobileOpen(false); onBookDemo(); }}
              className="w-full py-4 rounded-full text-base font-semibold transition-all duration-200"
              style={{
                background: "#00C6B3",
                color: "#070D1B",
                boxShadow: "0 4px 20px rgba(0,198,179,0.3)",
              }}
            >
              Book Free Demo →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
