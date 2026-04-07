"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { t, type Locale } from "@/lib/i18n";

export default function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-border bg-[var(--surface)] flex items-center justify-center">
            <Image
              src="/francois.png"
              alt="François Palamara"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
            {t(locale, "about.label")}
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-heading leading-tight mb-6">
            {t(locale, "about.title").split("\n").map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </h2>
          <div className="space-y-4 text-foreground/60 leading-relaxed">
            <p>{t(locale, "about.p1")}</p>
            <p>{t(locale, "about.p2")}</p>
            <p>{t(locale, "about.p3")}</p>
          </div>
          <div className="gradient-line max-w-[60px] mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
