"use client";

interface FinalCTAProps {
  onBookDemo: () => void;
}

export default function FinalCTA({ onBookDemo }: FinalCTAProps) {
  const whatsappUrl =
    "https://wa.me/919800000000?text=Hi%20ClinZX%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services";

  return (
    <section
      id="cta"
      className="py-28 relative overflow-hidden"
      style={{ background: "#070D1B" }}
    >
      {/* Glow orb */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          style={{
            width: 700,
            height: 400,
            background:
              "radial-gradient(ellipse, rgba(0,198,179,0.18) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" style={{ zIndex: 1 }} />

      <div
        className="max-w-[1200px] mx-auto px-6 text-center relative"
        style={{ zIndex: 2 }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-semibold"
          style={{
            background: "rgba(245,166,35,0.12)",
            border: "1px solid rgba(245,166,35,0.35)",
            color: "#F5A623",
          }}
        >
          🚀 Limited Onboarding Slots Available
        </div>

        {/* Heading */}
        <h2
          className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
        >
          Ready to Fill Your OPD<br />Every Single Day?
        </h2>

        {/* Body */}
        <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "#8A97BA" }}>
          Join 500+ specialist doctors across India who use ClinZX to grow
          their practice on autopilot.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button
            onClick={onBookDemo}
            className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:-translate-y-1"
            style={{
              background: "#00C6B3",
              color: "#070D1B",
              boxShadow: "0 8px 32px rgba(0,198,179,0.4)",
            }}
          >
            Get My Free Demo →
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-semibold text-base text-white transition-all duration-200 hover:border-[#00C6B3] hover:text-[#00C6B3] inline-flex items-center justify-center gap-2"
            style={{ border: "1.5px solid rgba(255,255,255,0.3)" }}
          >
            WhatsApp Us Now
          </a>
        </div>

        {/* Trust strip */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm" style={{ color: "#4A5578" }}>
          <span>No setup fees</span>
          <span>·</span>
          <span>Live in 48 hrs</span>
          <span>·</span>
          <span>30-day free trial</span>
        </div>
      </div>
    </section>
  );
}
