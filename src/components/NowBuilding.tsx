"use client";

const items = [
  "Building QRink...",
  "Writing a novel...",
  "Pitching on Dpitch...",
  "Managing Azzur Music...",
  "Designing with ClickWebsite...",
  "Curating on Sweet Music...",
  "Vibing on Skyin...",
];

export default function NowBuilding() {
  const separator = " \u00b7 ";
  const content = items.join(separator);
  // Duplicate for seamless loop
  const marqueeText = `${content}${separator}${content}${separator}`;

  return (
    <section className="relative w-full overflow-hidden py-3">
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Gradient fade edges */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[var(--surface)] to-transparent opacity-40" />

      <div
        className="whitespace-nowrap font-mono text-xs text-muted"
        style={{
          animation: "marquee-scroll 40s linear infinite",
          width: "max-content",
        }}
      >
        {marqueeText}
      </div>
    </section>
  );
}
