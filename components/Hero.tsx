"use client";

import { ChevronDown, MessageCircle, BarChart2, Globe } from "lucide-react";

interface HeroProps {
  onBookDemo: () => void;
}

export default function Hero({ onBookDemo }: HeroProps) {
  const scrollToServices = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#070D1B" }}
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Animated orbs */}
      <div
        className="orb-1 absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          top: "-10%",
          left: "-5%",
          background:
            "radial-gradient(circle, rgba(0,198,179,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="orb-2 absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          bottom: "-10%",
          right: "10%",
          background:
            "radial-gradient(circle, rgba(18,70,160,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium"
              style={{
                border: "1px solid rgba(0,198,179,0.4)",
                background: "rgba(0,198,179,0.08)",
                color: "#00C6B3",
              }}
            >
              🇮🇳 Built for Indian Doctors
            </div>

            {/* H1 */}
            <h1
              className="text-5xl lg:text-[64px] font-extrabold text-white leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
            >
              Your Clinic Deserves<br />
              a{" "}
              <span className="gradient-text">Digital Powerhouse</span>
            </h1>

            {/* Subtext */}
            <p
              className="text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0"
              style={{ color: "#8A97BA" }}
            >
              Specialty websites, WhatsApp patient automation,
              AI-powered marketing &amp; workflows —{" "}
              <span className="text-white font-medium">go live in 48 hours.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button
                onClick={onBookDemo}
                className="px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:-translate-y-1"
                style={{
                  background: "#00C6B3",
                  color: "#070D1B",
                  boxShadow: "0 8px 24px rgba(0,198,179,0.35)",
                }}
              >
                Get Your Free Demo →
              </button>
              <button
                onClick={scrollToServices}
                className="px-7 py-4 rounded-full font-semibold text-base text-white transition-all duration-200 hover:border-[#00C6B3] hover:text-[#00C6B3]"
                style={{ border: "1.5px solid rgba(255,255,255,0.3)" }}
              >
                See How It Works
              </button>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-sm" style={{ color: "#8A97BA" }}>
              <span><span style={{ color: "#00C6B3" }}>✓</span> No setup fees for first 30 days</span>
              <span><span style={{ color: "#00C6B3" }}>✓</span> Live in 48 hrs</span>
              <span><span style={{ color: "#00C6B3" }}>✓</span> Trusted by 500+ doctors</span>
            </div>
          </div>

          {/* Right — Floating mockup cards */}
          <div className="flex-1 relative hidden lg:flex items-center justify-center min-h-[480px]">
            {/* WhatsApp card */}
            <div
              className="hero-card-1 absolute left-0 top-8 w-64 rounded-2xl p-4 shadow-2xl"
              style={{
                background: "#0B1629",
                border: "1px solid rgba(0,198,179,0.35)",
                boxShadow: "0 0 30px rgba(0,198,179,0.15)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#00C6B3" }}>
                  <MessageCircle size={16} color="#070D1B" />
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">WhatsApp Bot</div>
                  <div className="text-[10px]" style={{ color: "#00C6B3" }}>● Online</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="chat-bubble-in p-2.5 text-xs text-white max-w-[80%]">
                  Hi Doctor! I'd like to book an appointment
                </div>
                <div className="chat-bubble-out p-2.5 text-xs text-[#070D1B] font-medium ml-auto max-w-[85%]">
                  ✅ Confirmed for Tomorrow 4pm!
                </div>
                <div className="text-[10px] text-center" style={{ color: "#8A97BA" }}>Automated · No staff needed</div>
              </div>
            </div>

            {/* Analytics card */}
            <div
              className="hero-card-2 absolute right-0 top-0 w-60 rounded-2xl p-4 shadow-2xl"
              style={{
                background: "#0B1629",
                border: "1px solid rgba(0,198,179,0.35)",
                boxShadow: "0 0 30px rgba(0,198,179,0.12)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(0,198,179,0.15)" }}>
                  <BarChart2 size={16} style={{ color: "#00C6B3" }} />
                </div>
                <span className="text-white text-xs font-semibold">Analytics</span>
              </div>
              <div className="text-3xl font-extrabold mb-1" style={{ color: "#00C6B3", fontFamily: "var(--font-plus-jakarta-sans)" }}>+47%</div>
              <div className="text-xs mb-3" style={{ color: "#8A97BA" }}>Patient growth this month</div>
              <div className="flex gap-1 items-end h-12">
                {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: i === 6 ? "#00C6B3" : "rgba(0,198,179,0.3)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Website card */}
            <div
              className="hero-card-3 absolute right-4 bottom-0 w-56 rounded-2xl p-3.5 shadow-2xl"
              style={{
                background: "#0B1629",
                border: "1px solid rgba(0,198,179,0.35)",
                boxShadow: "0 0 30px rgba(0,198,179,0.1)",
              }}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(0,198,179,0.15)" }}>
                  <Globe size={14} style={{ color: "#00C6B3" }} />
                </div>
                <span className="text-white text-xs font-semibold">Clinic Website</span>
              </div>
              <div className="rounded-lg overflow-hidden mb-2" style={{ background: "#1E2742", height: 60 }}>
                <div className="h-3 flex items-center gap-1 px-2" style={{ background: "#070D1B" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </div>
                <div className="p-2 space-y-1">
                  <div className="h-1.5 rounded-full w-3/4" style={{ background: "#00C6B3" }} />
                  <div className="h-1.5 rounded-full w-full" style={{ background: "#4A5578" }} />
                  <div className="h-1.5 rounded-full w-2/3" style={{ background: "#4A5578" }} />
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10px]" style={{ color: "#00C6B3" }}>★★★★★</span>
                <span className="text-[10px]" style={{ color: "#8A97BA" }}>Live in 48 hrs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll arrow */}
      <div className="scroll-arrow absolute bottom-8 left-1/2 -translate-x-1/2">
        <ChevronDown size={28} style={{ color: "#00C6B3" }} />
      </div>
    </section>
  );
}
