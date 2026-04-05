"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import ProjectMockup from "./ProjectMockup";

const gridClasses = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
];

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projets" className="section-light">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
            Projets
          </span>
          <h2 className="font-sans text-4xl md:text-5xl font-semibold tracking-heading leading-tight">
            Ce que je construis
          </h2>
          <div className="gradient-line max-w-[80px] mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto">
          {projects.map((project, i) => {
            const isBig = gridClasses[i]?.includes("row-span-2");

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                className={gridClasses[i] || "md:col-span-1"}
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
        </div>
      </div>
    </section>
  );
}
