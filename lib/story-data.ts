export type StoryBeat = {
  id: string;
  label: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
};

export const storyBeats: StoryBeat[] = [
  {
    id: "hero",
    label: "Intro",
    start: 0,
    end: 0.25,
    startFrame: 1,
    endFrame: 240,
  },
  {
    id: "engineering",
    label: "Engineering",
    start: 0.25,
    end: 0.75,
    startFrame: 241,
    endFrame: 720,
  },
  {
    id: "fit",
    label: "Use case",
    start: 0.75,
    end: 1,
    startFrame: 721,
    endFrame: 960,
  },
];

export const sequenceConfig = {
  totalFrames: 960,
  basePath: "/sequence/tourgrip/frame_",
  padLength: 4,
  extensions: ["webp", "png", "jpg", "jpeg"] as const,
  background: "#050505",
  preloadRadius: 40,
  keyFrames: [1, 240, 241, 480, 720, 721, 960] as const,
};

// Each keyframe defines the player's scale and position at a given scroll progress.
// scale: 1 = 100% of its natural size, 0.9 = 90%, etc.
// x: horizontal shift as a fraction of viewport width (0.05 = 5vw right, -0.05 = 5vw left)
// y: vertical shift as a fraction of viewport height (0.05 = 5vh down)
export const stageKeyframes: Array<{
  at: number;
  scale: number;
  x: number;
  y: number;
}> = [
  { at: 0, scale: 1, x: 0, y: 0.05 },
  { at: 0.05, scale: 1, x: 0, y: 0.05 },
  { at: 0.15, scale: 1, x: 0.15, y: 0.05 },
  { at: 0.25, scale: 1, x: 0.15, y: 0.05 },
  { at: 0.40, scale: 1, x: 0, y: 0.05 },
  { at: 0.75, scale: 1, x: 0, y: 0.05 },
];

export function interpolateStage(progress: number): {
  scale: number;
  x: number;
  y: number;
} {
  const kf = stageKeyframes;
  if (progress <= kf[0].at)
    return { scale: kf[0].scale, x: kf[0].x, y: kf[0].y };
  if (progress >= kf[kf.length - 1].at) {
    const last = kf[kf.length - 1];
    return { scale: last.scale, x: last.x, y: last.y };
  }
  for (let i = 1; i < kf.length; i++) {
    if (progress <= kf[i].at) {
      const t = (progress - kf[i - 1].at) / (kf[i].at - kf[i - 1].at);
      const s = t * t * (3 - 2 * t); // smoothstep
      return {
        scale: kf[i - 1].scale + (kf[i].scale - kf[i - 1].scale) * s,
        x: kf[i - 1].x + (kf[i].x - kf[i - 1].x) * s,
        y: kf[i - 1].y + (kf[i].y - kf[i - 1].y) * s,
      };
    }
  }
  const last = kf[kf.length - 1];
  return { scale: last.scale, x: last.x, y: last.y };
}

export const productHighlights = [
  {
    kicker: "Airflow architecture",
    title: "Purpose-built ventilation",
    description:
      "Moves air through the glove shape instead of simply pushing it around the bag.",
  },
  {
    kicker: "Round-ready form",
    title: "Compact by design",
    description:
      "Small enough to carry through the round while keeping a premium hardware presence.",
  },
  {
    kicker: "Feel retention",
    title: "Consistent glove structure",
    description:
      "Helps maintain alignment and shape so the glove feels ready when it goes back on.",
  },
];

export const engineeringSpecs = [
  {
    kicker: "Core",
    title: "Axial airflow system",
    description:
      "Ventilates through the glove shape with deliberate, low-profile airflow.",
  },
  {
    kicker: "Inside",
    title: "Copper-wired power path",
    description:
      "A compact internal layout designed around rechargeability and everyday carry.",
  },
  {
    kicker: "Control",
    title: "Simple on-device switching",
    description:
      "Clean hardware interaction without adding noise to the product silhouette.",
  },
];
