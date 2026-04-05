"use client";

interface ProjectMockupProps {
  gradient: string;
  title: string;
  type: string;
  video?: string;
  tall?: boolean;
}

export default function ProjectMockup({ gradient, title, type, video, tall }: ProjectMockupProps) {
  return (
    <div className={`relative w-full ${tall ? "h-full min-h-[400px]" : "aspect-[16/10]"} overflow-hidden bg-[var(--surface)]`}>
      {/* Subtle gradient accent at top */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${gradient} opacity-40`} />

      {/* Browser mockup */}
      <div className="absolute inset-3 md:inset-4 rounded-lg overflow-hidden bg-background shadow-border flex flex-col">
        {/* Browser bar — clean monochrome */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--border)] flex-shrink-0">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-foreground/10" />
            <div className="w-2 h-2 rounded-full bg-foreground/10" />
            <div className="w-2 h-2 rounded-full bg-foreground/10" />
          </div>
          <div className="flex-1 mx-2">
            <div className="h-5 rounded-md bg-[var(--surface)] flex items-center justify-center">
              <span className="font-mono text-[10px] text-muted">
                {type === "Extension Chrome"
                  ? "chrome://extensions"
                  : title.toLowerCase().replace(/\s/g, "") + ".fr"}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden relative">
          {video ? (
            <>
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent pointer-events-none" />
            </>
          ) : (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-3 w-20 rounded bg-foreground/8" />
                <div className="flex gap-3">
                  <div className="h-2.5 w-12 rounded bg-foreground/5" />
                  <div className="h-2.5 w-12 rounded bg-foreground/5" />
                </div>
              </div>
              <div className="pt-4 space-y-2">
                <div className="h-6 md:h-7 w-3/4 rounded bg-foreground/8" />
                <div className="h-2.5 w-1/2 rounded bg-foreground/5" />
                <div className="h-2.5 w-2/3 rounded bg-foreground/[0.03]" />
              </div>
              <div className="pt-4 grid grid-cols-3 gap-2">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-md ${
                      i % 3 === 0 ? "bg-foreground/8" : "bg-foreground/[0.03]"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
