import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  value: ResizeObserverMock,
});

HTMLCanvasElement.prototype.getContext = () =>
  ({
    clearRect: () => {},
    fillRect: () => {},
    fill: () => {},
    stroke: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    rect: () => {},
    clip: () => {},
    save: () => {},
    restore: () => {},
    setTransform: () => {},
    drawImage: () => {},
    measureText: () => ({ width: 0 }),
    fillText: () => {},
    scale: () => {},
    translate: () => {},
    rotate: () => {},
    arc: () => {},
    canvas: { width: 0, height: 0 },
  }) as unknown as CanvasRenderingContext2D;
