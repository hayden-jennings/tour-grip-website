"use client";

import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";

import { SequencePlayer } from "./sequence-player";

export function ScrollStory() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.18,
  });
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(
    prefersReducedMotion ? scrollYProgress : smoothProgress,
    "change",
    (value) => {
      setProgress(value);
    },
  );

  return (
    <section className="story-shell" ref={containerRef}>
      <div className="story-stage">
        <SequencePlayer
          progress={progress}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
      </div>
    </section>
  );
}
