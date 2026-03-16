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

const techStacks = [
  {
    category: "Programming Languages & Frameworks",
    icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>),
    gradient: "linear-gradient(135deg, #046bd2, #32B0E5)",
    items: [
      { label: "Languages", tags: ["JavaScript", "TypeScript", "Python", "PHP", "Java", "Go"] },
      { label: "Frontend", tags: ["React", "Vue.js", "Angular", "Next.js"] },
      { label: "Backend", tags: ["Node.js", "Django", "Laravel", "Spring Boot"] },
    ],
  },
  {
    category: "Mobile Technologies",
    icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>),
    gradient: "linear-gradient(135deg, #045cb4, #046bd2)",
    items: [
      { label: "Cross-Platform", tags: ["Flutter", "React Native"] },
      { label: "Native", tags: ["Android (Kotlin/Java)", "iOS (Swift)"] },
    ],
  },
  {
    category: "Cloud, DevOps & Security",
    icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>),
    gradient: "linear-gradient(135deg, #1e293b, #334155)",
    items: [
      { label: "Containerization", tags: ["Docker", "Kubernetes"] },
      { label: "Cloud Platforms", tags: ["AWS", "Azure", "Google Cloud"] },
      { label: "DevOps", tags: ["CI/CD Pipelines", "GitHub Actions", "Jenkins"] },
      { label: "Security", tags: ["API Security", "WAF Implementation", "Penetration Testing", "SOC Readiness"] },
    ],
  },
  {
    category: "Data & Analytics",
    icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>),
    gradient: "linear-gradient(135deg, #32B0E5, #046bd2)",
    items: [
      { label: "Databases", tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
      { label: "Data Engineering", tags: ["Data Warehousing", "ETL Pipelines", "Business Intelligence"] },
      { label: "AI / ML", tags: ["TensorFlow", "PyTorch", "OpenAI API", "ML Model Integration"] },
    ],
  },
];

export default function TechnologyPage() {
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
            Our Stack
          </motion.span>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Technology Expertise
          </motion.h1>
          <motion.p className="text-lg sm:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            Cutting-edge solutions across the full technology spectrum — from frontend to cloud.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 840 40 720 40C600 40 240 30 0 0L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Tech Stacks */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Full-Stack Expertise</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>Technologies We Master</h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {techStacks.map((stack) => (
              <motion.div key={stack.category} variants={fadeUp} transition={{ duration: 0.5 }}
                className="group p-8 rounded-2xl border bg-white transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-transform group-hover:scale-110"
                    style={{ background: stack.gradient }}>
                    {stack.icon}
                  </div>
                  <h3 className="font-bold text-base" style={{ color: "#1e293b" }}>{stack.category}</h3>
                </div>
                <div className="space-y-4">
                  {stack.items.map((item) => (
                    <div key={item.label}>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#94a3b8" }}>{item.label}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium transition-colors hover:bg-blue-100"
                            style={{ backgroundColor: "#EFF6FF", color: "#046bd2" }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Have a technology challenge?</h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>Let&apos;s talk about the right stack for your project.</p>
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
