"use client";

import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const hovering = useRef(false);
  const visible = useRef(false);
  const rafRef = useRef<number>(0);

  const animate = useCallback(() => {
    // Ring follows mouse with smooth easing
    ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
    ring.current.y += (mouse.current.y - ring.current.y) * 0.18;

    const dot = dotRef.current;
    const r = ringRef.current;
    if (dot && r) {
      dot.style.transform = `translate(${mouse.current.x - 3}px, ${mouse.current.y - 3}px)`;
      dot.style.opacity = visible.current ? "1" : "0";

      const size = hovering.current ? 48 : 32;
      r.style.width = `${size}px`;
      r.style.height = `${size}px`;
      r.style.transform = `translate(${ring.current.x - size / 2}px, ${ring.current.y - size / 2}px)`;
      r.style.opacity = visible.current ? "0.5" : "0";
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      visible.current = true;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      hovering.current =
        t.tagName === "A" ||
        t.tagName === "BUTTON" ||
        !!t.closest("a") ||
        !!t.closest("button");
    };

    const onLeave = () => { visible.current = false; };
    const onEnter = () => { visible.current = true; };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[100] rounded-full"
        style={{
          width: 6,
          height: 6,
          background: "var(--foreground)",
          opacity: 0,
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[99] rounded-full"
        style={{
          width: 32,
          height: 32,
          border: "1px solid var(--accent)",
          opacity: 0,
          willChange: "transform, width, height",
          transition: "width 0.2s, height 0.2s",
        }}
      />
    </>
  );
}
