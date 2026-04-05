"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import ProjectMockup from "@/components/ProjectMockup";
import CustomCursor from "@/components/CustomCursor";

export default function ProjectPage() {
  const params = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [otherProjects, setOtherProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects/${params.slug}`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data) {
          setProject(data.project);
          setOtherProjects(data.otherProjects);
        }
        setLoading(false);
      });
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-foreground/50 font-mono">Chargement...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-foreground/50">Projet introuvable.</p>
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <div className="noise-overlay" />

      {/* Back nav */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 backdrop-blur-md bg-background/80 border-b border-black/5 flex items-center justify-between"
      >
        <Link
          href="/#projets"
          className="flex items-center gap-2 font-mono text-sm text-foreground/60 hover:text-accent transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M15 10H5M5 10L10 5M5 10L10 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Retour
        </Link>
        <span className="font-display font-bold text-lg tracking-tighter">
          <span className="text-accent">palam</span>
          <span className="text-violet">.me</span>
        </span>
      </motion.nav>

      <main className="pt-24">
        {/* Hero */}
        <section className="px-6 md:px-12 lg:px-24 py-16 md:py-24 relative overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-[0.07]`}
          />
          <div className="relative z-10 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="font-mono text-sm text-foreground/40">
                  {project.year}
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/5 text-foreground/40">
                  {project.type}
                </span>
                <span
                  className={`font-mono text-xs px-3 py-1 rounded-full ${
                    project.status === "En cours"
                      ? "bg-accent/10 text-accent"
                      : "bg-violet/10 text-violet"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4">
                {project.title}
              </h1>
              <p className="text-xl md:text-2xl text-foreground/50 max-w-2xl">
                {project.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mockup showcase */}
        <section className="px-6 md:px-12 lg:px-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <ProjectMockup
              gradient={project.gradient}
              title={project.title}
              type={project.type}
              video={project.video}
            />
          </motion.div>
        </section>

        {/* Content */}
        <section className="px-6 md:px-12 lg:px-24 py-16 md:py-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                À propos
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed">
                {project.longDescription}
              </p>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-accent text-background font-display font-semibold hover:bg-accent/90 transition-colors"
                >
                  Visiter le site
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M5 15L15 5M15 5H5M15 5V15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="font-display text-lg font-semibold mb-4 text-foreground/70">
                Fonctionnalités
              </h3>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-foreground/50"
                  >
                    <span className="text-accent mt-1.5">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                        <rect width="12" height="12" rx="2" />
                      </svg>
                    </span>
                    <span className="text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-black/5">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground/70">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1.5 rounded-md bg-black/5 text-foreground/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Other projects */}
        <section className="px-6 md:px-12 lg:px-24 py-16 border-t border-black/5">
          <h2 className="font-display text-2xl font-bold mb-10">
            Autres projets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/projets/${p.slug}`}>
                  <div className="project-card group bg-card border border-black/5 rounded-xl overflow-hidden">
                    <div className="p-1.5">
                      <div
                        className={`w-full aspect-[16/9] rounded-lg bg-gradient-to-br ${p.gradient} opacity-20`}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-lg group-hover:text-accent transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-foreground/40 mt-1">{p.type}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="px-6 md:px-12 lg:px-24 py-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-display font-bold text-lg tracking-tighter">
            <span className="text-accent">palam</span>
            <span className="text-violet">.me</span>
          </Link>
          <span className="font-mono text-xs text-foreground/30">
            © 2025 François Palamara
          </span>
        </div>
      </main>
    </>
  );
}
