"use client";

import { useEffect, useRef } from "react";
import { useInView, useSpring, useMotionValue, motion } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  // Handle infinity case
  if (value === "∞") {
    return (
      <div ref={ref} className="flex flex-col items-center">
        <motion.span
          className="text-gradient-animated font-sans font-semibold text-3xl md:text-4xl tracking-display"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          ∞
        </motion.span>
        <span className="font-mono text-[10px] text-muted uppercase tracking-wider mt-0.5">
          {label}
        </span>
      </div>
    );
  }

  // Extract numeric part and suffix
  const match = value.match(/^([\d.]+)(.*)$/);
  const numericValue = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";

  return (
    <div ref={ref} className="flex flex-col items-center">
      <AnimatedNumber
        target={numericValue}
        suffix={suffix}
        isInView={isInView}
      />
      <span className="font-mono text-[10px] text-muted uppercase tracking-wider mt-0.5">
        {label}
      </span>
    </div>
  );
}

function AnimatedNumber({
  target,
  suffix,
  isInView,
}: {
  target: number;
  suffix: string;
  isInView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    duration: 2000,
    bounce: 0,
  });
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
    }
  }, [isInView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (nodeRef.current) {
        const isInteger = Number.isInteger(target);
        const formatted = isInteger
          ? Math.round(latest).toString()
          : latest.toFixed(1);
        nodeRef.current.textContent = formatted + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, suffix, target]);

  return (
    <span
      ref={nodeRef}
      className="text-gradient-animated font-sans font-semibold text-3xl md:text-4xl tracking-display"
    >
      0{suffix}
    </span>
  );
}
