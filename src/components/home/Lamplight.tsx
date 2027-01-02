"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

/** Sparks above the flame: left %, drift, seconds per rise, head start. */
const SPARKS = [
  [29, "1.5rem", 7, 0.5],
  [31, "-1rem", 9, 3],
  [33, "2.5rem", 8, 5.5],
  [30, "3rem", 11, 7],
  [34, "-1.5rem", 10, 1.5],
  [32, "0.75rem", 12, 9.5],
] as const;

/**
 * The light of the flame in the homepage film still, moving over the scene.
 * It never stops by itself, so it has a pause button (WCAG 2.2.2), and it
 * rests while the hero is off screen.
 */
export function Lamplight() {
  const layerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    if (!layerRef.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting)
    );
    observer.observe(layerRef.current);
    return () => observer.disconnect();
  }, []);

  const Icon = paused ? Play : Pause;

  return (
    <>
      <div
        ref={layerRef}
        aria-hidden="true"
        data-still={paused || !onScreen || undefined}
        className="lamplight pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="lamp-glow" />
        <div className="lamp-glow lamp-glow-wide" />
        {SPARKS.map(([left, drift, seconds, start]) => (
          <span
            key={left}
            className="lamp-spark"
            style={
              {
                left: `${left}%`,
                "--drift": drift,
                animationDuration: `${seconds}s`,
                animationDelay: `-${start}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Play background motion" : "Pause background motion"}
        className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full text-ink-invert-soft transition-colors hover:text-ink-invert motion-reduce:hidden sm:bottom-5 sm:right-5"
      >
        <Icon className="size-5" aria-hidden="true" />
      </button>
    </>
  );
}
