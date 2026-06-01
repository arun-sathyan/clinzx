"use client";

const testimonials = [
  {
    initials: "PM",
    name: "Dr. Priya Mehta",
    specialty: "Dermatologist",
    city: "Pune",
    quote:
      "ClinZX built my website in 2 days and set up a WhatsApp bot that books patients automatically. My OPD went from 15 to 40 patients a week!",
    badge: "+166% more patients",
    color: "#00C6B3",
  },
  {
    initials: "RK",
    name: "Dr. Rajesh Kumar",
    specialty: "Orthopaedic",
    city: "Delhi",
    quote:
      "I was skeptical about AI marketing, but the Google Ads campaign brought 30 new knee replacement consultations in the first month alone.",
    badge: "₹2.4L additional revenue",
    color: "#F5A623",
  },
  {
    initials: "AN",
    name: "Dr. Anjali Nair",
    specialty: "Physiotherapist",
    city: "Bangalore",
    quote:
      "The WhatsApp automation saves my receptionist 2 hours every day. Patients love getting instant replies!",
    badge: "2 hrs/day saved",
    color: "#10B981",
  },
  {
    initials: "SS",
    name: "Dr. Sanjay Shah",
    specialty: "ENT Specialist",
    city: "Ahmedabad",
    quote:
      "My Google ranking went from page 3 to position 2 within 6 weeks of using ClinZX. Best investment for my clinic.",
    badge: "Page 1 on Google",
    color: "#1A5FC8",
  },
  {
    initials: "MI",
    name: "Dr. Meera Iyer",
    specialty: "Gynaecologist",
    city: "Chennai",
    quote:
      "The dashboard shows me exactly which Google Ad brought each patient. I've never had this level of insight before.",
    badge: "3x ROI on ad spend",
    color: "#F5A623",
  },
  {
    initials: "AR",
    name: "Dr. Arjun Reddy",
    specialty: "Cardiologist",
    city: "Hyderabad",
    quote:
      "Setup was so smooth. The team handled everything — I just reviewed and approved. Was live in 36 hours!",
    badge: "Live in 36 hours",
    color: "#00C6B3",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24" style={{ background: "#F5F8FF" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#00C6B3" }}
          >
            DOCTOR STORIES
          </div>
          <h2
            className="text-4xl lg:text-[42px] font-bold mb-4"
            style={{
              color: "#0B1629",
              fontFamily: "var(--font-plus-jakarta-sans)",
            }}
          >
            Trusted by Specialists Across India
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="text-xl" style={{ color: "#F5A623" }}>★★★★★</div>
            <span className="text-sm font-medium" style={{ color: "#4A5578" }}>
              4.9/5 from 500+ doctors
            </span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 bg-white transition-all duration-200 hover:-translate-y-1"
              style={{
                boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                border: "1px solid #EDF1FA",
              }}
            >
              {/* Quote mark */}
              <div
                className="text-5xl font-black leading-none mb-4 select-none"
                style={{ color: "#00C6B3", fontFamily: "Georgia, serif" }}
              >
                "
              </div>

              {/* Quote */}
              <p
                className="text-sm leading-relaxed mb-5 italic"
                style={{ color: "#4A5578" }}
              >
                {t.quote}
              </p>

              {/* Result badge */}
              <div
                className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-5"
                style={{
                  background: `${t.color}15`,
                  color: t.color,
                  border: `1px solid ${t.color}30`,
                }}
              >
                {t.badge}
              </div>

              {/* Doctor info */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                  style={{ background: "#0B1629" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: "#0B1629" }}>
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: "#8A97BA" }}>
                    {t.specialty} · {t.city}
                  </div>
                </div>
                <div className="ml-auto text-xs" style={{ color: "#F5A623" }}>
                  ★★★★★
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
