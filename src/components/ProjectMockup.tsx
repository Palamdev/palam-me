"use client";

import Image from "next/image";

interface ProjectMockupProps {
  gradient: string;
  title: string;
  type: string;
  video?: string;
  screenshot?: string;
  metrics?: { value: string; label: string }[];
  features?: string[];
  tall?: boolean;
}

export default function ProjectMockup({
  gradient,
  title,
  type,
  screenshot,
  metrics,
  features,
  tall,
}: ProjectMockupProps) {
  const hasVisual = !!screenshot;

  if (!hasVisual) {
    // Option B: Hero card with metrics + gradient
    return (
      <div
        className={`relative w-full ${tall ? "h-full min-h-[400px]" : "aspect-[16/10]"} overflow-hidden`}
      >
        {/* Gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-15`} />
        <div className={`absolute inset-0 bg-gradient-to-t from-background/80 to-transparent`} />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-5 md:p-6">
          {/* Metrics */}
          {metrics && metrics.length > 0 && (
            <div className="flex items-end gap-5 mb-4">
              {metrics.map((m, i) => (
                <div key={i}>
                  <span className={`font-sans font-semibold text-3xl md:text-4xl tracking-display bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                    {m.value}
                  </span>
                  <span className="block font-mono text-[10px] text-muted uppercase tracking-wider mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Features preview */}
          {!metrics && features && features.length > 0 && (
            <div className="space-y-1.5 mb-2">
              {features.slice(0, 3).map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${gradient}`} />
                  <span className="font-mono text-[11px] text-muted">{f}</span>
                </div>
              ))}
            </div>
          )}

          {/* Type badge */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${gradient}`} />
            <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
              {type}
            </span>
          </div>
        </div>

        {/* Decorative gradient orb */}
        <div className={`absolute top-4 right-4 w-24 h-24 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-2xl`} />
      </div>
    );
  }

  // MacBook frame with screenshot
  return (
    <div
      className={`relative w-full ${tall ? "h-full min-h-[400px]" : "aspect-[16/10]"} overflow-hidden bg-[var(--surface)] p-4 md:p-5`}
    >
      <div className="relative w-full h-full">
        {/* Screen bezel */}
        <div className="absolute inset-0 rounded-lg bg-[#1a1a1a] p-[3px] pb-0">
          {/* Camera notch */}
          <div className="absolute top-[3px] left-1/2 -translate-x-1/2 z-10 w-3 h-3 rounded-full bg-[#0a0a0a] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1a2a1a]" />
          </div>

          {/* Screen content */}
          <div className="relative w-full h-[calc(100%-8px)] rounded-t-md overflow-hidden bg-black">
            {screenshot && (
              <Image
                src={screenshot}
                alt={title}
                fill
                className="object-cover object-top"
              />
            )}
          </div>
        </div>

        {/* MacBook base/hinge */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] h-[4px] bg-[#2a2a2a] rounded-b-sm" />
        <div className="absolute -bottom-[4px] left-1/2 -translate-x-1/2 w-[50%] h-[4px] bg-[#1a1a1a] rounded-b-lg" />
      </div>
    </div>
  );
}
