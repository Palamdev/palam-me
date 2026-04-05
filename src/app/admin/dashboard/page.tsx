"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  status: string;
  year: string;
  sortOrder: number;
  video: string | null;
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchProjects = async () => {
    const res = await fetch("/api/admin/projects");
    if (res.status === 401) {
      router.push("/admin");
      return;
    }
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Supprimer "${title}" ?`)) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    fetchProjects();
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const newProjects = [...projects];
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= newProjects.length) return;

    [newProjects[index], newProjects[swapIndex]] = [newProjects[swapIndex], newProjects[index]];

    const items = newProjects.map((p, i) => ({ id: p.id, sortOrder: i }));
    setProjects(newProjects);

    await fetch("/api/admin/projects/reorder", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground/40 font-mono">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-black/5 px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="font-display font-bold text-lg tracking-tighter">
            <span className="text-accent">palam</span>
            <span className="text-violet">.me</span>
            <span className="text-foreground/30 ml-2 font-mono text-xs">admin</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-mono text-xs text-foreground/40 hover:text-accent transition-colors"
          >
            Voir le site
          </Link>
          <button
            onClick={handleLogout}
            className="font-mono text-xs text-foreground/40 hover:text-red-400 transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="px-6 md:px-12 py-8 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold">Projets</h2>
          <Link
            href="/admin/dashboard/new"
            className="px-4 py-2 rounded-xl bg-accent text-background font-display font-semibold text-sm hover:bg-accent/90 transition-colors"
          >
            + Nouveau projet
          </Link>
        </div>

        <div className="space-y-2">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-black/5 hover:border-accent/20 transition-colors"
            >
              {/* Reorder */}
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="text-foreground/30 hover:text-accent disabled:opacity-20 text-xs"
                >
                  ▲
                </button>
                <button
                  onClick={() => handleMove(index, 1)}
                  disabled={index === projects.length - 1}
                  className="text-foreground/30 hover:text-accent disabled:opacity-20 text-xs"
                >
                  ▼
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold truncate">{project.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-[10px] text-foreground/40">{project.year}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-black/5 text-foreground/40">
                    {project.type}
                  </span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                      project.status === "En cours"
                        ? "bg-accent/10 text-accent"
                        : "bg-violet/10 text-violet"
                    }`}
                  >
                    {project.status}
                  </span>
                  {project.video && (
                    <span className="font-mono text-[10px] text-foreground/30">video</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/dashboard/edit/${project.id}`}
                  className="px-3 py-1.5 rounded-lg bg-black/5 font-mono text-xs text-foreground/60 hover:text-accent hover:bg-accent/10 transition-colors"
                >
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(project.id, project.title)}
                  className="px-3 py-1.5 rounded-lg bg-black/5 font-mono text-xs text-foreground/60 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
