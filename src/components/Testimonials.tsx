"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "François a su comprendre notre vision et la traduire en un site qui nous ressemble. Créatif, réactif, passionné.",
    name: "Meloko & Konvex",
    role: "Fondateurs, Azzur Music",
  },
  {
    quote: "Un travail de qualité sur la durée. 3 ans de collaboration, des centaines de releases, toujours au rendez-vous.",
    name: "Sweet Music",
    role: "Label & Blog, 50M d'écoutes",
  },
  {
    quote: "Il capte l'idée en 5 minutes et livre un truc qui dépasse ce qu'on avait imaginé. Rare.",
    name: "Julien",
    role: "Associé, Sweet Music Uploader",
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <div className="gradient-line-full mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
          Ils en parlent
        </span>
        <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-heading">
          Retours de collaborateurs
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 rounded-xl shadow-border card-glow"
          >
            {/* Quote mark */}
            <span className="text-3xl text-gradient leading-none block mb-4">&ldquo;</span>

            <p className="text-foreground/70 text-sm leading-relaxed mb-6">
              {t.quote}
            </p>

            <div className="border-t border-[var(--border)] pt-4">
              <span className="font-sans font-semibold text-sm block">
                {t.name}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {t.role}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
