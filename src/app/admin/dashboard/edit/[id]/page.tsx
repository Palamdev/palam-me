"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProjectForm from "../../ProjectForm";

export default function EditProject() {
  const params = useParams();
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      const res = await fetch("/api/admin/projects");
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const projects = await res.json();
      const project = projects.find(
        (p: { id: number }) => p.id === parseInt(params.id as string)
      );

      if (!project) {
        router.push("/admin/dashboard");
        return;
      }

      setData({
        ...project,
        tags: JSON.parse(project.tags).join(", "),
        features: JSON.parse(project.features).join("\n"),
        link: project.link || "",
        video: project.video || "",
        visibility: project.visibility || "public",
      });
      setLoading(false);
    };

    fetchProject();
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground/40 font-mono">Chargement...</p>
      </div>
    );
  }

  return <ProjectForm initialData={data!} isEdit={true} />;
}
