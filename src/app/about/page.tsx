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

const values = [
  { title: "Innovation", description: "We invest in emerging technologies — AI, cloud-native architecture, and automation — to solve today's problems with tomorrow's tools.", icon: "💡" },
  { title: "Integrity", description: "Transparent delivery, honest timelines, and clear communication. We operate as trusted partners, not transactional vendors.", icon: "🤝" },
  { title: "Excellence", description: "Every line of code, every sprint, every deployment is held to enterprise-grade standards with rigorous quality assurance.", icon: "⭐" },
  { title: "Customer First", description: "Your success metrics are our KPIs. We align every decision — architecture, team, timeline — to your specific business outcomes.", icon: "🎯" },
  { title: "Global Mindset", description: "Diverse teams, international delivery standards, and deep knowledge of global regulatory frameworks across US, EU, and Middle East markets.", icon: "🌐" },
];

const mission = [
  "Deliver enterprise-grade software and IT solutions that meet the highest global standards.",
  "Build long-term client partnerships grounded in reliability, accountability, and results.",
  "Drive innovation through modern technology, agile execution, and outcome-focused strategy.",
  "Enable organizations worldwide to compete confidently in the digital economy.",
];

const milestones = [
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Skilled Professionals" },
  { value: "15+", label: "Countries Served" },
  { value: "99%", label: "Client Satisfaction" },
];

export default function AboutPage() {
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
            Our Story
          </motion.span>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            About Bdcalling USA
          </motion.h1>
          <motion.p className="text-lg sm:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            Engineering excellence. Global delivery. US accountability.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 840 40 720 40C600 40 240 30 0 0L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-10 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {milestones.map((m) => (
              <motion.div key={m.label} variants={fadeUp} transition={{ duration: 0.5 }}
                className="p-5 rounded-2xl border bg-white text-center"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-3xl font-bold" style={{ color: "#046bd2" }}>{m.value}</div>
                <div className="text-xs font-medium mt-1" style={{ color: "#64748b" }}>{m.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Who We Are</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-5" style={{ color: "#1e293b" }}>
              A Technology Partner, Not Just a Vendor
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "#64748b" }}>
              Bdcalling USA is a US-based technology and software engineering company delivering secure,
              scalable, and intelligent digital solutions to businesses across North America, Europe, and the Middle East.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#64748b" }}>
              We combine deep technical expertise, an engineering-first culture, and international delivery standards
              to help organizations — from fast-growing startups to Fortune-500 enterprises — unlock the full potential
              of digital transformation. We don&apos;t just write code; we own outcomes.
            </p>
          </motion.div>

          <motion.div className="space-y-4"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {[
              { icon: "🏛️", title: "US-Headquartered", desc: "Registered and operated from the United States with global delivery infrastructure." },
              { icon: "🔒", title: "Compliance-Ready", desc: "HIPAA, SOC 2, GDPR, and US financial regulatory frameworks built into every engagement." },
              { icon: "🤝", title: "Partnership Model", desc: "We operate as a true extension of your team — with shared goals, shared risks, shared success." },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} transition={{ duration: 0.4 }}
                className="flex gap-3 p-4 rounded-xl border bg-white" style={{ borderColor: "#E2E8F0" }}>
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "#1e293b" }}>{item.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div className="p-8 rounded-2xl border bg-white" style={{ borderColor: "#E2E8F0" }}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: "linear-gradient(135deg, #046bd2, #32B0E5)" }}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: "#1e293b" }}>Our Vision</h3>
            <p style={{ color: "#64748b" }}>
              To be the most trusted technology partner for forward-thinking organizations — enabling intelligent,
              secure, and scalable digital transformation at a global scale, with US-grade accountability.
            </p>
          </motion.div>

          <motion.div className="p-8 rounded-2xl border bg-white" style={{ borderColor: "#E2E8F0" }}
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: "linear-gradient(135deg, #046bd2, #32B0E5)" }}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: "#1e293b" }}>Our Mission</h3>
            <ul className="space-y-2.5">
              {mission.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "#64748b" }}>
                  <svg className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#046bd2" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-12"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>What Drives Us</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>Our Core Values</h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeUp} transition={{ duration: 0.5 }}
                className="p-6 rounded-2xl border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-2xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#046bd2" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{v.description}</p>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Let&apos;s Build Something Great Together</h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
            Ready to work with a technology partner that takes ownership? Let&apos;s talk.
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
