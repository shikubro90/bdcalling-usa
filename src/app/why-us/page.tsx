"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const differentiators = [
  {
    title: "US-Based. Globally Delivered.",
    description: "We operate from the United States with a multi-continent delivery network — giving you US-standard accountability, communication, and compliance with globally competitive execution.",
  },
  {
    title: "We Own Outcomes, Not Just Hours",
    description: "We&apos;re not a body shop. Every engagement includes clearly defined deliverables, SLA dashboards, and sprint reviews — so you always know where your investment stands.",
  },
  {
    title: "Regulated Industry Expertise",
    description: "Deep experience with HIPAA, SOC 2, GDPR, and US financial compliance. Built for healthcare, fintech, education, and enterprise clients with complex regulatory requirements.",
  },
  {
    title: "Competitive Rates. Zero Compromise.",
    description: "Enterprise-grade engineering talent at rates that outperform US-only staffing — without the quality trade-offs of typical offshore models. Maximum ROI on every dollar spent.",
  },
  {
    title: "End-to-End, Single-Vendor Simplicity",
    description: "Software engineering, cloud infrastructure, cybersecurity, AI, and dedicated teams — all from one accountable partner. No coordination gaps, no blame-shifting, no vendor juggling.",
  },
  {
    title: "Start in Days. Scale in Weeks.",
    description: "Streamlined onboarding and flexible engagement models mean you can activate a dedicated team or launch a project in days — not months of procurement cycles.",
  },
  {
    title: "Proven Enterprise Portfolio",
    description: "200+ projects delivered across North America, Europe, and the Middle East. Our track record spans startups to Fortune-class organizations across 10+ industries.",
  },
  {
    title: "IP Protection & Full Compliance",
    description: "Your intellectual property is protected with robust NDAs, international IP agreements, and data security practices aligned to US and EU legal standards.",
  },
];

const stats = [
  { value: "200+", label: "Projects Delivered", icon: "📦" },
  { value: "50+", label: "Expert Engineers", icon: "👨‍💻" },
  { value: "15+", label: "Countries Served", icon: "🌍" },
  { value: "99%", label: "Client Satisfaction", icon: "⭐" },
];

const testimonialHighlights = [
  { quote: "They operate exactly like a US-based team — no communication gaps, full ownership, and they delivered ahead of schedule.", role: "CTO, Healthcare SaaS Company" },
  { quote: "Best engineering ROI we&apos;ve ever seen. The dedicated team model works seamlessly with our in-house staff.", role: "VP Engineering, E-commerce Platform" },
];

export default function WhyUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 sm:py-32 px-4 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #046bd2 0%, #045cb4 50%, #1e293b 100%)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none" style={{ background: "#32B0E5" }} />
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1.5px, transparent 1.5px)", backgroundSize: "30px 30px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border"
            style={{ backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            Our Advantage
          </motion.span>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Why Bdcalling USA
          </motion.h1>
          <motion.p className="text-lg sm:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            We succeed when you succeed — and that&apos;s not a tagline, it&apos;s how we structure every engagement.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 840 40 720 40C600 40 240 30 0 0L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} transition={{ duration: 0.5 }}
                className="p-6 rounded-2xl border bg-white text-center transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: "#046bd2" }}>{s.value}</div>
                <div className="text-xs font-medium" style={{ color: "#64748b" }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>What Sets Us Apart</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>
              The Bdcalling USA Difference
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-base" style={{ color: "#64748b" }}>
              We&apos;re not the typical offshore vendor. Here&apos;s exactly why clients choose us — and stay with us.
            </p>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {differentiators.map((d, i) => (
              <motion.div key={d.title} variants={fadeUp} transition={{ duration: 0.5 }}
                className="flex gap-4 p-6 rounded-2xl border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #046bd2, #32B0E5)" }}>
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold mb-1.5 text-sm" style={{ color: "#1e293b" }}>{d.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#64748b" }} dangerouslySetInnerHTML={{ __html: d.description }} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Highlights */}
      <section className="py-20 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-12"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Client Feedback</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>What Our Clients Say</h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {testimonialHighlights.map((t) => (
              <motion.div key={t.role} variants={fadeUp} transition={{ duration: 0.5 }}
                className="p-8 rounded-2xl border bg-white" style={{ borderColor: "#E2E8F0" }}>
                <div className="text-3xl mb-4" style={{ color: "#046bd2" }}>&ldquo;</div>
                <p className="text-base leading-relaxed mb-4" style={{ color: "#1e293b" }} dangerouslySetInnerHTML={{ __html: t.quote }} />
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#64748b" }}>{t.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #046bd2 0%, #045cb4 100%)" }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <motion.div className="relative max-w-2xl mx-auto text-center"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to experience the difference?</h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
            Let&apos;s have a direct conversation about your project — no sales pitch, just honest advice.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: "white", color: "#046bd2" }}>
            Contact Our Team
          </Link>
        </motion.div>
      </section>
    </>
  );
}
