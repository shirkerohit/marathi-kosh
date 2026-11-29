import React, { useCallback, useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

type Props = {
  glyph: string;
  guideVisible: boolean;
};

const SIZE = 360;

const TracingCanvas: React.FC<Props> = ({ glyph, guideVisible }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [strokes, setStrokes] = useState<Point[][]>([]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelSize = Math.round(SIZE * ratio);
    if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
      canvas.width = pixelSize;
      canvas.height = pixelSize;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, SIZE, SIZE);

    ctx.fillStyle = "#FFFCF4";
    ctx.fillRect(0, 0, SIZE, SIZE);

    ctx.strokeStyle = "#EADCC3";
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 7]);
    ctx.beginPath();
    ctx.moveTo(SIZE / 2, 0);
    ctx.lineTo(SIZE / 2, SIZE);
    ctx.moveTo(0, SIZE / 2);
    ctx.lineTo(SIZE, SIZE / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (guideVisible) {
      ctx.fillStyle = "rgba(92, 58, 44, 0.16)";
      ctx.font = `600 ${Math.round(SIZE * 0.68)}px "Noto Serif Devanagari", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      // Devanagari glyphs sit high above the alphabetic baseline. Centre the
      // visible ink, not the baseline, so the letter does not drift upwards.
      const metrics = ctx.measureText?.(glyph);
      const ascent =
        typeof metrics?.actualBoundingBoxAscent === "number"
          ? metrics.actualBoundingBoxAscent
          : SIZE * 0.34;
      const descent =
        typeof metrics?.actualBoundingBoxDescent === "number"
          ? metrics.actualBoundingBoxDescent
          : SIZE * 0.1;
      ctx.fillText(glyph, SIZE / 2, SIZE / 2 + (ascent - descent) / 2);
    }

    ctx.strokeStyle = "#C2410C";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    strokes.forEach((stroke) => {
      if (stroke.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
      } else {
        stroke.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
      }
      ctx.stroke();
    });
  }, [glyph, guideVisible, strokes]);

  useEffect(() => {
    draw();
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => draw()).catch(() => undefined);
    }
  }, [draw]);

  useEffect(() => {
    setStrokes([]);
  }, [glyph]);

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scale = SIZE / (rect.width || SIZE);
    return {
      x: (event.clientX - rect.left) * scale,
      y: (event.clientY - rect.top) * scale,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drawingRef.current = true;
    // React clears event.currentTarget before deferred state updaters run.
    // Read the coordinates while the event is still being dispatched.
    const point = pointFromEvent(event);
    setStrokes((current) => [...current, [point]]);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const point = pointFromEvent(event);
    setStrokes((current) => {
      if (current.length === 0) return [[point]];
      const updated = current.slice();
      updated[updated.length - 1] = [...updated[updated.length - 1], point];
      return updated;
    });
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    } catch {
      // Pointer capture may already have been released by the browser.
    }
  };

  return (
    <canvas
      data-testid="tracing-canvas"
      ref={canvasRef}
      className="tracing-canvas"
      width={SIZE}
      height={SIZE}
      aria-label={`Tracing canvas for ${glyph}. Draw with a mouse, finger or stylus.`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
    />
  );
};

export default TracingCanvas;
