"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { number: 500, suffix: "+", label: "Doctors\nOnboarded" },
  { number: 48, suffix: " hrs", label: "Go-Live\nGuaranteed" },
  { number: 8, suffix: "+", label: "Specialties\nSupported" },
  { number: 0, prefix: "₹", label: "Setup Fee*\n(first month)" },
];

const specialties = [
  "Dermatology", "ENT", "Physiotherapy", "Orthopaedics",
  "Cardiology", "Dental", "Gynaecology", "Paediatrics", "Ophthalmology",
];

function useCountUp(target: number, duration = 1500, started: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);

  return count;
}

function StatItem({ number, suffix, prefix, label, started }: {
  number: number; suffix?: string; prefix?: string; label: string; started: boolean;
}) {
  const count = useCountUp(number, 1200, started);
  const lines = label.split("\n");

  return (
    <div className="flex flex-col items-center px-8 py-4 flex-1">
      <div
        className="text-5xl font-extrabold mb-1"
        style={{ color: "#00C6B3", fontFamily: "var(--font-plus-jakarta-sans)" }}
      >
        {prefix}{count}{suffix}
      </div>
      <div className="text-center text-sm leading-snug" style={{ color: "#8A97BA" }}>
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export default function SocialProofBar() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const marqueeItems = [...specialties, ...specialties];

  return (
    <section id="social-proof" style={{ background: "#0B1629" }}>
      {/* Stats row */}
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 py-12"
      >
        <div className="flex flex-wrap justify-center divide-x"
          style={{ borderColor: "rgba(138,151,186,0.2)" }}
        >
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} started={started} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t" style={{ borderColor: "rgba(138,151,186,0.1)" }} />

      {/* Scrolling marquee */}
      <div className="py-5 overflow-hidden">
        <div className="text-xs font-medium text-center mb-3" style={{ color: "#4A5578" }}>
          Trusted by doctors from:
        </div>
        <div className="relative overflow-hidden">
          <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
            {marqueeItems.map((s, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  border: "1px solid rgba(0,198,179,0.25)",
                  color: "#8A97BA",
                  background: "rgba(0,198,179,0.04)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
