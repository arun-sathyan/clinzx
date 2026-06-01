"use client";

const steps = [
  {
    num: "01",
    emoji: "📋",
    title: "Tell Us About Your Practice",
    desc: "Fill a 5-minute form — your specialty, city, services, and goals. That's it.",
    day: "Day 0",
  },
  {
    num: "02",
    emoji: "🎨",
    title: "We Build Everything",
    desc: "Our team creates your website, WhatsApp flows, ad campaigns, and automation — all pre-loaded for your specialty.",
    day: "Day 1",
  },
  {
    num: "03",
    emoji: "✅",
    title: "You Review & Approve",
    desc: "We share a preview. You give feedback. We make tweaks. One round. Done.",
    day: "Day 2",
  },
  {
    num: "04",
    emoji: "🚀",
    title: "Go Live & Start Getting Patients",
    desc: "Your website is live, WhatsApp is active, campaigns are running. Watch the patients come in.",
    day: "Day 2 — LIVE!",
    highlight: true,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24" style={{ background: "#F5F8FF" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#00C6B3" }}
          >
            THE PROCESS
          </div>
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-4"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            From Zero to Digital in 48 Hours
          </h2>
          <p className="text-lg" style={{ color: "#4A5578" }}>
            We do everything. You just show up.
          </p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block relative">
          {/* Connector line */}
          <div
            className="step-connector absolute top-10 left-[12.5%] right-[12.5%] h-0.5"
            style={{ zIndex: 0 }}
          />

          <div className="grid grid-cols-4 gap-6 relative" style={{ zIndex: 1 }}>
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                {/* Step circle */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold mb-6"
                  style={{
                    background: step.highlight ? "#00C6B3" : "#0B1629",
                    border: "2px solid #00C6B3",
                    color: step.highlight ? "#070D1B" : "#00C6B3",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                    boxShadow: step.highlight ? "0 0 24px rgba(0,198,179,0.4)" : "none",
                  }}
                >
                  {step.num}
                </div>

                {/* Day badge */}
                <div
                  className="text-xs font-semibold px-3 py-1 rounded-full mb-3"
                  style={{
                    background: step.highlight ? "rgba(0,198,179,0.15)" : "rgba(138,151,186,0.1)",
                    color: step.highlight ? "#00C6B3" : "#8A97BA",
                  }}
                >
                  {step.day}
                </div>

                <div className="text-2xl mb-3">{step.emoji}</div>

                <h3
                  className="text-base font-bold mb-2"
                  style={{
                    color: "#0B1629",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                  }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#4A5578" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex gap-5 items-start rounded-2xl p-6"
              style={{ background: "#FFFFFF", border: "1px solid #EDF1FA" }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-extrabold shrink-0"
                style={{
                  background: step.highlight ? "#00C6B3" : "#0B1629",
                  border: "2px solid #00C6B3",
                  color: step.highlight ? "#070D1B" : "#00C6B3",
                  fontFamily: "var(--font-plus-jakarta-sans)",
                }}
              >
                {step.num}
              </div>
              <div>
                <div
                  className="text-xs font-semibold mb-1"
                  style={{ color: "#00C6B3" }}
                >
                  {step.day}
                </div>
                <div className="text-xl mb-1">{step.emoji}</div>
                <h3
                  className="text-base font-bold mb-1"
                  style={{
                    color: "#0B1629",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                  }}
                >
                  {step.title}
                </h3>
                <p className="text-sm" style={{ color: "#4A5578" }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
