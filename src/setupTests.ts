// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom logs "not implemented" for scrolling; the app only uses it as a nicety.
window.scrollTo = () => undefined;

// jsdom has no canvas implementation. The tracing canvas only needs a no-op
// 2D context in tests so pointer interactions can still be exercised.
const noop = () => undefined;
HTMLCanvasElement.prototype.getContext = function getContext() {
  return new Proxy(
    {},
    {
      get: () => noop,
      set: () => true,
    }
  ) as unknown as CanvasRenderingContext2D;
} as unknown as typeof HTMLCanvasElement.prototype.getContext;
