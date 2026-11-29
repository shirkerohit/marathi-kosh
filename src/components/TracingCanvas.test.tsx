import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import TracingCanvas from "./TracingCanvas";

describe("TracingCanvas pointer input", () => {
  test("records a stroke without touching a stale event target", () => {
    const stroke = jest.fn();
    const context = {
      setTransform: jest.fn(),
      clearRect: jest.fn(),
      fillRect: jest.fn(),
      setLineDash: jest.fn(),
      beginPath: jest.fn(),
      moveTo: jest.fn(),
      lineTo: jest.fn(),
      stroke,
      fillText: jest.fn(),
      measureText: jest.fn().mockReturnValue({
        actualBoundingBoxAscent: 70,
        actualBoundingBoxDescent: 10,
      }),
    };
    const getContext = jest
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(context as unknown as CanvasRenderingContext2D);
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => undefined);

    try {
      render(<TracingCanvas glyph="अ" guideVisible />);
      const canvas = screen.getByTestId("tracing-canvas");

      fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 20 });
      fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 40, clientY: 50 });
      fireEvent.pointerUp(canvas, { pointerId: 1 });

      expect(stroke).toHaveBeenCalled();
      expect(context.fillText).toHaveBeenCalledWith("अ", 180, 210);
      expect(consoleError).not.toHaveBeenCalled();
    } finally {
      consoleError.mockRestore();
      getContext.mockRestore();
    }
  });
});
