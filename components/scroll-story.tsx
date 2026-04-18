"use client";

import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";

import { interpolateStage } from "@/lib/story-data";
import { SequencePlayer } from "./sequence-player";
import { StoryOverlays } from "./story-overlays";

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

  const stage = interpolateStage(progress);

  return (
    <section className="story-shell" ref={containerRef}>
      <div className="story-stage">
        <div
          className="story-stage__player"
          style={{
            transform: `scale(${stage.scale}) translate(${stage.x * 100}vw, ${stage.y * 100}vh)`,
          }}
        >
          <SequencePlayer
            progress={progress}
            reducedMotion={Boolean(prefersReducedMotion)}
          />
        </div>
        <StoryOverlays progress={progress} />
      </div>
    </section>
  );
}
