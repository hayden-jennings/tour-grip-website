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
    end: 0.71,
    startFrame: 241,
    endFrame: 750,
  },
  {
    id: "fit",
    label: "Use case",
    start: 0.71,
    end: 1,
    startFrame: 751,
    endFrame: 1050,
  },
];

export const sequenceConfig = {
  totalFrames: 1050,
  basePath: "/sequence/tourgrip/frame_",
  padLength: 4,
  extensions: ["webp", "png", "jpg", "jpeg"] as const,
  background: "#050505",
  preloadRadius: 40,
  keyFrames: [1, 240, 241, 480, 750, 751, 1050] as const,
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
  { at: 0.4, scale: 1, x: 0, y: 0.05 },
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

// x/y are viewport fractions: x=0.5 y=0.5 = dead center, x=0 y=0 = top-left corner
// align controls CSS text-align and transform anchor
export type TextOverlay = {
  id: string;
  fadeIn: [number, number];
  fadeOut: [number, number];
  x: number;
  y: number;
  align: "left" | "center" | "right";
  maxWidth?: string;
  lines: Array<{
    text: string;
    style:
      | "headline"
      | "body"
      | "kicker"
      | "hint"
      | "split-left"
      | "split-right"
      | "hand-text";
  }>;
};

export const textOverlays: TextOverlay[] = [
  {
    id: "scroll-hint",
    fadeIn: [0, 0],
    fadeOut: [0.03, 0.05],
    x: 0.5,
    y: 0.88,
    align: "center",
    lines: [{ text: "SCROLL", style: "hint" }],
  },
  {
    id: "hero",
    fadeIn: [0.08, 0.15],
    fadeOut: [0.25, 0.33],
    x: 0.13,
    y: 0.5,
    align: "left",
    maxWidth: "32vw",
    lines: [
      { text: "Keep your glove dry", style: "headline" },
      {
        text: "TourGrip uses precision airflow to restore feel and structure, hole after hole.",
        style: "body",
      },
    ],
  },
  {
    id: "eng-1",
    fadeIn: [0.34, 0.37],
    fadeOut: [0.45, 0.48],
    x: 0.5,
    y: 0.5,
    align: "center",
    maxWidth: "36vw",
    lines: [
      { text: "Axial airflow system", style: "kicker" },
      {
        text: "Moves air through the glove\u2019s shape, not around it. Quiet, directed, effective.",
        style: "body",
      },
    ],
  },
  {
    id: "eng-2",
    fadeIn: [0.52, 0.55],
    fadeOut: [0.63, 0.66],
    x: 0.5,
    y: 0.5,
    align: "center",
    maxWidth: "36vw",
    lines: [
      { text: "Copper-routed power path", style: "kicker" },
      {
        text: "Compact internal wiring designed for rechargeability and daily carry.",
        style: "body",
      },
    ],
  },
  // {
  //   id: "eng-3",
  //   fadeIn: [0.57, 0.6],
  //   fadeOut: [0.69, 0.72],
  //   x: 0.5,
  //   y: 0.5,
  //   align: "center",
  //   maxWidth: "36vw",
  //   lines: [
  //     { text: "Magnetic alignment", style: "kicker" },
  //     {
  //       text: "Snap-fit assembly holds every component in place under movement.",
  //       style: "body",
  //     },
  //   ],
  // },
  {
    id: "glove-top-left",
    fadeIn: [0.72, 0.81],
    fadeOut: [0.97, 1.0],
    x: 0.2,
    y: 0.4,
    align: "center",
    maxWidth: "15vw",
    lines: [
      {
        text: "Auto-activates the moment your glove seats on.",
        style: "hand-text",
      },
    ],
  },
  {
    id: "glove-top-right",
    fadeIn: [0.72, 0.81],
    fadeOut: [0.97, 1.0],
    x: 0.8,
    y: 0.4,
    align: "center",
    maxWidth: "15vw",
    lines: [
      { text: "Powers down the moment you remove it.", style: "hand-text" },
    ],
  },
  {
    id: "glove-bottom-left",
    fadeIn: [0.85, 0.94],
    fadeOut: [0.97, 1.0],
    x: 0.2,
    y: 0.62,
    align: "center",
    maxWidth: "15vw",
    lines: [
      {
        text: "Restores shape and structure between holes.",
        style: "hand-text",
      },
    ],
  },
  {
    id: "glove-bottom-right",
    fadeIn: [0.85, 0.94],
    fadeOut: [0.97, 1.0],
    x: 0.8,
    y: 0.62,
    align: "center",
    maxWidth: "15vw",
    lines: [
      {
        text: "Consistent feel from the first hole to the last.",
        style: "hand-text",
      },
    ],
  },
];

export function computeOverlayOpacity(
  progress: number,
  fadeIn: [number, number],
  fadeOut: [number, number],
): number {
  if (progress < fadeIn[0] || progress > fadeOut[1]) return 0;
  if (progress >= fadeIn[1] && progress <= fadeOut[0]) return 1;
  if (progress < fadeIn[1]) {
    return (progress - fadeIn[0]) / (fadeIn[1] - fadeIn[0]);
  }
  return 1 - (progress - fadeOut[0]) / (fadeOut[1] - fadeOut[0]);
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
