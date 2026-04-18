"use client";

import {
  textOverlays,
  computeOverlayOpacity,
  type TextOverlay,
} from "@/lib/story-data";

type StoryOverlaysProps = {
  progress: number;
};

function OverlayContent({ overlay }: { overlay: TextOverlay }) {
  const isHint = overlay.lines.some((l) => l.style === "hint");

  if (isHint) {
    return (
      <>
        {overlay.lines.map((line) => (
          <span key={line.text} className="overlay-hint">
            {line.text}
          </span>
        ))}
        <span className="overlay-hint__arrow" aria-hidden="true">
          &#8595;
        </span>
      </>
    );
  }

  return (
    <>
      {overlay.lines.map((line) => (
        <p key={line.text} className={`overlay-${line.style}`}>
          {line.text}
        </p>
      ))}
    </>
  );
}

function computeSlideY(
  progress: number,
  fadeIn: [number, number],
  fadeOut: [number, number],
  amplitude = 20,
): number {
  // Always moves upward: positive = pushed down (moves up as fades in), negative = continues up as fades out
  if (progress <= fadeIn[1] && fadeIn[1] > fadeIn[0]) {
    const t = (progress - fadeIn[0]) / (fadeIn[1] - fadeIn[0]);
    return (1 - Math.max(0, Math.min(1, t))) * amplitude;
  }
  if (progress >= fadeOut[0] && fadeOut[1] > fadeOut[0]) {
    const t = (progress - fadeOut[0]) / (fadeOut[1] - fadeOut[0]);
    return -Math.max(0, Math.min(1, t)) * amplitude;
  }
  return 0;
}

function anchorTransform(
  align: "left" | "center" | "right",
  slideY: number,
): string {
  // Translate from the CSS left/top anchor point to the visual anchor
  const xShift =
    align === "center" ? "-50%" : align === "right" ? "-100%" : "0%";
  return `translate(${xShift}, calc(-50% + ${slideY}px))`;
}

export function StoryOverlays({ progress }: StoryOverlaysProps) {
  return (
    <div className="story-overlays">
      {textOverlays.map((overlay) => {
        const opacity = computeOverlayOpacity(
          progress,
          overlay.fadeIn,
          overlay.fadeOut,
        );

        if (opacity <= 0) return null;

        const slideY = computeSlideY(progress, overlay.fadeIn, overlay.fadeOut);

        return (
          <div
            key={overlay.id}
            className="overlay"
            style={{
              left: `${overlay.x * 100}%`,
              top: `${overlay.y * 100}%`,
              textAlign: overlay.align,
              maxWidth: overlay.maxWidth,
              opacity,
              transform: anchorTransform(overlay.align, slideY),
            }}
          >
            <OverlayContent overlay={overlay} />
          </div>
        );
      })}
    </div>
  );
}
