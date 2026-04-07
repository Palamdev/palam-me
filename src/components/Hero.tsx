"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { t, translations, type Locale } from "@/lib/i18n";

export default function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-28 pb-24 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hero-gradient">
        <motion.div
          animate={{ x: [0, 40, -30, 0], y: [0, -50, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/5 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ background: "var(--glow-1)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 30, 0], y: [0, 30, -40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/3 right-1/5 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: "var(--glow-2)" }}
        />
        <motion.div
          animate={{ x: [0, 20, -20, 0], y: [0, -20, 30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-[80px]"
          style={{ background: "linear-gradient(135deg, var(--glow-1), var(--glow-2))" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col-reverse md:flex-row md:items-center md:gap-16">
        {/* Text content */}
        <div className="w-full md:w-3/5">
          {/* Name */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-sans font-semibold text-4xl md:text-8xl tracking-display leading-[1.05]"
            >
              François
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-sans font-semibold text-4xl md:text-8xl tracking-display leading-[1.05] text-gradient-animated"
            >
              Palamara
            </motion.h1>
          </div>

          {/* Gradient line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            className="gradient-line max-w-xs origin-left mb-8"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-lg md:text-xl text-muted max-w-lg leading-relaxed mb-8"
          >
            {t(locale, "hero.tagline")}
            <br />
            <span className="text-foreground font-medium">
              {t(locale, "hero.subtitle")}
            </span>
          </motion.p>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="flex flex-wrap gap-2"
          >
            {(translations[locale].hero.tags as readonly string[]).map(
              (tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.08 }}
                  className="font-mono text-xs px-3 py-1.5 rounded-full pill-gradient text-muted hover:text-foreground transition-colors duration-200"
                >
                  {tag}
                </motion.span>
              )
            )}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="flex gap-3 mt-10"
          >
            <a
              href="#projets"
              className="relative bg-foreground text-background px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">{t(locale, "hero.cta1")}</span>
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-lg text-sm font-medium shadow-ring text-foreground hover:bg-[var(--surface)] transition-colors duration-200"
            >
              {t(locale, "hero.cta2")}
            </a>
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full md:w-2/5 mb-10 md:mb-0"
        >
          <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-border gradient-border group">
            <Image
              src="/francois.png"
              alt="François Palamara"
              fill
              className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
              priority
            />
            {/* Subtle gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[11px] text-muted tracking-widest uppercase">
          {t(locale, "hero.scroll")}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-8 bg-gradient-to-b from-[var(--accent)] via-[var(--accent-2)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
