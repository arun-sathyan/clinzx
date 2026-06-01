"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly will my website go live?",
    a: "We guarantee your clinic website goes live within 48 hours of receiving your content and approvals. Most clients go live in under 36 hours.",
  },
  {
    q: "Do I need any technical knowledge?",
    a: "Absolutely none. We handle everything — design, development, WhatsApp setup, ad campaigns. You just review and approve.",
  },
  {
    q: "What if I'm unhappy with the website design?",
    a: "We offer unlimited revisions in the first 7 days and up to 2 revision rounds per month after that. Your satisfaction is guaranteed.",
  },
  {
    q: "Will the WhatsApp automation work for my specialty?",
    a: "Yes. We build specialty-specific flows for 8+ specialties. A dermatology bot is different from a physiotherapy bot — we pre-build these for you.",
  },
  {
    q: "Is my patient data safe?",
    a: "Yes. All data is stored on Indian servers, encrypted, and handled in compliance with IT Act 2000 and HIPAA-aligned best practices.",
  },
  {
    q: "Can I use my existing domain name?",
    a: "Yes, we can connect any existing domain (GoDaddy, BigRock, etc.) or help you buy a new one.",
  },
  {
    q: "What is the WhatsApp Business API — do I need to pay separately?",
    a: "The WhatsApp API usage cost (Meta's fees) is charged at actual cost with no markup. Typically ₹300–800/month depending on message volume.",
  },
  {
    q: "Can I add more doctors or locations later?",
    a: "Yes. Enterprise plan supports multi-doctor and multi-location setups. We can migrate any plan to Enterprise.",
  },
  {
    q: "What happens if I cancel?",
    a: "You can cancel anytime with 30 days notice. We'll export all your content, domain, and patient data to you — no lock-in.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes! The Growth plan comes with a 30-day free trial — no credit card required. Just sign up and we set everything up.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const leftFaqs = faqs.slice(0, 5);
  const rightFaqs = faqs.slice(5);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-4"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-lg" style={{ color: "#4A5578" }}>
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Two-column on desktop */}
        <div className="grid md:grid-cols-2 gap-x-12">
          <div className="space-y-3">
            {leftFaqs.map((faq, i) => (
              <FAQItem
                key={i}
                {...faq}
                isOpen={openIdx === i}
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
          <div className="space-y-3 mt-3 md:mt-0">
            {rightFaqs.map((faq, i) => (
              <FAQItem
                key={i + 5}
                {...faq}
                isOpen={openIdx === i + 5}
                onClick={() => setOpenIdx(openIdx === i + 5 ? null : i + 5)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  q,
  a,
  isOpen,
  onClick,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="rounded-xl overflow-hidden border transition-all duration-200"
      style={{
        border: isOpen ? "1px solid rgba(0,198,179,0.4)" : "1px solid #EDF1FA",
        borderLeft: isOpen ? "3px solid #00C6B3" : "1px solid #EDF1FA",
      }}
    >
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left"
        onClick={onClick}
      >
        <span
          className="text-sm font-semibold pr-4"
          style={{ color: isOpen ? "#00C6B3" : "#0B1629" }}
        >
          {q}
        </span>
        <span className="shrink-0" style={{ color: "#00C6B3" }}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <div
        style={{
          maxHeight: isOpen ? "300px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <div className="px-5 pb-4 text-sm leading-relaxed" style={{ color: "#4A5578" }}>
          {a}
        </div>
      </div>
    </div>
  );
}
