"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const steps = [
      { target: 30, delay: 100 },
      { target: 60, delay: 200 },
      { target: 85, delay: 150 },
      { target: 95, delay: 300 },
      { target: 100, delay: 200 },
    ];

    let timeout: NodeJS.Timeout;
    let currentStep = 0;

    const advance = () => {
      if (currentStep < steps.length) {
        const step = steps[currentStep];
        setProgress(step.target);
        currentStep++;
        timeout = setTimeout(advance, step.delay);
      } else {
        setIsExiting(true);
        setTimeout(onComplete, 600);
      }
    };

    timeout = setTimeout(advance, 300);
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-10"
          >
            <h1 className="font-sans text-5xl md:text-7xl font-semibold tracking-display">
              palam<span className="text-gradient">.me</span>
            </h1>

            <div className="w-48 h-[2px] bg-[var(--border)] rounded-full overflow-hidden">
              <motion.div
                className="h-full preloader-bar rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-[200] bg-background"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      )}
    </AnimatePresence>
  );
}
