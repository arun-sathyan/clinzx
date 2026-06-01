"use client";

import { ArrowDown } from "lucide-react";

const problems = [
  {
    emoji: "😞",
    title: "No Digital Presence",
    desc: "82% of patients search online before choosing a doctor. Without a professional website, you're invisible.",
  },
  {
    emoji: "📞",
    title: "Manual Appointment Chaos",
    desc: "Your staff spends 3+ hours daily on phone calls, reminders and follow-ups — that's salary wasted.",
  },
  {
    emoji: "📉",
    title: "Zero Marketing Automation",
    desc: "Competitors with AI-driven WhatsApp and Google Ads get 3x more walk-ins. You're leaving revenue on the table.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="py-24" style={{ background: "#F5F8FF" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-5 leading-tight"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Indian Doctors Are Losing Patients<br />
            to the Internet Every Day
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#4A5578" }}>
            While you focus on healing, patients are searching Google,
            WhatsApp-ing your competitor, and booking online — without ever
            reaching you.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {problems.map((p, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "#0B1629",
                borderLeft: "4px solid #00C6B3",
              }}
            >
              <div className="text-4xl mb-4">{p.emoji}</div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              >
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#8A97BA" }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Transition line */}
        <div className="text-center">
          <p
            className="text-2xl font-bold mb-4"
            style={{ color: "#00C6B3", fontFamily: "var(--font-plus-jakarta-sans)" }}
          >
            ClinZX fixes all of this — in 48 hours.
          </p>
          <div className="flex justify-center" style={{ color: "#00C6B3" }}>
            <ArrowDown size={28} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
