"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { t, type Locale } from "@/lib/i18n";
import ProjectMockup from "./ProjectMockup";
import ProjectFilter from "./ProjectFilter";
import AnimatedCounter from "./AnimatedCounter";

const gridClasses = [
  "md:col-span-2 md:row-span-2",   // 0 — Déclic (big)
  "md:col-span-2 md:row-span-1",   // 1 — Azzur (wide)
  "md:col-span-2 md:row-span-2",   // 2 — Sweet Music (big)
  "md:col-span-2 md:row-span-1",   // 3 — palam.me (wide)
  "md:col-span-4 md:row-span-2",   // 4 — Dpitch (full width, hero)
  "md:col-span-2 md:row-span-1",   // 5 — Watch Music (wide)
  "md:col-span-1 md:row-span-1",   // 6 — Music Uploader (small)
  "md:col-span-1 md:row-span-1",   // 7 — Event Promoter (small)
];

const categoriesBase = ["Website", "Web App", "Extension", "App Desktop"];

function getProjectCategory(type: string): string {
  if (type.includes("Extension")) return "Extension";
  if (type.includes("App Desktop")) return "App Desktop";
  if (type.includes("Web App") || type.includes("SaaS")) return "Web App";
  return "Website";
}

export default function Projects({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const allLabel = t(locale, "projects.filters.all");
  const [filter, setFilter] = useState(allLabel);

  const filtered = filter === allLabel
    ? projects
    : projects.filter((p) => getProjectCategory(p.type) === filter);

  return (
    <section id="projets" className="section-light">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
            {t(locale, "projects.label")}
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-semibold tracking-heading leading-tight">
            {t(locale, "projects.title")}
          </h2>
          <div className="gradient-line max-w-[80px] mt-4" />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <ProjectFilter
            categories={[allLabel, ...categoriesBase]}
            active={filter}
            onChange={setFilter}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto"
          >
            {filtered.map((project, i) => {
              const originalIndex = projects.indexOf(project);
              const isBig = gridClasses[originalIndex]?.includes("row-span-2");

              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                  className={filter === allLabel ? (gridClasses[originalIndex] || "md:col-span-2") : "md:col-span-2 md:row-span-2"}
                >
                  <Link href={`/projets/${project.slug}`} className="block h-full">
                    <div className="group h-full rounded-xl overflow-hidden bg-background shadow-border card-glow gradient-border flex flex-col">
                      {/* Mockup */}
                      <div className="transform group-hover:scale-[1.01] transition-transform duration-500">
                        <ProjectMockup
                          gradient={project.gradient}
                          title={project.title}
                          type={project.type}
                          video={project.video}
                          screenshot={project.screenshot}
                          metrics={project.metrics}
                          features={project.features}
                        />
                      </div>

                      {/* Info */}
                      <div className={`flex-1 flex flex-col ${isBig ? "p-5" : "p-4"}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-mono text-[10px] text-muted">
                            {project.year}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full shadow-ring text-muted">
                            {project.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              project.status === "En cours" ? "bg-amber-500 status-dot" : "bg-emerald-500"
                            }`} />
                            <span className={`font-mono text-[10px] ${
                              project.status === "En cours"
                                ? "text-amber-600 dark:text-amber-400"
                                : "text-emerald-600 dark:text-emerald-400"
                            }`}>
                              {project.status}
                            </span>
                          </span>
                        </div>

                        <h3 className={`font-sans font-semibold tracking-subheading mb-1 group-hover:text-gradient transition-colors duration-200 ${
                          isBig ? "text-xl" : "text-base"
                        }`}>
                          {project.title}
                        </h3>

                        <p className={`text-muted leading-relaxed mb-3 flex-1 ${
                          isBig ? "text-sm" : "text-xs"
                        }`}>
                          {project.description}
                        </p>

                        {/* Animated metrics */}
                        {project.metrics && project.metrics.length > 0 && (
                          <div className="flex items-end gap-4 mb-3 pt-2 border-t border-[var(--border)]">
                            {project.metrics.map((m, mi) => (
                              <AnimatedCounter key={mi} value={m.value} label={m.label} />
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[9px] px-2 py-0.5 rounded-md pill-gradient text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
