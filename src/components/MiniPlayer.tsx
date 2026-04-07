"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const track = {
  title: "Sweet Music — Electronic Selection",
  src: "/audio/sweet-sample.mp3",
};

export default function MiniPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  const toggleExpand = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  const togglePlay = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!audioRef.current || hasError) return;
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        audioRef.current.play().catch(() => setHasError(true));
        setPlaying(true);
      }
    },
    [playing, hasError]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
    };
    const onError = () => setHasError(true);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onError);
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <audio ref={audioRef} src={track.src} preload="none" />

      <button
        onClick={expanded ? undefined : toggleExpand}
        className={`
          nav-glass shadow-ring rounded-full relative overflow-hidden
          transition-all duration-300 ease-out cursor-pointer
          flex items-center gap-2
          ${
            expanded
              ? "px-4 py-2 min-w-[260px] sm:min-w-[280px] hover:scale-[1.02]"
              : "w-9 h-9 sm:w-8 sm:h-8 justify-center hover:scale-110"
          }
        `}
        aria-label={expanded ? "Audio player" : "Open audio player"}
      >
        {!expanded ? (
          /* Collapsed: music icon */
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        ) : (
          <>
            {/* Close button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (playing && audioRef.current) {
                  audioRef.current.pause();
                  setPlaying(false);
                }
                setExpanded(false);
                setProgress(0);
              }}
              className="shrink-0 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
              aria-label="Close player"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--foreground)"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Play / Pause */}
            <button
              onClick={togglePlay}
              className="shrink-0 hover:opacity-70 transition-opacity cursor-pointer"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="var(--foreground)"
                >
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="var(--foreground)"
                >
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              )}
            </button>

            {/* Track name */}
            <span className="font-mono text-[11px] text-[var(--muted)] max-w-[200px] truncate select-none">
              {hasError ? "Audio unavailable" : track.title}
            </span>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--muted)]/10">
              <div
                className="h-full transition-[width] duration-200 ease-linear"
                style={{
                  width: `${progress}%`,
                  background: `linear-gradient(90deg, var(--accent), var(--accent-2))`,
                }}
              />
            </div>
          </>
        )}
      </button>
    </div>
  );
}
