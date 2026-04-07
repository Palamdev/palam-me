"use client";

interface ProjectFilterProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function ProjectFilter({ categories, active, onChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`
            rounded-full px-4 py-1.5 text-xs font-medium
            transition-all duration-200
            ${
              cat === active
                ? "bg-foreground text-background scale-105"
                : "shadow-ring text-muted hover:text-foreground scale-100"
            }
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
