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
