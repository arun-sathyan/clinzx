"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";

const features = [
  {
    eyebrow: "WHATSAPP AUTOMATION",
    title: "Your clinic's front desk — on WhatsApp, 24/7",
    bullets: [
      "Auto-replies to patient queries",
      "Appointment booking without staff",
      "Reminder messages (2 hrs before OPD)",
      "Post-visit follow-up messages",
      "Review collection on Google",
    ],
    cta: "See all WhatsApp features",
    visual: <WhatsAppMockup />,
    imageLeft: true,
  },
  {
    eyebrow: "AI MARKETING",
    title: "More patients, less effort — AI does the marketing",
    bullets: [
      "Specialty-specific Google Ads",
      "Meta (Facebook/Instagram) campaigns",
      "AI content calendar for social media",
      "Monthly performance reports",
      "Auto-optimization of ad spend",
    ],
    cta: "See sample campaigns",
    visual: <AnalyticsMockup />,
    imageLeft: false,
  },
  {
    eyebrow: "YOUR WEBSITE",
    title: "A website that works as hard as you do",
    bullets: [
      "Mobile-first, loads in under 2 seconds",
      "SEO-optimized for your city + specialty",
      "Online appointment booking",
      "Patient testimonials & reviews",
      "Photo gallery & treatment info",
    ],
    cta: "See website examples",
    visual: <WebsiteMockup />,
    imageLeft: true,
  },
];

function WhatsAppMockup() {
  const messages = [
    { from: "patient", text: "Hi Dr. Sharma, I'd like to book an appointment" },
    { from: "bot", text: "Sure! Please share your preferred date" },
    { from: "patient", text: "Tomorrow 4pm?" },
    { from: "bot", text: "✅ Confirmed! You'll receive a reminder 2 hours before" },
  ];

  return (
    <div
      className="rounded-2xl overflow-hidden max-w-xs mx-auto shadow-2xl"
      style={{ background: "#0B1629", border: "1px solid rgba(0,198,179,0.3)" }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{ background: "#070D1B", borderBottom: "1px solid rgba(0,198,179,0.15)" }}
      >
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-[#070D1B]"
          style={{ background: "#00C6B3" }}>
          DS
        </div>
        <div>
          <div className="text-white text-sm font-semibold">Dr. Sharma Clinic</div>
          <div className="text-xs" style={{ color: "#00C6B3" }}>● Online · Responds instantly</div>
        </div>
      </div>
      {/* Messages */}
      <div className="p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "bot" ? "justify-end" : "justify-start"}`}>
            <div
              className="px-3 py-2 rounded-xl text-xs max-w-[80%] leading-relaxed"
              style={{
                background: m.from === "bot" ? "#00C6B3" : "#1E2742",
                color: m.from === "bot" ? "#070D1B" : "#ffffff",
                borderRadius: m.from === "bot" ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4 text-center text-xs" style={{ color: "#4A5578" }}>
        Automated · No staff needed · 24/7
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const bars = [45, 65, 50, 80, 70, 95, 85];

  return (
    <div
      className="rounded-2xl p-5 max-w-sm mx-auto shadow-2xl"
      style={{ background: "#0B1629", border: "1px solid rgba(0,198,179,0.25)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-white text-sm font-bold">Patient Analytics</div>
          <div className="text-xs" style={{ color: "#8A97BA" }}>Last 7 months</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold" style={{ color: "#00C6B3", fontFamily: "var(--font-plus-jakarta-sans)" }}>+47%</div>
          <div className="text-xs" style={{ color: "#8A97BA" }}>vs last period</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex gap-2 items-end h-24 mb-4">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-sm transition-all"
              style={{
                height: `${h}%`,
                background: i === 6 ? "#00C6B3" : "rgba(0,198,179,0.25)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {[
          { label: "Walk-ins", val: "142" },
          { label: "Online", val: "89" },
          { label: "WhatsApp", val: "53" },
        ].map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-base font-bold text-white">{s.val}</div>
            <div className="text-[10px]" style={{ color: "#8A97BA" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebsiteMockup() {
  return (
    <div
      className="rounded-2xl overflow-hidden max-w-sm mx-auto shadow-2xl"
      style={{ border: "1px solid rgba(0,198,179,0.25)" }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: "#070D1B" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <div className="flex-1 ml-2 h-5 rounded text-[10px] flex items-center px-2" style={{ background: "#1E2742", color: "#8A97BA" }}>
          dr-sharma.clinzx.com
        </div>
      </div>
      {/* Website content */}
      <div style={{ background: "#F5F8FF" }}>
        {/* Nav */}
        <div className="flex items-center justify-between px-4 py-2" style={{ background: "#0B1629" }}>
          <div className="text-xs font-bold" style={{ color: "#00C6B3" }}>Dr. Sharma Clinic</div>
          <div className="text-[10px] px-2 py-1 rounded-full" style={{ background: "#00C6B3", color: "#070D1B" }}>
            Book Now
          </div>
        </div>
        {/* Hero area */}
        <div className="px-4 py-4">
          <div className="flex gap-2 items-center mb-2">
            <div className="w-10 h-10 rounded-full" style={{ background: "#D4DCF0" }} />
            <div>
              <div className="text-xs font-bold" style={{ color: "#0B1629" }}>Dr. Priya Sharma</div>
              <div className="text-[10px]" style={{ color: "#00C6B3" }}>Dermatologist · Pune</div>
            </div>
          </div>
          <div className="space-y-1 mb-3">
            <div className="h-2 rounded-full w-full" style={{ background: "#D4DCF0" }} />
            <div className="h-2 rounded-full w-3/4" style={{ background: "#D4DCF0" }} />
          </div>
          <div className="flex gap-1 mb-3">
            <div className="text-xs" style={{ color: "#F5A623" }}>★★★★★</div>
            <div className="text-[10px]" style={{ color: "#4A5578" }}>4.9 (127 reviews)</div>
          </div>
          <div className="flex gap-2">
            <div className="text-[10px] px-2 py-1 rounded-full" style={{ background: "#00C6B3", color: "#070D1B" }}>
              Book Appointment
            </div>
            <div className="text-[10px] px-2 py-1 rounded-full" style={{ background: "#EDF1FA", color: "#4A5578" }}>
              WhatsApp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2
            className="text-4xl lg:text-[42px] font-bold"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Built Different.<br />
            <span style={{ color: "#00C6B3" }}>Not Just a Website Company.</span>
          </h2>
        </div>

        {/* Alternating rows */}
        <div className="space-y-24">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`flex flex-col ${feature.imageLeft ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
            >
              {/* Visual */}
              <div className="flex-1 flex justify-center">{feature.visual}</div>

              {/* Text */}
              <div className="flex-1">
                <div
                  className="text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: "#00C6B3" }}
                >
                  {feature.eyebrow}
                </div>
                <h3
                  className="text-2xl lg:text-[28px] font-bold mb-6 leading-snug"
                  style={{
                    color: "#0B1629",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                  }}
                >
                  {feature.title}
                </h3>
                <ul className="space-y-3 mb-6">
                  {feature.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm" style={{ color: "#4A5578" }}>
                      <CheckCircle2 size={18} style={{ color: "#00C6B3", flexShrink: 0, marginTop: 1 }} />
                      {b}
                    </li>
                  ))}
                </ul>
                <button
                  className="flex items-center gap-2 text-sm font-semibold transition-colors hover:gap-3"
                  style={{ color: "#00C6B3" }}
                >
                  {feature.cta} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
