import uPlot from "uplot";

const { floor } = Math;

function incrRoundDn(num: number, incr: number): number {
  return floor(num / incr) * incr;
}

export type BinOptions = {
  xBinSize: number;
  yBinSize: number;
  xSorted?: boolean;
  ySorted?: boolean;
};

export type BinnedHeatmap = {
  xs: number[];
  ys: number[];
  counts: number[];
};

/** Talos gradient: low density → high density (cyan → amber → red). */
export const TALOS_HEATMAP_PALETTE = [
  "rgb(224, 242, 254)",
  "rgb(186, 230, 253)",
  "rgb(125, 211, 252)",
  "rgb(6, 182, 212)",
  "rgb(34, 197, 94)",
  "rgb(234, 179, 8)",
  "rgb(245, 158, 11)",
  "rgb(249, 115, 22)",
  "rgb(239, 68, 68)",
  "rgb(220, 38, 38)",
  "rgb(185, 28, 28)",
  "rgb(153, 27, 27)",
] as const;

function initHeatmapGrid(
  xQty: number,
  yQty: number,
  xMin: number,
  xIncr: number,
  yMin: number,
  yIncr: number,
) {
  const len = xQty * yQty;
  const xs = Array<number>(len);
  const ys = Array<number>(len);
  const counts = Array<number>(len).fill(0);

  for (let i = 0, yi = 0, x = xMin; i < len; yi = ++i % yQty) {
    ys[i] = yMin + yi * yIncr;
    if (yi === 0 && i >= yQty) {
      x += xIncr;
    }
    xs[i] = x;
  }

  return { xs, ys, counts };
}

export function binPoints(
  xs: number[],
  ys: number[],
  opts: BinOptions,
): BinnedHeatmap {
  if (xs.length === 0 || ys.length === 0) {
    return { xs: [], ys: [], counts: [] };
  }

  const len = xs.length;
  const xSorted = opts.xSorted ?? false;
  const ySorted = opts.ySorted ?? false;
  const xBinIncr = opts.xBinSize;
  const yBinIncr = opts.yBinSize;

  const binX = (v: number) => incrRoundDn(v, xBinIncr);
  const binY = (v: number) => incrRoundDn(v, yBinIncr);

  let minX = xSorted ? xs[0]! : Infinity;
  let minY = ySorted ? ys[0]! : Infinity;
  let maxX = xSorted ? xs[len - 1]! : -Infinity;
  let maxY = ySorted ? ys[len - 1]! : -Infinity;

  for (let i = 0; i < len; i++) {
    const x = xs[i]!;
    const y = ys[i]!;
    if (!xSorted) {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
    }
    if (!ySorted) {
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }

  const minXBin = binX(minX);
  const maxXBin = binX(maxX);
  const minYBin = binY(minY);
  const maxYBin = binY(maxY);

  const xBinQty = (maxXBin - minXBin) / xBinIncr + 1;
  const yBinQty = (maxYBin - minYBin) / yBinIncr + 1;

  const grid = initHeatmapGrid(xBinQty, yBinQty, minXBin, xBinIncr, minYBin, yBinIncr);

  for (let i = 0; i < len; i++) {
    const xi = (binX(xs[i]!) - minXBin) / xBinIncr;
    const yi = (binY(ys[i]!) - minYBin) / yBinIncr;
    const ci = xi * yBinQty + yi;
    grid.counts[ci]!++;
  }

  return grid;
}

export function countsToFills(palette: readonly string[]) {
  return (u: uPlot, seriesIdx: number): number[] => {
    const counts = u.data[seriesIdx]![2] as number[];
    const hideThreshold = 0;

    let minCount = Infinity;
    let maxCount = -Infinity;

    for (let i = 0; i < counts.length; i++) {
      if (counts[i]! > hideThreshold) {
        minCount = Math.min(minCount, counts[i]!);
        maxCount = Math.max(maxCount, counts[i]!);
      }
    }

    const range = maxCount - minCount || 1;
    const paletteSize = palette.length;
    const indexedFills = Array<number>(counts.length);

    for (let i = 0; i < counts.length; i++) {
      indexedFills[i] =
        counts[i] === 0
          ? -1
          : Math.min(paletteSize - 1, Math.floor((paletteSize * (counts[i]! - minCount)) / range));
    }

    return indexedFills;
  };
}

type HeatmapPathsOptions = {
  palette: readonly string[];
};

export function heatmapPaths({ palette }: HeatmapPathsOptions): uPlot.Series.PathBuilder {
  return (u: uPlot, seriesIdx: number, _idx0: number, _idx1: number) => {
    uPlot.orient(
      u,
      seriesIdx,
      (
        _series,
        _dataX,
        _dataY,
        scaleX,
        scaleY,
        valToPosX,
        valToPosY,
        xOff,
        yOff,
        xDim,
        yDim,
        _moveTo,
        _lineTo,
        rect,
        _arc,
      ) => {
        const d = u.data[seriesIdx] as [number[], number[], number[]];
        const [xs, ys, counts] = d;
        const dlen = xs.length;

        const fills = countsToFills(palette)(u, seriesIdx);
        const fillPaths = palette.map(() => new Path2D());

        const yBinQty = dlen - ys.lastIndexOf(ys[0]!);
        const xBinQty = dlen / yBinQty;
        const yBinIncr = ys[1]! - ys[0]!;
        const xBinIncr = xs[yBinQty]! - xs[0]!;

        const xSize = valToPosX(xBinIncr, scaleX, xDim, xOff) - valToPosX(0, scaleX, xDim, xOff);
        const ySize = valToPosY(yBinIncr, scaleY, yDim, yOff) - valToPosY(0, scaleY, yDim, yOff);

        const cys = ys.slice(0, yBinQty).map((y) => Math.round(valToPosY(y, scaleY, yDim, yOff) - ySize / 2));
        const cxs = Array.from({ length: xBinQty }, (_v, i) =>
          Math.round(valToPosX(xs[i * yBinQty]!, scaleX, xDim, xOff) - xSize / 2),
        );

        for (let i = 0; i < dlen; i++) {
          if (
            counts[i]! > 0 &&
            xs[i]! >= scaleX.min! &&
            xs[i]! <= scaleX.max! &&
            ys[i]! >= scaleY.min! &&
            ys[i]! <= scaleY.max!
          ) {
            const cx = cxs[Math.floor(i / yBinQty)]!;
            const cy = cys[i % yBinQty]!;
            const fillIdx = fills[i]!;
            if (fillIdx >= 0) {
              rect(fillPaths[fillIdx]!, cx, cy, xSize, ySize);
            }
          }
        }

        u.ctx.save();
        u.ctx.rect(u.bbox.left, u.bbox.top, u.bbox.width, u.bbox.height);
        u.ctx.clip();
        fillPaths.forEach((p, i) => {
          u.ctx.fillStyle = palette[i]!;
          u.ctx.fill(p);
        });
        u.ctx.restore();
      },
    );

    return null;
  };
}
