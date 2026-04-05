"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import ProjectMockup from "./ProjectMockup";

interface Props {
  projects: Project[];
}

// Bento grid classes for mobile (same as original Projects.tsx)
const gridClasses = [
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
];

function MobileGrid({ projects }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 px-6">
      {projects.map((project, i) => (
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
        >
          <Link href={`/projets/${project.slug}`} className="block">
            <div className="group rounded-2xl overflow-hidden glass-card flex flex-col">
              <div className="transform group-hover:scale-[1.02] transition-transform duration-500">
                <ProjectMockup
                  gradient={project.gradient}
                  title={project.title}
                  type={project.type}
                  video={project.video}
                />
              </div>
              <div className="flex-1 flex flex-col p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] text-foreground/40">{project.year}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full glass-tag text-foreground/40">{project.type}</span>
                  <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${project.status === "En cours" ? "bg-accent/10 text-accent" : "bg-violet/10 text-violet"}`}>{project.status}</span>
                </div>
                <h3 className="font-display text-lg font-bold mb-1.5 group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                <p className="text-foreground/50 text-xs leading-relaxed mb-3 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[9px] px-2 py-0.5 rounded-md glass-tag text-foreground/40">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

function DesktopCarousel({ projects }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const totalProjects = projects.length;
  const anglePerCard = 360 / totalProjects;

  const rawRotation = useMotionValue(0);
  const rotation = useSpring(rawRotation, { stiffness: 80, damping: 30, mass: 0.5 });

  const [activeIndex, setActiveIndex] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);
  const autoRotationRef = useRef<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const radius = typeof window !== "undefined" && window.innerWidth < 1024 ? 400 : 600;

  // Track active index from rotation
  useEffect(() => {
    const unsubscribe = rotation.on("change", (val) => {
      const normalized = (((-val % 360) + 360) % 360);
      const idx = Math.round(normalized / anglePerCard) % totalProjects;
      setActiveIndex(idx);
    });
    return unsubscribe;
  }, [rotation, anglePerCard, totalProjects]);

  // Auto-rotate
  useEffect(() => {
    if (isHovered || isDragging.current) return;
    let lastTime = performance.now();
    const speed = 0.6;
    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      rawRotation.set(rawRotation.get() - speed * delta);
      autoRotationRef.current = requestAnimationFrame(animate);
    };
    autoRotationRef.current = requestAnimationFrame(animate);
    return () => { if (autoRotationRef.current) cancelAnimationFrame(autoRotationRef.current); };
  }, [isHovered, rawRotation]);

  // Drag
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    startRotation.current = rawRotation.get();
    if (autoRotationRef.current) cancelAnimationFrame(autoRotationRef.current);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [rawRotation]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    rawRotation.set(startRotation.current + deltaX * 0.5);
  }, [rawRotation]);

  const handlePointerUp = useCallback(() => { isDragging.current = false; }, []);

  // Scroll wheel — one notch = one full card
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const dir = e.deltaY > 0 ? -1 : 1;
      rawRotation.set(rawRotation.get() + dir * anglePerCard);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [rawRotation, anglePerCard]);

  const snapTo = (index: number) => {
    setIsHovered(true);
    if (autoRotationRef.current) cancelAnimationFrame(autoRotationRef.current);
    rawRotation.set(-index * anglePerCard);
    setTimeout(() => setIsHovered(false), 3000);
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative mx-auto select-none"
        style={{ perspective: "1400px", height: "520px" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setIsHovered(false); isDragging.current = false; }}
      >
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d", rotateY: rotation }}
        >
          {projects.map((project, i) => {
            const angle = i * anglePerCard;
            return (
              <motion.div
                key={project.slug}
                className="absolute"
                style={{
                  width: "min(440px, 38vw)",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                }}
              >
                <Link
                  href={`/projets/${project.slug}`}
                  className="block"
                  onClick={(e) => {
                    if (Math.abs(rawRotation.get() - startRotation.current) > 5) e.preventDefault();
                  }}
                  draggable={false}
                >
                  <div className="rounded-2xl overflow-hidden glass-card hover:shadow-2xl hover:ring-1 hover:ring-accent/20 transition-all duration-300">
                    <ProjectMockup
                      gradient={project.gradient}
                      title={project.title}
                      type={project.type}
                      video={project.video}
                    />
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[10px] text-foreground/40">{project.year}</span>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full glass-tag text-foreground/40">{project.type}</span>
                        <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${project.status === "En cours" ? "bg-accent/10 text-accent" : "bg-violet/10 text-violet"}`}>{project.status}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold mb-1.5">{project.title}</h3>
                      <p className="text-foreground/50 text-sm leading-relaxed line-clamp-2">{project.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Number navigation */}
      <div className="flex justify-center items-center gap-1 mt-8">
        {projects.map((project, i) => (
          <button
            key={project.slug}
            onClick={() => snapTo(i)}
            className={`font-mono text-xs px-2.5 py-1.5 rounded-lg transition-all duration-400 ${
              i === activeIndex
                ? "bg-accent/15 text-accent scale-110"
                : "text-foreground/30 hover:text-foreground/60 hover:bg-foreground/5"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      <motion.p
        key={activeIndex}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center font-mono text-xs text-foreground/40 mt-3"
      >
        {projects[activeIndex]?.title}
      </motion.p>
    </>
  );
}

export default function Projects3DCarousel({ projects }: Props) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section id="projets" className="py-24 md:py-32 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="px-6 md:px-12 lg:px-24 mb-12 md:mb-16"
      >
        <span className="font-mono text-sm text-accent mb-4 block">
          {`// projets`}
        </span>
      </motion.div>

      {isMobile ? <MobileGrid projects={projects} /> : <DesktopCarousel projects={projects} />}
    </section>
  );
}
