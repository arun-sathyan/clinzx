"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

const specialtyOptions = [
  "Dermatology", "ENT", "Orthopaedics", "Physiotherapy",
  "Cardiology", "Dental", "Gynaecology", "Paediatrics", "Other",
];

const challengeOptions = [
  "No website",
  "Manual bookings",
  "Need more patients",
  "WhatsApp bots",
  "All of the above",
];

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DemoModal({ open, onClose }: DemoModalProps) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    specialty: "",
    city: "",
    challenge: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.mobile.trim() || !/^\d{10}$/.test(form.mobile.trim()))
      errs.mobile = "Valid 10-digit mobile required";
    if (!form.specialty) errs.specialty = "Please select your specialty";
    if (!form.city.trim()) errs.city = "City is required";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", mobile: "", specialty: "", city: "", challenge: "" });
      setErrors({});
    }, 300);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(7,13,27,0.85)", backdropFilter: "blur(8px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{ background: "#0B1629", border: "1px solid rgba(0,198,179,0.3)" }}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white transition-colors"
          style={{ background: "rgba(255,255,255,0.07)" }}
        >
          <X size={18} />
        </button>

        <div className="p-8">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2 size={56} className="mx-auto mb-4" style={{ color: "#00C6B3" }} />
              <h3
                className="text-2xl font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              >
                You're all set!
              </h3>
              <p className="text-lg mb-2" style={{ color: "#00C6B3" }}>
                ✅ Our team will call you within 2 hours!
              </p>
              <p className="text-sm" style={{ color: "#8A97BA" }}>
                Check your WhatsApp for a confirmation message.
              </p>
              <button
                onClick={handleClose}
                className="mt-6 px-6 py-3 rounded-full font-semibold text-sm"
                style={{ background: "#00C6B3", color: "#070D1B" }}
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div
                  className="text-xs font-semibold tracking-widest uppercase mb-2"
                  style={{ color: "#00C6B3" }}
                >
                  FREE DEMO
                </div>
                <h3
                  className="text-2xl font-bold text-white mb-1"
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                >
                  Book Your Free Demo
                </h3>
                <p className="text-sm" style={{ color: "#8A97BA" }}>
                  We'll set up a personalised demo for your specialty.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "#8A97BA" }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Dr. Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: errors.name ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#00C6B3")}
                    onBlur={(e) => (e.target.style.borderColor = errors.name ? "#EF4444" : "rgba(255,255,255,0.1)")}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Mobile */}
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "#8A97BA" }}>
                    Mobile Number *
                  </label>
                  <div className="flex gap-2">
                    <div
                      className="px-3 py-3 rounded-xl text-sm flex items-center"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#8A97BA" }}
                    >
                      🇮🇳 +91
                    </div>
                    <input
                      type="tel"
                      placeholder="98XXX XXXXX"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                      className="flex-1 px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: errors.mobile ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.1)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#00C6B3")}
                      onBlur={(e) => (e.target.style.borderColor = errors.mobile ? "#EF4444" : "rgba(255,255,255,0.1)")}
                    />
                  </div>
                  {errors.mobile && <p className="text-xs text-red-400 mt-1">{errors.mobile}</p>}
                </div>

                {/* Specialty */}
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "#8A97BA" }}>
                    Your Specialty *
                  </label>
                  <select
                    value={form.specialty}
                    onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: "#0B1629",
                      border: errors.specialty ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.1)",
                      color: form.specialty ? "#ffffff" : "#8A97BA",
                    }}
                  >
                    <option value="">Select specialty</option>
                    {specialtyOptions.map((s) => (
                      <option key={s} value={s} style={{ color: "#fff", background: "#0B1629" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.specialty && <p className="text-xs text-red-400 mt-1">{errors.specialty}</p>}
                </div>

                {/* City */}
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "#8A97BA" }}>
                    City *
                  </label>
                  <input
                    type="text"
                    placeholder="Your city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: errors.city ? "1px solid #EF4444" : "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#00C6B3")}
                    onBlur={(e) => (e.target.style.borderColor = errors.city ? "#EF4444" : "rgba(255,255,255,0.1)")}
                  />
                  {errors.city && <p className="text-xs text-red-400 mt-1">{errors.city}</p>}
                </div>

                {/* Challenge */}
                <div>
                  <label className="text-xs font-medium mb-1.5 block" style={{ color: "#8A97BA" }}>
                    Biggest Challenge
                  </label>
                  <select
                    value={form.challenge}
                    onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{
                      background: "#0B1629",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: form.challenge ? "#ffffff" : "#8A97BA",
                    }}
                  >
                    <option value="">Select your challenge</option>
                    {challengeOptions.map((c) => (
                      <option key={c} value={c} style={{ color: "#fff", background: "#0B1629" }}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full font-semibold text-sm mt-2 transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "#00C6B3",
                    color: "#070D1B",
                    boxShadow: "0 4px 20px rgba(0,198,179,0.35)",
                  }}
                >
                  Book My Free Demo →
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
