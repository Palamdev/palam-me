"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const GRADIENT_PRESETS = [
  { label: "Bleu-Vert", value: "from-blue-600 via-teal-500 to-emerald-400" },
  { label: "Orange-Violet", value: "from-orange-500 via-pink-500 to-purple-600" },
  { label: "Rouge-Rose", value: "from-red-500 via-rose-500 to-pink-500" },
  { label: "Vert-Lime", value: "from-accent via-lime-400 to-emerald-500" },
  { label: "Violet-Bleu", value: "from-purple-500 via-indigo-500 to-blue-600" },
  { label: "Cyan-Violet", value: "from-cyan-500 via-blue-500 to-violet-600" },
  { label: "Ambre-Rouge", value: "from-amber-500 via-orange-500 to-red-500" },
  { label: "Fuchsia-Rose", value: "from-fuchsia-500 via-pink-500 to-rose-500" },
  { label: "Emeraude-Cyan", value: "from-emerald-500 via-teal-500 to-cyan-600" },
  { label: "Pierre-Ambre", value: "from-stone-600 via-stone-500 to-amber-700" },
];

interface ProjectData {
  id?: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string;
  year: string;
  status: string;
  type: string;
  link: string;
  gradient: string;
  video: string;
  features: string;
  visibility: string;
}

export default function ProjectForm({
  initialData,
  isEdit,
}: {
  initialData?: ProjectData;
  isEdit: boolean;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState<ProjectData>(
    initialData || {
      slug: "",
      title: "",
      subtitle: "",
      description: "",
      longDescription: "",
      tags: "",
      year: new Date().getFullYear().toString(),
      status: "En cours",
      type: "Website",
      link: "",
      gradient: GRADIENT_PRESETS[0].value,
      video: "",
      features: "",
      visibility: "public",
    }
  );

  const updateField = (field: keyof ProjectData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === "title" && !isEdit) {
      setForm((prev) => ({
        ...prev,
        [field]: value,
        slug: value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      }));
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const { url } = await res.json();
      setForm((prev) => ({ ...prev, video: url }));
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      features: form.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      link: form.link || null,
      video: form.video || null,
      visibility: form.visibility,
    };

    const url = isEdit
      ? `/api/admin/projects/${form.id}`
      : "/api/admin/projects";

    const res = await fetch(url, {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
    }
    setSaving(false);
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl bg-card border border-black/10 text-foreground focus:border-accent focus:outline-none font-mono text-sm";
  const labelClass = "block font-mono text-xs text-foreground/50 mb-1.5";

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-black/5 px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="font-display font-bold text-lg tracking-tighter">
            <span className="text-accent">palam</span>
            <span className="text-violet">.me</span>
            <span className="text-foreground/30 ml-2 font-mono text-xs">
              {isEdit ? "modifier" : "nouveau"}
            </span>
          </h1>
        </div>
        <button
          onClick={() => router.push("/admin/dashboard")}
          className="font-mono text-xs text-foreground/40 hover:text-accent transition-colors"
        >
          Retour
        </button>
      </header>

      <main className="px-6 md:px-12 py-8 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title & Slug */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Titre</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => updateField("slug", e.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Subtitle & Year */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Sous-titre</label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => updateField("subtitle", e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Année</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => updateField("year", e.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Type & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Type</label>
              <select
                value={form.type}
                onChange={(e) => updateField("type", e.target.value)}
                className={inputClass}
              >
                <option>Website</option>
                <option>Web App</option>
                <option>App Mobile</option>
                <option>Extension Chrome</option>
                <option>Service</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Statut</label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className={inputClass}
              >
                <option>En cours</option>
                <option>En ligne</option>
              </select>
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className={labelClass}>Visibilité</label>
            <select
              value={form.visibility}
              onChange={(e) => updateField("visibility", e.target.value)}
              className={inputClass}
            >
              <option value="public">Projet public</option>
              <option value="perso">Projet perso</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description courte</label>
            <textarea
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              className={inputClass + " h-20 resize-none"}
              required
            />
          </div>

          {/* Long Description */}
          <div>
            <label className={labelClass}>Description longue</label>
            <textarea
              value={form.longDescription}
              onChange={(e) => updateField("longDescription", e.target.value)}
              className={inputClass + " h-32 resize-none"}
              required
            />
          </div>

          {/* Link */}
          <div>
            <label className={labelClass}>Lien (optionnel)</label>
            <input
              type="url"
              value={form.link}
              onChange={(e) => updateField("link", e.target.value)}
              className={inputClass}
              placeholder="https://..."
            />
          </div>

          {/* Tags */}
          <div>
            <label className={labelClass}>Tags (séparés par des virgules)</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => updateField("tags", e.target.value)}
              className={inputClass}
              placeholder="Website, Design, Next.js"
            />
          </div>

          {/* Features */}
          <div>
            <label className={labelClass}>Fonctionnalités (une par ligne)</label>
            <textarea
              value={form.features}
              onChange={(e) => updateField("features", e.target.value)}
              className={inputClass + " h-32 resize-none"}
              placeholder={"Feature 1\nFeature 2\nFeature 3"}
            />
          </div>

          {/* Gradient */}
          <div>
            <label className={labelClass}>Gradient</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {GRADIENT_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => updateField("gradient", preset.value)}
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${preset.value} border-2 transition-all ${
                    form.gradient === preset.value
                      ? "border-accent scale-110"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                  title={preset.label}
                />
              ))}
            </div>
            <input
              type="text"
              value={form.gradient}
              onChange={(e) => updateField("gradient", e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Video */}
          <div>
            <label className={labelClass}>Vidéo</label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={form.video}
                onChange={(e) => updateField("video", e.target.value)}
                className={inputClass + " flex-1"}
                placeholder="/uploads/video.mp4"
              />
              <label className="px-4 py-2.5 rounded-xl bg-accent/10 text-accent font-mono text-xs cursor-pointer hover:bg-accent/20 transition-colors whitespace-nowrap">
                {uploading ? "Upload..." : "Upload"}
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
              </label>
            </div>
            {form.video && (
              <video
                src={form.video}
                className="mt-3 rounded-lg w-full max-h-48 object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            )}
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-accent text-background font-display font-semibold hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              {saving ? "..." : isEdit ? "Enregistrer" : "Créer le projet"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin/dashboard")}
              className="px-6 py-3 rounded-xl bg-card border border-black/10 font-display font-semibold text-foreground/60 hover:text-foreground transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
