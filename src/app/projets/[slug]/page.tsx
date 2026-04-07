"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-48 h-[2px] bg-[var(--border)] rounded-full overflow-hidden">
          <div className="h-full preloader-bar rounded-full w-1/2" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted font-mono text-sm">Projet introuvable.</p>
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <div className="noise-overlay" />

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between px-5 py-2.5 rounded-full nav-glass shadow-ring">
          <Link
            href="/#projets"
            className="flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Retour
          </Link>
          <Link href="/" className="font-sans font-semibold text-lg tracking-heading">
            palam<span className="text-gradient">.me</span>
          </Link>
        </div>
      </motion.nav>

      <PageTransition>
      <main className="pt-24 bg-background">
        {/* Hero — full width with screenshot background */}
        <section className="relative overflow-hidden min-h-[70vh] flex items-end">
          {/* Background: screenshot or gradient */}
          {project.screenshot ? (
            <>
              <div className="absolute inset-0">
                <Image
                  src={project.screenshot}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Dark overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
            </>
          ) : (
            <>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
            </>
          )}

          {/* Content over image */}
          <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 pb-12 md:pb-16 pt-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-xs text-white/40">{project.year}</span>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full text-white/50 bg-white/10 backdrop-blur-sm">
                  {project.type}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${project.status === "En cours" ? "bg-amber-400 status-dot" : "bg-emerald-400"}`} />
                  <span className={`font-mono text-[11px] ${project.status === "En cours" ? "text-amber-400" : "text-emerald-400"}`}>
                    {project.status}
                  </span>
                </span>
              </div>

              {/* Title */}
              <h1 className="font-sans text-3xl md:text-7xl lg:text-8xl font-semibold tracking-display leading-[1.05] text-white mb-3">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-white/50 max-w-xl">
                {project.subtitle}
              </p>

              {/* Metrics inline */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="flex items-end gap-8 mt-8">
                  {project.metrics.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <span className="font-sans font-semibold text-3xl md:text-4xl tracking-display text-white">
                        {m.value}
                      </span>
                      <span className="block font-mono text-[10px] text-white/30 uppercase tracking-wider mt-1">
                        {m.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* CTA */}
              {project.link && (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="inline-flex items-center gap-2 mt-8 bg-white text-black px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/90 transition-colors group"
                >
                  Visiter le site
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                    <path d="M5 15L15 5M15 5H8M15 5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>
              )}
            </motion.div>
          </div>
        </section>

        {/* Case Study — Problem → Solution → Result */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 md:px-12 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "?", label: "Le besoin", text: project.description },
                { icon: "→", label: "La solution", text: project.longDescription.split(".").slice(0, 2).join(".") + "." },
                { icon: "✓", label: "Le résultat", text: project.metrics.map((m) => `${m.value} ${m.label}`).join(" · ") },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-xl shadow-border"
                >
                  <span className="text-2xl text-gradient block mb-3">{step.icon}</span>
                  <span className="font-mono text-[10px] text-muted uppercase tracking-widest block mb-2">{step.label}</span>
                  <p className="text-foreground/70 text-sm leading-relaxed">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Content */}
        <section className="max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left — Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <span className="font-mono text-xs uppercase tracking-widest mb-4 block text-gradient">
                À propos
              </span>
              <div className="gradient-line max-w-[60px] mb-6" />
              <p className="text-foreground/70 text-lg leading-relaxed">
                {project.longDescription}
              </p>

            </motion.div>

            {/* Right — Features + Tags */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
                Fonctionnalités
              </span>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-foreground/60"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full mt-2 bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                    <span className="text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-[var(--border)]">
                <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
                  Tags
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1.5 rounded-md pill-gradient text-muted"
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
        {otherProjects.length > 0 && (
          <section className="section-light">
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
              <span className="font-mono text-xs uppercase tracking-widest mb-3 block text-gradient">
                Autres projets
              </span>
              <h2 className="font-sans text-2xl font-semibold tracking-heading mb-10">
                Explorer
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {otherProjects.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link href={`/projets/${p.slug}`}>
                      <div className="group bg-background rounded-xl overflow-hidden shadow-border card-glow gradient-border">
                        {/* Preview */}
                        <div className="relative w-full aspect-[16/9] overflow-hidden bg-[var(--surface)]">
                          {p.screenshot ? (
                            <Image
                              src={p.screenshot}
                              alt={p.title}
                              fill
                              className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          ) : (
                            <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-15`} />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-sans font-semibold tracking-subheading group-hover:text-gradient transition-colors">
                            {p.title}
                          </h3>
                          <p className="text-xs text-muted mt-1">{p.type}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="section-dark">
          <div className="max-w-5xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="font-sans font-semibold text-lg tracking-heading text-white">
              palam<span className="text-gradient">.me</span>
            </Link>
            <span className="font-mono text-xs text-white/20">
              © 2025 François Palamara
            </span>
          </div>
        </div>
      </main>
      </PageTransition>
    </>
  );
}
