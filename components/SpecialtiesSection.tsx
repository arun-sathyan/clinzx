"use client";

import { useState } from "react";

const specialties = [
  {
    emoji: "🧴",
    name: "Dermatology",
    features: ["Skin condition photo intake bot", "Before/after gallery website"],
  },
  {
    emoji: "👂",
    name: "ENT",
    features: ["Hearing test booking flow", "Surgery consultation automation"],
  },
  {
    emoji: "🦴",
    name: "Orthopaedics",
    features: ["X-ray upload & review system", "Post-surgery follow-up sequences"],
  },
  {
    emoji: "🏃",
    name: "Physiotherapy",
    features: ["Session booking & progress tracking", "Home exercise video delivery"],
  },
  {
    emoji: "❤️",
    name: "Cardiology",
    features: ["ECG report sharing automation", "Medication reminder WhatsApp flows"],
  },
  {
    emoji: "🦷",
    name: "Dental",
    features: ["Before/after smile gallery", "Treatment plan follow-up bots"],
  },
  {
    emoji: "👶",
    name: "Paediatrics",
    features: ["Vaccination schedule reminders", "Parent WhatsApp update flows"],
  },
  {
    emoji: "👁️",
    name: "Ophthalmology",
    features: ["Vision test appointment booking", "Spectacle/lens reminder campaigns"],
  },
];

export default function SpecialtiesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="specialties" className="py-24" style={{ background: "#0B1629" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#00C6B3" }}
          >
            BUILT FOR YOUR SPECIALTY
          </div>
          <h2
            className="text-4xl lg:text-[42px] font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
          >
            Tailored for Every Specialist
          </h2>
          <p className="text-lg" style={{ color: "#8A97BA" }}>
            Not generic software. Purpose-built for your type of practice.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {specialties.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 cursor-pointer transition-all duration-200"
              style={{
                background: hovered === i ? "rgba(0,198,179,0.08)" : "rgba(255,255,255,0.04)",
                border: hovered === i
                  ? "1px solid rgba(0,198,179,0.5)"
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: hovered === i ? "0 0 24px rgba(0,198,179,0.15)" : "none",
                transform: hovered === i ? "translateY(-4px)" : "none",
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="text-3xl mb-3">{s.emoji}</div>
              <h3
                className="text-base font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              >
                {s.name}
              </h3>
              <div
                className="text-xs font-medium px-2.5 py-1 rounded-full inline-block mb-3"
                style={{
                  background: "rgba(0,198,179,0.12)",
                  color: "#00C6B3",
                  border: "1px solid rgba(0,198,179,0.25)",
                }}
              >
                Custom flows
              </div>
              <ul className="space-y-1">
                {s.features.map((f, j) => (
                  <li key={j} className="text-xs flex items-start gap-1.5" style={{ color: "#8A97BA" }}>
                    <span style={{ color: "#00C6B3" }}>·</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
