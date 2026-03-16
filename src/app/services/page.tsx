"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const aiServices = [
  {
    title: "AI Agents & Agentic AI",
    description: "Deploy autonomous AI agents that reason, plan, and execute multi-step workflows — browsing the web, writing code, calling APIs, and completing complex tasks with minimal human supervision.",
    tags: ["LangChain / LangGraph", "OpenAI Assistants API", "Tool-Use & Function Calling", "Multi-Agent Orchestration"],
    icon: "🤖",
  },
  {
    title: "RAG — Retrieval-Augmented Generation",
    description: "Build AI systems that answer questions using your private documents, databases, and knowledge bases — with accurate, source-cited responses grounded in your real data.",
    tags: ["Vector Databases (Pinecone, Weaviate, pgvector)", "Semantic Search", "Hybrid Retrieval", "Knowledge Base Pipelines"],
    icon: "🔍",
  },
  {
    title: "LLM Fine-Tuning",
    description: "Train custom language models on your proprietary data — creating specialized AI that understands your industry terminology, tone, and domain-specific tasks far better than generic models.",
    tags: ["LoRA / QLoRA Fine-Tuning", "Instruction Tuning", "RLHF / RLAIF", "Domain-Specific Model Adaptation"],
    icon: "🧬",
  },
  {
    title: "AI Infrastructure Development",
    description: "Design and build the scalable infrastructure your AI products need — from GPU cluster management and model serving to MLOps pipelines and real-time inference APIs.",
    tags: ["GPU Cluster Setup (AWS/GCP/Azure)", "Model Serving (vLLM, TGI)", "MLOps Pipelines", "Inference Optimization & Quantization"],
    icon: "⚙️",
  },
  {
    title: "AI Workflow Automation",
    description: "Automate entire business processes with AI — from document ingestion and data extraction to decision-making workflows that run 24/7 without human intervention.",
    tags: ["n8n / Zapier AI Flows", "Document AI & OCR", "Intelligent Process Automation", "LLM-Powered Decision Engines"],
    icon: "⚡",
  },
  {
    title: "Conversational AI & Chatbots",
    description: "Build production-grade AI assistants for customer support, internal help desks, and sales — with memory, multi-turn reasoning, and seamless escalation to human agents.",
    tags: ["GPT-4o / Claude / Gemini", "Voice AI (Whisper + TTS)", "Multi-Turn Conversation", "CRM & Helpdesk Integration"],
    icon: "💬",
  },
  {
    title: "Predictive Analytics & ML Models",
    description: "Leverage your historical data to forecast demand, detect anomalies, score leads, and power recommendation engines — turning raw data into competitive advantage.",
    tags: ["Demand Forecasting", "Anomaly Detection", "Recommendation Systems", "Customer Churn Prediction"],
    icon: "📊",
  },
  {
    title: "Computer Vision & Multimodal AI",
    description: "Build systems that see and understand — from quality inspection on factory floors to document parsing, image classification, and multimodal AI that works with text, images, and video together.",
    tags: ["Object Detection & Recognition", "Document & Invoice Parsing", "Video Analysis", "Multimodal LLM Integration"],
    icon: "👁️",
  },
];

const services = [
  {
    title: "Custom Software Development",
    tagline: "Enterprise-grade applications from greenfield builds to legacy modernization.",
    capabilities: [
      "Custom enterprise web & mobile applications",
      "SaaS platform architecture & development",
      "API design, integration & system modernization",
      "UI/UX design with conversion-focused engineering",
      "Quality assurance, testing & DevOps automation",
    ],
    icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>),
    gradient: "linear-gradient(135deg, #046bd2, #32B0E5)",
  },
  {
    title: "Cloud & Cybersecurity",
    tagline: "Cloud-native infrastructure with zero-trust security and full compliance baked in.",
    capabilities: [
      "Cloud strategy, migration & infrastructure setup",
      "AWS, Azure & Google Cloud engineering",
      "Zero-trust architecture & WAF implementation",
      "Penetration testing & vulnerability assessments",
      "SOC readiness, HIPAA & SOC 2 compliance",
    ],
    icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>),
    gradient: "linear-gradient(135deg, #045cb4, #046bd2)",
  },
  {
    title: "Dedicated Remote Teams",
    tagline: "Pre-vetted global engineers who integrate with your team and own outcomes.",
    capabilities: [
      "Full-stack, frontend & backend engineers",
      "AI/ML engineers & data scientists",
      "Project managers & Scrum masters",
      "DevOps & cloud infrastructure engineers",
      "QA specialists & UI/UX designers",
    ],
    icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
    gradient: "linear-gradient(135deg, #1e293b, #334155)",
  },
  {
    title: "ERP & Digital Platforms",
    tagline: "Deploy intelligent platforms that unify operations and accelerate growth.",
    capabilities: [
      "ERP implementation & business process automation",
      "CRM & customer journey platforms",
      "HR, finance & operations management systems",
      "E-commerce platforms & marketplace development",
      "AR/VR solutions for real estate, education & enterprise",
    ],
    icon: (<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>),
    gradient: "linear-gradient(135deg, #32B0E5, #046bd2)",
  },
];

const process = [
  { step: "01", title: "Discovery & Strategy", desc: "Deep-dive into your goals, data, and technical environment to define the right AI or software architecture." },
  { step: "02", title: "Design & Planning", desc: "Sprint-based roadmaps, model selection, and architecture blueprints — reviewed before a single line of code is written." },
  { step: "03", title: "Agile Development", desc: "Transparent sprint cycles with regular demos, SLA dashboards, and clear delivery milestones." },
  { step: "04", title: "Launch & Scale", desc: "Rigorous testing, staged deployment, and post-launch support to ensure performance at enterprise scale." },
];

export default function ServicesPage() {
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
            Full-Spectrum Technology Services
          </motion.span>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Our Services
          </motion.h1>
          <motion.p className="text-lg sm:text-xl max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.8)" }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            From AI agents and fine-tuned models to cloud infrastructure and dedicated engineering teams — one partner, every capability.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 0C1200 30 840 40 720 40C600 40 240 30 0 0L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* AI Services — Featured */}
      <section className="py-20 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border"
              style={{ backgroundColor: "rgba(4,107,210,0.08)", borderColor: "rgba(4,107,210,0.2)", color: "#046bd2" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#046bd2" }} />
              AI & Machine Learning
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-3" style={{ color: "#1e293b" }}>
              AI Services
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-base" style={{ color: "#64748b" }}>
              We build production-grade AI systems — not demos. From autonomous agents and fine-tuned LLMs
              to RAG pipelines and AI infrastructure, we deliver AI that works reliably at scale.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {aiServices.map((ai) => (
              <motion.div key={ai.title} variants={fadeUp} transition={{ duration: 0.4 }}
                className="group p-6 rounded-2xl border bg-white transition-all hover:shadow-xl hover:-translate-y-1 cursor-default flex flex-col"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-3xl mb-4 transition-transform group-hover:scale-110 inline-block">{ai.icon}</div>
                <h3 className="font-bold text-sm mb-2" style={{ color: "#1e293b" }}>{ai.title}</h3>
                <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: "#64748b" }}>{ai.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t" style={{ borderColor: "#F1F5F9" }}>
                  {ai.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ backgroundColor: "#EFF6FF", color: "#046bd2" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-10"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg, #046bd2, #045cb4)" }}>
              Discuss Your AI Project
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>Core Capabilities</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>Software, Cloud & Teams</h2>
            <p className="mt-3 max-w-2xl mx-auto text-base" style={{ color: "#64748b" }}>
              Beyond AI — full-stack engineering, cloud infrastructure, cybersecurity, and dedicated global teams.
            </p>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {services.map((svc) => (
              <motion.div key={svc.title} variants={fadeUp} transition={{ duration: 0.5 }}
                className="group p-8 rounded-2xl border bg-white transition-all hover:shadow-xl hover:-translate-y-1 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: svc.gradient }}>
                    {svc.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: "#1e293b" }}>{svc.title}</h3>
                    <p className="text-sm mt-1" style={{ color: "#64748b" }}>{svc.tagline}</p>
                  </div>
                </div>
                <ul className="space-y-2 border-t pt-4" style={{ borderColor: "#F1F5F9" }}>
                  {svc.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-sm" style={{ color: "#64748b" }}>
                      <svg className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#046bd2" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {cap}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "#046bd2" }}>How We Work</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "#1e293b" }}>Our Delivery Process</h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {process.map((p) => (
              <motion.div key={p.step} variants={fadeUp} transition={{ duration: 0.4 }}
                className="p-6 rounded-2xl border bg-white text-center transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default"
                style={{ borderColor: "#E2E8F0" }}>
                <div className="text-2xl font-bold mb-3" style={{ color: "#046bd2" }}>{p.step}</div>
                <h4 className="font-bold text-sm mb-2" style={{ color: "#1e293b" }}>{p.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: "#64748b" }}>{p.desc}</p>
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
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to build your next solution?</h2>
          <p className="mb-8 text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
            Tell us about your project. We&apos;ll respond within 24 hours with a clear next step.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: "white", color: "#046bd2" }}>
            Start the Conversation
          </Link>
        </motion.div>
      </section>
    </>
  );
}
