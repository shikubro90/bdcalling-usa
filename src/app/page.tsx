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

const services = [
  {
    title: "Custom Software Engineering",
    description: "Enterprise-grade applications built for scale, speed, and long-term performance — from SaaS platforms to complex system integrations.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    gradient: "linear-gradient(135deg, #046bd2, #32B0E5)",
  },
  {
    title: "Cloud & Cybersecurity",
    description: "Modernize infrastructure on AWS, Azure, or Google Cloud while securing your ecosystem with zero-trust architecture and SOC readiness.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    gradient: "linear-gradient(135deg, #045cb4, #046bd2)",
  },
  {
    title: "Dedicated Engineering Teams",
    description: "Extend your in-house team with pre-vetted global engineers who operate on your timezone, follow your processes, and own outcomes.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    gradient: "linear-gradient(135deg, #1e293b, #334155)",
  },
  {
    title: "AI Agents, RAG & Fine-Tuning",
    description: "Autonomous AI agents, retrieval-augmented generation, LLM fine-tuning, AI infrastructure, and production-grade ML systems built to run reliably at scale.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    gradient: "linear-gradient(135deg, #32B0E5, #046bd2)",
  },
];

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Expert Engineers" },
  { value: "15+", label: "Countries Served" },
  { value: "99%", label: "Client Satisfaction" },
];

const differentiators = [
  {
    title: "One Partner. Every Capability.",
    description: "Software, cloud, security, AI, and dedicated teams — all from a single, accountable partner with no hand-offs or coordination gaps.",
  },
  {
    title: "US-Based. Globally Delivered.",
    description: "Headquartered in the United States with a global delivery network. US reliability, compliance standards, and communication — at competitive rates.",
  },
  {
    title: "Sprint-Based. Outcome-Driven.",
    description: "We operate with transparent sprint reviews, SLA dashboards, and agile governance frameworks — so you always know exactly where your project stands.",
  },
  {
    title: "Regulated Industry Expertise",
    description: "Deep knowledge of HIPAA, SOC 2, GDPR, and US financial compliance. Built for healthcare, fintech, education, and enterprise environments.",
  },
];

const regions = [
  { code: "US", label: "United States" },
  { code: "GB", label: "United Kingdom" },
  { code: "EU", label: "Europe" },
  { code: "AE", label: "Middle East" },
  { code: "BD", label: "South Asia" },
];

const trustedBy = [
  "Healthcare", "Fintech", "E-commerce", "Logistics", "Education", "Real Estate",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #046bd2 0%, #045cb4 45%, #1e293b 100%)" }}
      >
        <div className="absolute top-10 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none" style={{ background: "#32B0E5" }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#046bd2" }} />
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#ffffff" }} />
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1.5px, transparent 1.5px)", backgroundSize: "32px 32px" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center py-24 sm:py-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 border"
              style={{ backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "white" }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              US-Based Global Technology Partner
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ color: "white" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Build Smarter.{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #32B0E5, #ffffff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Scale Faster.
            </span>
            <br />Lead with Confidence.
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.85)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Bdcalling USA delivers enterprise software, cloud transformation, cybersecurity, AI platforms,
            and dedicated remote teams — all from one accountable US-based partner. Grow smarter, not just faster.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: "white", color: "#046bd2" }}>
              Start Your Project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border-2 transition-all hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}>
              Explore Services
            </Link>
          </motion.div>

          {/* Trusted by industries */}
          <motion.div
            className="mt-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
              Trusted across industries
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {trustedBy.map((ind) => (
                <span key={ind}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.75)" }}>
                  {ind}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
            variants={stagger}
            initial="hidden"
            animate="visible"
            transition={{ delayChildren: 0.6 }}
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="text-center">
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1200 50 840 60 720 60C600 60 240 50 0 0L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Core Services</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: "#1e293b" }}>
              One Partner. Every Capability.
            </h2>
            <p className="text-lg mt-3 max-w-2xl mx-auto" style={{ color: "#64748b" }}>
              From idea to enterprise scale — we cover the full technology lifecycle with deep expertise and end-to-end accountability.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((svc) => (
              <motion.div key={svc.title} variants={fadeUp} transition={{ duration: 0.5 }}
                className="group p-6 rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: svc.gradient }}>
                  {svc.icon}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>{svc.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{svc.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-10"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <Link href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg, #046bd2, #045cb4)" }}>
              View All Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AI Feature Strip */}
      <section className="py-16 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}>
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#32B0E5" }} />
        <div className="relative max-w-6xl mx-auto">
          <motion.div className="text-center mb-10"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border mb-3"
              style={{ backgroundColor: "rgba(50,176,229,0.1)", borderColor: "rgba(50,176,229,0.25)", color: "#32B0E5" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-current" />
              AI & Agentic Systems
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
              We Build AI That Works in Production
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
              Not demos — real systems. From autonomous agents to fine-tuned models and RAG pipelines.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {[
              { icon: "🤖", label: "AI Agents & Agentic AI" },
              { icon: "🔍", label: "RAG Pipelines" },
              { icon: "🧬", label: "LLM Fine-Tuning" },
              { icon: "⚙️", label: "AI Infrastructure" },
              { icon: "⚡", label: "Workflow Automation" },
              { icon: "💬", label: "Conversational AI" },
              { icon: "📊", label: "Predictive Analytics" },
              { icon: "👁️", label: "Computer Vision" },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeUp} transition={{ duration: 0.3 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border transition-all hover:border-blue-400/40 cursor-default"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}>
                <span className="text-lg shrink-0">{item.icon}</span>
                <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.75)" }}>{item.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-8"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Link href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-white/10"
              style={{ borderColor: "rgba(50,176,229,0.4)", color: "#32B0E5" }}>
              Explore All AI Services
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Bdcalling */}
      <section className="py-20 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2" style={{ color: "#1e293b" }}>
              We Succeed When You Succeed
            </h2>
            <p className="text-lg mt-3 max-w-2xl mx-auto" style={{ color: "#64748b" }}>
              Not just a vendor — a long-term technology partner built on accountability, transparency, and shared outcomes.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {differentiators.map((d) => (
              <motion.div key={d.title} variants={fadeUp} transition={{ duration: 0.5 }}
                className="flex gap-4 p-6 rounded-2xl border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, #046bd2, #32B0E5)" }}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: "#1e293b" }}>{d.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{d.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-10"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Link href="/why-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border-2 transition-all hover:bg-blue-50"
              style={{ borderColor: "#046bd2", color: "#046bd2" }}>
              See All Differentiators
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)" }}>
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#32B0E5" }}>Our Reach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Globally Delivered. US Accountable.</h2>
            <p className="text-lg mb-12 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.65)" }}>
              Headquartered in the United States with delivery teams across 4 continents —
              giving you global talent without sacrificing US-standard communication and governance.
            </p>
          </motion.div>

          <motion.div className="flex flex-wrap justify-center gap-4"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {regions.map((r) => (
              <motion.div key={r.code} variants={fadeUp} transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-2 px-8 py-5 rounded-2xl border transition-all hover:scale-105 cursor-default"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.1)" }}>
                <span className="text-2xl font-bold" style={{ color: "#32B0E5" }}>{r.code}</span>
                <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>{r.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #046bd2 0%, #045cb4 100%)" }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <motion.div className="relative max-w-3xl mx-auto text-center"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-8" style={{ color: "rgba(255,255,255,0.85)" }}>
            Let&apos;s have a real conversation about your goals — no fluff, no obligation.
            Just a direct discussion about how we can help you win.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: "white", color: "#046bd2" }}>
            Start a Conversation
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </section>
    </>
  );
}
