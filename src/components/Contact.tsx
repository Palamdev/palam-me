"use client";

import { motion } from "framer-motion";
import { t, type Locale } from "@/lib/i18n";

const socials = [
  { name: "X", href: "https://x.com/sweetmusicfr" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/francois-palamara" },
  { name: "Instagram", href: "https://www.instagram.com/sweetmusicfr" },
];

export default function Contact({ locale }: { locale: Locale }) {
  return (
    <section id="contact" className="relative section-dark overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 bg-[var(--accent)]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 bg-[var(--accent-2)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-white/30 uppercase tracking-widest mb-4 block">
            {t(locale, "contact.label")}
          </span>
          <h2 className="font-sans text-5xl md:text-7xl font-semibold tracking-display leading-[1.05] text-white mb-6">
            {t(locale, "contact.title").split("\n").map((line, i, arr) => (
              <span key={i}>
                {i === arr.length - 1 ? <span className="text-gradient-animated">{line}</span> : line}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h2>
          <p className="text-white/40 text-lg leading-relaxed max-w-md mx-auto">
            {t(locale, "contact.subtitle")}
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-lg mx-auto space-y-3"
        >
          <a
            href="mailto:francois@palam.me"
            className="group flex items-center gap-4 p-5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-300"
            style={{ boxShadow: "rgba(255,255,255,0.06) 0px 0px 0px 1px" }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] flex items-center justify-center flex-shrink-0 group-hover:rotate-2 transition-transform duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-white/25 block">Email</span>
              <span className="text-white/70 group-hover:text-white transition-colors font-medium">francois@palam.me</span>
            </div>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="ml-auto text-white/15 group-hover:text-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0">
              <path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/francois-palamara"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-all duration-300"
            style={{ boxShadow: "rgba(255,255,255,0.06) 0px 0px 0px 1px" }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0077b5] to-[#00a0dc] flex items-center justify-center flex-shrink-0 group-hover:rotate-2 transition-transform duration-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="text-xs text-white/25 block">LinkedIn</span>
              <span className="text-white/70 group-hover:text-white transition-colors font-medium">François Palamara</span>
            </div>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="ml-auto text-white/15 group-hover:text-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0">
              <path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-6 mt-10"
        >
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-white/25 hover:text-white transition-colors duration-200"
            >
              {s.name}
            </a>
          ))}
        </motion.div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-sans font-semibold text-lg tracking-heading">
            palam<span className="text-gradient">.me</span>
          </span>
          <span className="font-mono text-xs text-white/20">
            © 2025 François Palamara
          </span>
        </div>
      </div>
    </section>
  );
}
