"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/technology", label: "Technology" },
  { href: "/why-us", label: "Why Us" },
  { href: "/engagements", label: "Engagements" },
  { href: "/contact", label: "Contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0f172a" }} className="text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          {/* Brand */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #046bd2, #32B0E5)" }}
              >
                B
              </div>
              <span className="text-lg font-bold text-white">
                Bdcalling <span style={{ color: "#32B0E5" }}>USA</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#94a3b8" }}>
              Your global partner for intelligent digital transformation. Engineering excellence
              delivered with precision, speed, and global standards.
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{ borderColor: "rgba(50,176,229,0.3)", color: "#32B0E5", backgroundColor: "rgba(50,176,229,0.05)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Available for new projects
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white flex items-center gap-1.5 group"
                    style={{ color: "#94a3b8" }}
                  >
                    <span
                      className="w-1 h-1 rounded-full transition-all group-hover:w-2"
                      style={{ backgroundColor: "#32B0E5" }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@bdcalling-usa.com"
                  className="flex items-center gap-3 text-sm transition-colors hover:text-white group"
                  style={{ color: "#94a3b8" }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                    style={{ backgroundColor: "rgba(50,176,229,0.1)" }}
                  >
                    <svg className="w-4 h-4" style={{ color: "#32B0E5" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  info@bdcalling-usa.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: "#94a3b8" }}>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(50,176,229,0.1)" }}
                >
                  <svg className="w-4 h-4" style={{ color: "#32B0E5" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                XXX-XXX-XXXX
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: "#94a3b8" }}>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(50,176,229,0.1)" }}
                >
                  <svg className="w-4 h-4" style={{ color: "#32B0E5" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                United States
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div
          className="mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-3 text-xs"
          style={{ borderColor: "rgba(255,255,255,0.07)", color: "#64748b" }}
        >
          <p>&copy; {new Date().getFullYear()} Bdcalling USA. All rights reserved.</p>
          <p>Built with precision. Delivered with excellence.</p>
        </div>
      </div>
    </footer>
  );
}
