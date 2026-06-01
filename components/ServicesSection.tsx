"use client";

import { Globe, MessageCircle, Sparkles, Zap, BarChart2, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Your Personal Clinic Website",
    desc: "A beautiful, fast, mobile-first website built for your specialty — with SEO, appointment booking, doctor profile, patient reviews, and Google Maps integration.",
    tag: "Live in 48 hrs",
    tagColor: "#00C6B3",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Patient Automation",
    desc: "Auto-replies, appointment booking, OPD reminders, post-consultation follow-ups, and review collection — all on WhatsApp Business API. 24/7, no staff needed.",
    tag: "Most Popular",
    tagColor: "#F5A623",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Patient Acquisition",
    desc: "Google Ads, Meta campaigns, and AI-generated content calendars — tuned for your specialty and city. Get more walk-ins without lifting a finger.",
    tag: "AI-Powered",
    tagColor: "#1A5FC8",
  },
  {
    icon: Zap,
    title: "Clinic Workflow Automation",
    desc: "Automate patient registration, consent forms, billing reminders, lab report sharing, and staff alerts. Save 2–3 hours of admin work daily.",
    tag: "Save Time",
    tagColor: "#10B981",
  },
  {
    icon: BarChart2,
    title: "Patient & Revenue Analytics",
    desc: "Know exactly where your patients come from, which campaign works, your busiest hours, and monthly revenue — all in one clean dashboard.",
    tag: "Insights",
    tagColor: "#8A97BA",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#00C6B3" }}
          >
            WHAT WE BUILD FOR YOU
          </div>
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-4 leading-tight"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Everything Your Clinic Needs<br />to Dominate Digitally
          </h2>
          <p className="text-lg" style={{ color: "#4A5578" }}>
            One platform. Five superpowers. Zero tech headaches.
          </p>
        </div>

        {/* Cards grid — 3+2 layout */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {services.slice(0, 3).map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {services.slice(3).map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  tag,
  tagColor,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  title: string;
  desc: string;
  tag: string;
  tagColor: string;
}) {
  return (
    <div
      className="group rounded-2xl p-7 border transition-all duration-200 hover:-translate-y-1 cursor-pointer"
      style={{
        background: "#FFFFFF",
        border: "1px solid #EDF1FA",
        borderTopWidth: "3px",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderTopColor = "#00C6B3";
        el.style.boxShadow = "0 8px 32px rgba(0,198,179,0.12)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderTopColor = "#EDF1FA";
        el.style.boxShadow = "none";
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: "rgba(0,198,179,0.1)" }}
      >
        <Icon size={22} style={{ color: "#00C6B3" }} />
      </div>

      {/* Tag */}
      <div className="mb-3">
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{
            background: `${tagColor}18`,
            color: tagColor,
          }}
        >
          {tag}
        </span>
      </div>

      <h3
        className="text-xl font-bold mb-3"
        style={{
          color: "#0B1629",
          fontFamily: "var(--font-plus-jakarta-sans)",
        }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "#4A5578" }}>
        {desc}
      </p>
      <button
        className="text-sm font-semibold flex items-center gap-1 transition-colors"
        style={{ color: "#00C6B3" }}
      >
        Learn more <ArrowRight size={14} />
      </button>
    </div>
  );
}
