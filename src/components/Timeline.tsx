"use client";

import { motion } from "framer-motion";
import { t, type Locale } from "@/lib/i18n";

const experiences = [
  {
    period: "2025",
    title: "Développeur IA & Créateur",
    subtitle: "Indépendant",
    description: "Création de plateformes web avec l'IA. Next.js, React, Prisma, Claude AI.",
  },
  {
    period: "2023 — 2024",
    title: "Veille IA & Formation Dev",
    subtitle: "Autodidacte",
    description: "Formation intensive IA génératives et développement web moderne.",
  },
  {
    period: "2022 — 2024",
    title: "Assistant Directeur Artistique",
    subtitle: "WATSA",
    description: "Bookings & contrats, clubs Barta et Cabane des Amis. Relations agences, VHR, logistique.",
  },
  {
    period: "2015 — 2024",
    title: "Label Manager & PR",
    subtitle: "Azzur, La Dame Noir, Sweet Music, Hosted, Family Name",
    description: "Contrats, remixeurs, streaming, diffusion réseaux.",
  },
  {
    period: "2014 — 2023",
    title: "Fondateur Sweet Music",
    subtitle: "sweetmusic.fr",
    description: "50M d'écoutes, 2500+ titres, 500K d'audience. Graphisme, développement, rédaction.",
  },
  {
    period: "2010 — 2023",
    title: "Chargé de Production Événementiel",
    subtitle: "Sweet Music",
    description: "200+ événements produits dans la capitale.",
  },
  {
    period: "2017 — 2018",
    title: "Alternance Placeminute",
    subtitle: "Billetterie en ligne",
    description: "Prospection, blog WordPress, reporter vidéo/photo sur événements.",
  },
];

const formations = [
  { period: "2023 — 2024", title: "IA & Formation Web autonome" },
  { period: "2017 — 2018", title: "Bachelor Chargé de production Event — EFAP Paris" },
  { period: "2013 — 2016", title: "Bachelor Chef de Projet Web — HETIC Paris" },
  { period: "2005 — 2006", title: "Electronic Music Producer — SAE Paris" },
];

const skills: { name: string; cat: "ia" | "dev" | "design" | "com" | "creative" }[] = [
  { name: "Vibecoding", cat: "ia" },
  { name: "Claude Code", cat: "ia" },
  { name: "Claude AI", cat: "ia" },
  { name: "Cursor", cat: "ia" },
  { name: "ChatGPT", cat: "ia" },
  { name: "Antigravity", cat: "ia" },
  { name: "Vercel", cat: "dev" },
  { name: "WordPress", cat: "dev" },
  { name: "Suite Adobe", cat: "design" },
  { name: "Canva", cat: "design" },
  { name: "Gestion de Projet", cat: "com" },
  { name: "Communication Digitale", cat: "com" },
  { name: "SEO/Ads", cat: "com" },
  { name: "Réseaux Sociaux", cat: "com" },
  { name: "Création de contenu", cat: "com" },
  { name: "Plume Créative", cat: "creative" },
];

const catConfig = {
  ia: { label: "IA & Outils", color: "from-blue-500 to-cyan-400" },
  dev: { label: "Dev", color: "from-violet-500 to-purple-400" },
  design: { label: "Design", color: "from-pink-500 to-rose-400" },
  com: { label: "Communication", color: "from-amber-500 to-orange-400" },
  creative: { label: "Créatif", color: "from-emerald-500 to-teal-400" },
};

export default function Timeline({ locale }: { locale: Locale }) {
  return (
    <section id="parcours" className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32">
      {/* Section divider */}
      <div className="gradient-line-full mb-24" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
          {t(locale, "timeline.label")}
        </span>
        <h2 className="font-sans text-4xl md:text-5xl font-semibold tracking-heading leading-tight">
          {t(locale, "timeline.title")}
        </h2>
        <div className="gradient-line max-w-[80px] mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
        {/* Left — Expériences */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-sm font-medium text-muted uppercase tracking-widest mb-8 pb-3 border-b border-[var(--border)]"
          >
            {t(locale, "timeline.experiences")}
          </motion.h3>

          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group py-5 border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface)]/50 px-3 -mx-3 rounded-lg transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-sans text-base font-semibold tracking-subheading group-hover:text-gradient transition-colors duration-200">
                      {exp.title}
                    </h4>
                    <span className="font-mono text-xs text-[var(--accent)] block mt-0.5">
                      {exp.subtitle}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted whitespace-nowrap mt-1">
                    {exp.period}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed mt-2">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — Formations + Skills */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-sm font-medium text-muted uppercase tracking-widest mb-8 pb-3 border-b border-[var(--border)]"
          >
            {t(locale, "timeline.formations")}
          </motion.h3>

          <div className="space-y-0 mb-14">
            {formations.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group py-5 border-b border-[var(--border)] last:border-0 flex items-start justify-between gap-4 hover:bg-[var(--surface)]/50 px-3 -mx-3 rounded-lg transition-colors duration-200"
              >
                <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                  {f.title}
                </span>
                <span className="font-mono text-xs text-muted whitespace-nowrap mt-0.5">
                  {f.period}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-sm font-medium text-muted uppercase tracking-widest mb-8 pb-3 border-b border-[var(--border)]"
          >
            {t(locale, "timeline.skills")}
          </motion.h3>

          <div className="space-y-5">
            {(Object.keys(catConfig) as Array<keyof typeof catConfig>).map((cat, catIndex) => {
              const catSkills = skills.filter((s) => s.cat === cat);
              if (catSkills.length === 0) return null;
              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: catIndex * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${catConfig[cat].color}`} />
                    <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
                      {catConfig[cat].label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {catSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="font-mono text-xs px-3 py-1.5 rounded-md pill-gradient text-foreground/70 hover:text-foreground transition-colors duration-200"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
