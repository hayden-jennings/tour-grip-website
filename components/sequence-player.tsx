"use client";

import { useEffect, useRef, useState } from "react";

import { sequenceConfig } from "@/lib/story-data";

type SequencePlayerProps = {
  progress: number;
  reducedMotion: boolean;
};

type Viewport = {
  width: number;
  height: number;
  dpr: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function mix(start: number, end: number, progress: number) {
  return start + (end - start) * progress;
}

function ease(progress: number) {
  return progress * progress * (3 - 2 * progress);
}

function segment(progress: number, start: number, end: number) {
  return ease(clamp((progress - start) / (end - start), 0, 1));
}

function framePath(index: number, extension: string) {
  return `${sequenceConfig.basePath}${String(index).padStart(sequenceConfig.padLength, "0")}.${extension}`;
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const appliedRadius = Math.min(radius, width / 2, height / 2);

  ctx.beginPath();
  ctx.moveTo(x + appliedRadius, y);
  ctx.lineTo(x + width - appliedRadius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + appliedRadius);
  ctx.lineTo(x + width, y + height - appliedRadius);
  ctx.quadraticCurveTo(
    x + width,
    y + height,
    x + width - appliedRadius,
    y + height,
  );
  ctx.lineTo(x + appliedRadius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - appliedRadius);
  ctx.lineTo(x, y + appliedRadius);
  ctx.quadraticCurveTo(x, y, x + appliedRadius, y);
  ctx.closePath();
}

function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  ctx.fillStyle = sequenceConfig.background;
  ctx.fillRect(0, 0, width, height);

  const centerLift = ctx.createRadialGradient(
    width * 0.5,
    height * 0.52,
    0,
    width * 0.5,
    height * 0.52,
    Math.max(width, height) * 0.48,
  );
  centerLift.addColorStop(0, "rgba(255,255,255,0.032)");
  centerLift.addColorStop(0.42, "rgba(255,255,255,0.014)");
  centerLift.addColorStop(1, "rgba(5,5,5,0)");
  ctx.fillStyle = centerLift;
  ctx.fillRect(0, 0, width, height);

  const floorTone = ctx.createRadialGradient(
    width * 0.5,
    height * 0.82,
    0,
    width * 0.5,
    height * 0.82,
    width * 0.54,
  );
  floorTone.addColorStop(0, "rgba(255,255,255,0.02)");
  floorTone.addColorStop(1, "rgba(5,5,5,0)");
  ctx.fillStyle = floorTone;
  ctx.fillRect(0, 0, width, height);
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = 0.16 * alpha;
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 8]);

  const columns = 7;
  const rows = 5;

  for (let column = 1; column < columns; column += 1) {
    const x = (width / columns) * column;
    ctx.beginPath();
    ctx.moveTo(x, height * 0.14);
    ctx.lineTo(x, height * 0.86);
    ctx.stroke();
  }

  for (let row = 1; row < rows; row += 1) {
    const y = mix(height * 0.18, height * 0.82, row / rows);
    ctx.beginPath();
    ctx.moveTo(width * 0.08, y);
    ctx.lineTo(width * 0.92, y);
    ctx.stroke();
  }

  ctx.restore();
}

function drawShadow(ctx: CanvasRenderingContext2D, alpha: number) {
  ctx.save();
  ctx.globalAlpha = 0.25 + alpha * 0.25;
  const gradient = ctx.createRadialGradient(0, 140, 30, 0, 140, 180);
  gradient.addColorStop(0, "rgba(0,0,0,0.42)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(0, 152, 150, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFan(
  ctx: CanvasRenderingContext2D,
  rotation: number,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = 0.2 + alpha * 0.8;

  const ringGradient = ctx.createRadialGradient(0, 0, 8, 0, 0, 46);
  ringGradient.addColorStop(0, "rgba(130, 217, 255, 0.2)");
  ringGradient.addColorStop(1, "rgba(17, 24, 29, 0.92)");

  ctx.fillStyle = ringGradient;
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(134, 216, 255, 0.35)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.rotate(rotation);
  for (let blade = 0; blade < 4; blade += 1) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(12, -8, 28, -3);
    ctx.quadraticCurveTo(14, 10, 0, 0);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.24)";
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fill();
  ctx.restore();
}

function drawTechnicalCallout(
  ctx: CanvasRenderingContext2D,
  label: string,
  anchorX: number,
  anchorY: number,
  boxX: number,
  boxY: number,
  alpha: number,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(255,255,255,0.24)";
  ctx.fillStyle = "rgba(8, 10, 12, 0.74)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(anchorX, anchorY);
  ctx.lineTo(boxX, boxY);
  ctx.stroke();
  ctx.setLineDash([]);

  roundedRectPath(ctx, boxX - 10, boxY - 18, 126, 36, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = "500 12px var(--font-inter), sans-serif";
  ctx.fillText(label, boxX + 6, boxY + 4);
  ctx.restore();
}

function drawDevice(
  ctx: CanvasRenderingContext2D,
  progress: number,
  width: number,
  height: number,
) {
  const centerX = width * 0.5;
  const centerY = height * 0.53;
  const heroRotation = segment(progress, 0, 0.25);
  const rotation = mix(-Math.PI / 2, 0, heroRotation);
  const explodeForward = segment(progress, 0.25, 0.5);
  const explodeBackward = 1 - segment(progress, 0.5, 0.75);
  const explosion =
    progress < 0.25
      ? 0
      : progress < 0.5
        ? explodeForward
        : progress < 0.75
          ? explodeBackward
          : 0;
  const gloveProgress = segment(progress, 0.75, 1);
  const technicalAlpha = clamp(explosion * 1.15, 0, 1);
  const scale = width < 720 ? 0.86 : width < 1080 ? 0.94 : 1;

  drawGrid(ctx, width, height, technicalAlpha);

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  drawShadow(ctx, 1 - heroRotation * 0.5);

  ctx.rotate(rotation);

  const bodyHeight = 410;
  const bodyWidth = 118;
  const halfWidth = bodyWidth / 2 + 8;
  const shellGap = 8 + explosion * 130;
  const innerAlpha = 0.06 + explosion * 0.94;

  ctx.save();
  ctx.globalAlpha = innerAlpha;
  const spineGradient = ctx.createLinearGradient(
    0,
    -bodyHeight / 2,
    0,
    bodyHeight / 2,
  );
  spineGradient.addColorStop(0, "rgba(134, 216, 255, 0.08)");
  spineGradient.addColorStop(0.45, "rgba(22, 28, 33, 0.95)");
  spineGradient.addColorStop(1, "rgba(14, 17, 19, 0.9)");
  ctx.fillStyle = spineGradient;
  roundedRectPath(ctx, -26, -bodyHeight * 0.34, 52, bodyHeight * 0.68, 26);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -bodyHeight * 0.28);
  ctx.lineTo(0, bodyHeight * 0.27);
  ctx.stroke();

  ctx.save();
  ctx.translate(0, -8);
  drawFan(ctx, progress * Math.PI * 8, explosion);
  ctx.restore();

  ctx.strokeStyle = "rgba(242, 177, 91, 0.92)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-6, 42);
  ctx.bezierCurveTo(-46, 80, -34, 136, -4, 160);
  ctx.bezierCurveTo(30, 184, 28, 220, 2, 242);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  roundedRectPath(ctx, -24, 102, 48, 14, 7);
  ctx.fill();
  ctx.restore();

  const leftGradient = ctx.createLinearGradient(
    -bodyWidth,
    -bodyHeight / 2,
    0,
    bodyHeight / 2,
  );
  leftGradient.addColorStop(0, "#16181b");
  leftGradient.addColorStop(0.55, "#2a2d31");
  leftGradient.addColorStop(1, "#131517");
  ctx.fillStyle = leftGradient;
  roundedRectPath(
    ctx,
    -shellGap / 2 - halfWidth,
    -bodyHeight / 2,
    halfWidth,
    bodyHeight,
    52,
  );
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const rightGradient = ctx.createLinearGradient(
    0,
    -bodyHeight / 2,
    bodyWidth,
    bodyHeight / 2,
  );
  rightGradient.addColorStop(0, "#2b2f34");
  rightGradient.addColorStop(0.45, "#1f2226");
  rightGradient.addColorStop(1, "#111315");
  ctx.fillStyle = rightGradient;
  roundedRectPath(
    ctx,
    shellGap / 2,
    -bodyHeight / 2,
    halfWidth,
    bodyHeight,
    52,
  );
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  for (let index = 0; index < 9; index += 1) {
    const y = mix(-bodyHeight * 0.35, bodyHeight * 0.32, index / 8);
    ctx.beginPath();
    ctx.moveTo(-40, y);
    ctx.lineTo(40, y);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();

  if (technicalAlpha > 0.05) {
    drawTechnicalCallout(
      ctx,
      "Axial fan",
      centerX,
      centerY - 12,
      centerX + 108,
      centerY - 118,
      technicalAlpha,
    );
    drawTechnicalCallout(
      ctx,
      "Copper routing",
      centerX - 12,
      centerY + 112,
      centerX - 236,
      centerY + 28,
      technicalAlpha,
    );
    drawTechnicalCallout(
      ctx,
      "Power switch",
      centerX,
      centerY + 148,
      centerX + 104,
      centerY + 122,
      technicalAlpha,
    );
  }

  if (gloveProgress > 0.02) {
    drawGlove(ctx, centerX, centerY, gloveProgress);
  }
}

function drawGlove(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  progress: number,
) {
  const y = mix(centerY - 340, centerY - 84, progress);
  const alpha = 0.12 + progress * 0.88;
  const scale = mix(0.84, 1, progress);

  ctx.save();
  ctx.translate(centerX - 6, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  const shadow = ctx.createRadialGradient(0, 110, 12, 0, 110, 110);
  shadow.addColorStop(0, "rgba(0,0,0,0.36)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(0, 118, 94, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  const gloveGradient = ctx.createLinearGradient(0, -180, 0, 120);
  gloveGradient.addColorStop(0, "rgba(253, 253, 251, 0.98)");
  gloveGradient.addColorStop(0.55, "rgba(223, 228, 232, 0.96)");
  gloveGradient.addColorStop(1, "rgba(176, 184, 191, 0.94)");
  ctx.fillStyle = gloveGradient;
  ctx.strokeStyle = "rgba(12, 15, 17, 0.16)";
  ctx.lineWidth = 1.4;

  roundedRectPath(ctx, -72, -36, 144, 164, 30);
  ctx.fill();
  ctx.stroke();

  const fingerHeights = [118, 146, 156, 132];
  fingerHeights.forEach((fingerHeight, index) => {
    const x = -58 + index * 34;
    roundedRectPath(ctx, x, -fingerHeight, 28, fingerHeight + 28, 14);
    ctx.fill();
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.moveTo(-72, 22);
  ctx.quadraticCurveTo(-110, -6, -124, 38);
  ctx.quadraticCurveTo(-128, 68, -102, 82);
  ctx.quadraticCurveTo(-84, 88, -68, 76);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(12, 15, 17, 0.12)";
  ctx.beginPath();
  ctx.moveTo(-44, -28);
  ctx.lineTo(-44, 110);
  ctx.moveTo(-10, -32);
  ctx.lineTo(-10, 120);
  ctx.moveTo(24, -28);
  ctx.lineTo(24, 110);
  ctx.stroke();

  ctx.restore();
}

function pickLoadedFrame(images: Map<number, HTMLImageElement>, index: number) {
  const exactMatch = images.get(index);
  if (exactMatch?.complete && exactMatch.naturalWidth) {
    return exactMatch;
  }

  for (let offset = 1; offset < sequenceConfig.totalFrames; offset += 1) {
    const previous = images.get(index - offset);
    if (previous?.complete && previous.naturalWidth) {
      return previous;
    }

    const next = images.get(index + offset);
    if (next?.complete && next.naturalWidth) {
      return next;
    }
  }

  return null;
}

function drawImageContained(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const aspectRatio = image.naturalWidth / image.naturalHeight;
  const maxWidth = width * (width > 920 ? 0.96 : 1.02);
  const maxHeight = height * 0.94;
  let drawWidth = maxWidth;
  let drawHeight = drawWidth / aspectRatio;

  if (drawHeight > maxHeight) {
    drawHeight = maxHeight;
    drawWidth = drawHeight * aspectRatio;
  }

  const x = width * 0.5 - drawWidth / 2;
  const y = height * 0.52 - drawHeight / 2;
  ctx.drawImage(image, x, y, drawWidth, drawHeight);
}

function canLoadImage(source: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = source;
  });
}

export function SequencePlayer({
  progress,
  reducedMotion,
}: SequencePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const lastRequestedFrameRef = useRef(1);
  const [viewport, setViewport] = useState<Viewport>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const [frameExtension, setFrameExtension] = useState<string | false | null>(
    null,
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    };

    updateViewport();
    const observer = new ResizeObserver(updateViewport);
    observer.observe(node);
    window.addEventListener("resize", updateViewport);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function probeFrames() {
      for (const extension of sequenceConfig.extensions) {
        const hasFrame = await canLoadImage(framePath(1, extension));
        if (cancelled) {
          return;
        }

        if (!hasFrame) {
          continue;
        }

        imagesRef.current.clear();
        setFrameExtension(extension);
        return;
      }

      setFrameExtension(false);
    }

    probeFrames();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof frameExtension !== "string") {
      return;
    }

    const targetFrame =
      1 + Math.round(clamp(progress, 0, 1) * (sequenceConfig.totalFrames - 1));
    const previousTarget = lastRequestedFrameRef.current;
    const direction = targetFrame >= previousTarget ? 1 : -1;
    const cache = imagesRef.current;

    const requestFrame = (frameNumber: number) => {
      if (
        frameNumber < 1 ||
        frameNumber > sequenceConfig.totalFrames ||
        cache.has(frameNumber)
      ) {
        return;
      }

      const image = new Image();
      image.decoding = "async";
      image.src = framePath(frameNumber, frameExtension);
      cache.set(frameNumber, image);
    };

    requestFrame(targetFrame);

    for (const keyFrame of sequenceConfig.keyFrames) {
      requestFrame(keyFrame);
    }

    for (let offset = 1; offset <= sequenceConfig.preloadRadius; offset += 1) {
      requestFrame(targetFrame + offset * direction);
      requestFrame(targetFrame - offset * direction);
    }

    lastRequestedFrameRef.current = targetFrame;
  }, [frameExtension, progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !viewport.width || !viewport.height) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    canvas.width = Math.max(1, Math.floor(viewport.width * viewport.dpr));
    canvas.height = Math.max(1, Math.floor(viewport.height * viewport.dpr));
    context.setTransform(viewport.dpr, 0, 0, viewport.dpr, 0, 0);
    context.clearRect(0, 0, viewport.width, viewport.height);

    drawBackground(context, viewport.width, viewport.height);

    const renderProgress = reducedMotion ? 0.12 : progress;
    if (typeof frameExtension === "string") {
      const targetFrame =
        1 +
        Math.round(
          clamp(renderProgress, 0, 1) * (sequenceConfig.totalFrames - 1),
        );
      const image = pickLoadedFrame(imagesRef.current, targetFrame);

      if (image) {
        drawImageContained(context, image, viewport.width, viewport.height);
        return;
      }
    }

    drawDevice(context, renderProgress, viewport.width, viewport.height);
  }, [frameExtension, progress, reducedMotion, viewport]);

  return (
    <div className="sequence-player" ref={containerRef}>
      <canvas className="sequence-player__canvas" ref={canvasRef} />
      <div className="sequence-player__frame-blend" />
    </div>
  );
}
