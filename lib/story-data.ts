export const sequenceConfig = {
  totalFrames: 960,
  basePath: "/sequence/tourgrip/frame_",
  padLength: 4,
  extensions: ["webp", "png", "jpg", "jpeg"] as const,
  background: "#050505",
  preloadRadius: 40,
  keyFrames: [1, 240, 241, 480, 720, 721, 960] as const,
};
