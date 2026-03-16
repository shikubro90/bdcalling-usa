"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const industries = [
  {
    title: "Healthcare & Life Sciences",
    description: "HIPAA-compliant platforms, EHR integrations, telehealth solutions, and secure patient data management built to US healthcare standards.",
    icon: "🏥",
    tags: ["HIPAA Compliant", "EHR Integration", "Telehealth"],
  },
  {
    title: "Financial Services & Fintech",
    description: "Secure, SOC 2-compliant fintech solutions for banking, lending, insurance, payments, and investment management platforms.",
    icon: "💰",
    tags: ["SOC 2", "PCI DSS", "Open Banking"],
  },
  {
    title: "Retail & E-commerce",
    description: "High-performance commerce platforms, inventory automation, AI-driven personalization, and omnichannel customer experiences.",
    icon: "🛒",
    tags: ["Shopify & Custom", "AI Personalization", "Omnichannel"],
  },
  {
    title: "Education & EdTech",
    description: "FERPA-compliant LMS platforms, virtual classrooms, AI-tutoring systems, and digital learning tools that scale to millions of users.",
    icon: "🎓",
    tags: ["FERPA Compliant", "LMS", "AI Tutoring"],
  },
  {
    title: "Logistics & Supply Chain",
    description: "Real-time tracking, route optimization, warehouse management, and supply chain automation for complex global operations.",
    icon: "🚚",
    tags: ["Real-Time Tracking", "Route Optimization", "WMS"],
  },
  {
    title: "Real Estate & PropTech",
    description: "Property management platforms, AR/VR virtual tours, MLS integrations, and smart listing tools for modern real estate operations.",
    icon: "🏢",
    tags: ["AR/VR Tours", "MLS Integration", "Property Management"],
  },
  {
    title: "Manufacturing & Industry",
    description: "ERP implementations, IoT-connected factory floors, predictive maintenance systems, and supply chain visibility platforms.",
    icon: "🏭",
    tags: ["ERP / MES", "IoT Integration", "Predictive Maintenance"],
  },
  {
    title: "Professional Services",
    description: "Workflow automation, CRM platforms, and digital transformation for consulting, legal, accounting, and staffing firms.",
    icon: "📋",
    tags: ["CRM", "Workflow Automation", "Client Portals"],
  },
  {
    title: "Startups & High-Growth Companies",
    description: "MVP development, technical co-founding support, scalable architecture, and rapid-iteration engineering for venture-backed startups.",
    icon: "🚀",
    tags: ["MVP Development", "Scalable Architecture", "Rapid Iteration"],
  },
];

export default function IndustriesPage() {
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
            Sectors We Serve
          </motion.span>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Industry-Aligned Solutions
          </motion.h1>
          <motion.p className="text-lg sm:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            Deep domain knowledge, US regulatory expertise, and battle-tested delivery across every major sector.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 840 40 720 40C600 40 240 30 0 0L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Industries</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>Built for Your Industry's Real Challenges</h2>
            <p className="mt-3 max-w-2xl mx-auto text-base" style={{ color: "#64748b" }}>
              We don&apos;t just understand technology — we understand the compliance requirements, workflows, and operational
              realities of each industry we serve.
            </p>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {industries.map((ind) => (
              <motion.div key={ind.title} variants={fadeUp} transition={{ duration: 0.4 }}
                className="group p-6 rounded-2xl border bg-white transition-all hover:shadow-lg hover:-translate-y-1 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-3xl mb-4 transition-transform group-hover:scale-110 inline-block">{ind.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>{ind.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748b" }}>{ind.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ind.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ backgroundColor: "#EFF6FF", color: "#046bd2" }}>
                      {tag}
                    </span>
                  ))}
                </div>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Don&apos;t see your industry?</h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
            We work across many verticals. Reach out and let&apos;s discuss your specific context and requirements.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: "white", color: "#046bd2" }}>
            Talk to Our Team
          </Link>
        </motion.div>
      </section>
    </>
  );
}
