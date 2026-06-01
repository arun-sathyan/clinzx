"use client";

import { useState } from "react";
import { Check, X, Shield, RefreshCcw, Gift, MapPin } from "lucide-react";

const plans = [
  {
    name: "Starter",
    tagline: "Get online in 48 hours",
    monthly: 2999,
    annual: 2399,
    featured: false,
    cta: "Get Started",
    ctaStyle: "outline",
    note: "*Setup fee waived for first month",
    features: [
      { text: "Professional clinic website (5 pages)", included: true },
      { text: "WhatsApp appointment booking bot", included: true },
      { text: "Google Business Profile setup", included: true },
      { text: "Monthly performance report", included: true },
      { text: "Mobile-optimised design", included: true },
      { text: "Basic SEO setup", included: true },
      { text: "AI Marketing Campaigns", included: false },
      { text: "Workflow Automation", included: false },
      { text: "Advanced Analytics", included: false },
    ],
  },
  {
    name: "Growth",
    tagline: "Full digital growth engine",
    monthly: 5999,
    annual: 4799,
    featured: true,
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaStyle: "filled",
    note: "*30-day free trial, no card needed",
    features: [
      { text: "Everything in Starter, plus:", included: true, separator: true },
      { text: "AI Google & Meta ad campaigns", included: true },
      { text: "WhatsApp advanced automation flows", included: true },
      { text: "Social media content calendar (AI)", included: true },
      { text: "Patient review generation system", included: true },
      { text: "Advanced analytics dashboard", included: true },
      { text: "WhatsApp broadcast campaigns", included: true },
      { text: "Priority support (8am–8pm)", included: true },
      { text: "Custom workflow automation", included: false },
      { text: "Dedicated account manager", included: false },
    ],
  },
  {
    name: "Enterprise",
    tagline: "For multi-doctor clinics & chains",
    monthly: 12999,
    annual: 10399,
    featured: false,
    cta: "Talk to Sales",
    ctaStyle: "outline",
    note: "*Custom pricing for 5+ doctors",
    features: [
      { text: "Everything in Growth, plus:", included: true, separator: true },
      { text: "Custom workflow automation", included: true },
      { text: "Multi-doctor / multi-location setup", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "Custom AI chatbot (trained on FAQs)", included: true },
      { text: "EHR/EMR integration support", included: true },
      { text: "WhatsApp CRM integration", included: true },
      { text: "Weekly strategy calls", included: true },
      { text: "Priority 24/7 support", included: true },
    ],
  },
];

const reassurances = [
  { icon: Shield, text: "No contracts" },
  { icon: RefreshCcw, text: "Cancel anytime" },
  { icon: Gift, text: "Free onboarding" },
  { icon: MapPin, text: "🇮🇳 India servers" },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#00C6B3" }}
          >
            TRANSPARENT PRICING
          </div>
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-4"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Simple Plans for Every Stage
          </h2>
          <p className="text-lg mb-8" style={{ color: "#4A5578" }}>
            No hidden charges. No long-term lock-ins. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full" style={{ background: "#EDF1FA" }}>
            <button
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: !annual ? "#0B1629" : "transparent",
                color: !annual ? "#fff" : "#4A5578",
              }}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: annual ? "#0B1629" : "transparent",
                color: annual ? "#fff" : "#4A5578",
              }}
              onClick={() => setAnnual(true)}
            >
              Annual
              <span
                className="ml-1.5 text-xs px-1.5 py-0.5 rounded-full"
                style={{ background: "#00C6B3", color: "#070D1B" }}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {plans.map((plan, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 flex flex-col transition-all duration-200"
              style={{
                background: plan.featured ? "#0B1629" : "#FFFFFF",
                border: plan.featured
                  ? "2px solid #00C6B3"
                  : "1px solid #EDF1FA",
                boxShadow: plan.featured
                  ? "0 0 40px rgba(0,198,179,0.2)"
                  : "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="mb-4">
                  <span
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ background: "#00C6B3", color: "#070D1B" }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              <h3
                className="text-xl font-bold mb-1"
                style={{
                  color: plan.featured ? "#fff" : "#0B1629",
                  fontFamily: "var(--font-plus-jakarta-sans)",
                }}
              >
                {plan.name}
              </h3>
              <p className="text-sm mb-5" style={{ color: plan.featured ? "#8A97BA" : "#4A5578" }}>
                {plan.tagline}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span
                  className="text-4xl font-extrabold"
                  style={{
                    color: plan.featured ? "#00C6B3" : "#0B1629",
                    fontFamily: "var(--font-plus-jakarta-sans)",
                  }}
                >
                  ₹{(annual ? plan.annual : plan.monthly).toLocaleString("en-IN")}
                </span>
                <span className="text-sm ml-1" style={{ color: "#8A97BA" }}>/month</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-7 flex-1">
                {plan.features.map((f, j) => (
                  <li
                    key={j}
                    className={`flex items-start gap-2.5 text-sm ${f.separator ? "font-semibold" : ""}`}
                    style={{
                      color: f.separator
                        ? plan.featured ? "#00C6B3" : "#0B1629"
                        : f.included
                        ? plan.featured ? "#D4DCF0" : "#4A5578"
                        : "#8A97BA",
                    }}
                  >
                    {!f.separator && (
                      f.included
                        ? <Check size={15} style={{ color: "#00C6B3", marginTop: 2, flexShrink: 0 }} />
                        : <X size={15} style={{ color: "#4A5578", marginTop: 2, flexShrink: 0 }} />
                    )}
                    {f.text}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className="w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                style={
                  plan.ctaStyle === "filled"
                    ? { background: "#00C6B3", color: "#070D1B", boxShadow: "0 4px 16px rgba(0,198,179,0.3)" }
                    : plan.featured
                    ? { border: "1.5px solid #00C6B3", color: "#00C6B3", background: "transparent" }
                    : { border: "1.5px solid #D4DCF0", color: "#0B1629", background: "transparent" }
                }
              >
                {plan.cta} →
              </button>

              {plan.note && (
                <p className="text-center text-xs mt-3" style={{ color: "#8A97BA" }}>
                  {plan.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Reassurances */}
        <div className="flex flex-wrap justify-center gap-8">
          {reassurances.map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "#4A5578" }}>
              <Icon size={16} style={{ color: "#00C6B3" }} />
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
