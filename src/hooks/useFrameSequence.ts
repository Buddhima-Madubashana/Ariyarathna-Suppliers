import { useEffect, useRef, useState, useCallback } from 'react';

export interface FrameSequenceOptions {
  isMobile: boolean;
  disabled: boolean;
  desktopCount?: number;
  mobileCount?: number;
}

export interface DecodedFrameResult {
  index: number;
  bitmap: ImageBitmap;
}

export interface FrameSequenceController {
  totalFrames: number;
  firstFrameReady: boolean;
  initialProgress: number;
  setFocus: (frameIndex: number, direction: 1 | -1) => void;
  getDecodedFrame: (index: number) => ImageBitmap | null;
  getNearestDecodedFrame: (targetIndex: number) => DecodedFrameResult | null;
  subscribeFrameReady: (listener: (frameIndex: number) => void) => () => void;
}

const WINDOW_AHEAD = 22;
const WINDOW_BEHIND = 7;
const WINDOW_SHIFT_HYSTERESIS = 3;
const MAX_CONCURRENT_DECODES = 2;

function formatFrameUrl(tier: 'desktop' | 'mobile', oneBasedIndex: number): string {
  const padded = String(oneBasedIndex).padStart(4, '0');
  return `/frames/${tier}/frame-${padded}.webp`;
}

/**
 * Progressive fetch order:
 * 1. Frame 0 and every 8th frame across the full sequence (coarse instant coverage)
 * 2. Fill in every 4th, then every 2nd, then remaining odd frames.
 */
function buildProgressiveQueues(count: number): { coarse: number[]; fillIn: number[] } {
  const seen = new Set<number>();
  const coarse: number[] = [];
  const fillIn: number[] = [];

  const pushCoarse = (idx: number) => {
    if (idx >= 0 && idx < count && !seen.has(idx)) {
      seen.add(idx);
      coarse.push(idx);
    }
  };

  const pushFill = (idx: number) => {
    if (idx >= 0 && idx < count && !seen.has(idx)) {
      seen.add(idx);
      fillIn.push(idx);
    }
  };

  // Every 8th frame first (plus final frame so end state is ready early)
  for (let i = 0; i < count; i += 8) pushCoarse(i);
  pushCoarse(count - 1);

  // Interleaved fill-in passes for even density as downloads complete
  for (let i = 4; i < count; i += 8) pushFill(i);
  for (let i = 2; i < count; i += 4) pushFill(i);
  for (let i = 1; i < count; i += 2) pushFill(i);

  return { coarse, fillIn };
}

function computeWindow(
  center: number,
  direction: 1 | -1,
  total: number
): [number, number] {
  const clampedCenter = Math.max(0, Math.min(total - 1, Math.round(center)));
  const maxSpan = WINDOW_AHEAD + WINDOW_BEHIND; // 29 -> 30 frames inclusive
  if (total <= maxSpan + 1) {
    return [0, Math.max(0, total - 1)];
  }

  let start =
    direction >= 0
      ? clampedCenter - WINDOW_BEHIND
      : clampedCenter - WINDOW_AHEAD;
  let end =
    direction >= 0
      ? clampedCenter + WINDOW_AHEAD
      : clampedCenter + WINDOW_BEHIND;

  if (start < 0) {
    end = Math.min(total - 1, end - start);
    start = 0;
  } else if (end >= total) {
    start = Math.max(0, start - (end - (total - 1)));
    end = total - 1;
  }

  return [start, end];
}

interface InternalStore {
  total: number;
  blobs: (Blob | null)[];
  fetched: Uint8Array;
  bitmaps: Map<number, ImageBitmap>;
  decoding: Set<number>;
  decodeQueue: number[];
  activeDecodes: number;
  focusCenter: number;
  direction: 1 | -1;
  winStart: number;
  winEnd: number;
  lastFocusMoveAt: number;
  cancelled: boolean;
  listeners: Set<(frameIndex: number) => void>;
}

export function useFrameSequence({
  isMobile,
  disabled,
  desktopCount = 240,
  mobileCount = 120,
}: FrameSequenceOptions): FrameSequenceController {
  const tier = isMobile ? 'mobile' : 'desktop';
  const totalFrames = isMobile ? mobileCount : desktopCount;

  const [firstFrameReady, setFirstFrameReady] = useState(disabled);
  const [initialProgress, setInitialProgress] = useState(disabled ? 100 : 8);

  const storeRef = useRef<InternalStore>({
    total: totalFrames,
    blobs: [],
    fetched: new Uint8Array(0),
    bitmaps: new Map(),
    decoding: new Set(),
    decodeQueue: [],
    activeDecodes: 0,
    focusCenter: 0,
    direction: 1,
    winStart: 0,
    winEnd: Math.min(totalFrames - 1, WINDOW_AHEAD + WINDOW_BEHIND),
    lastFocusMoveAt: 0,
    cancelled: false,
    listeners: new Set(),
  });

  const pumpDecodeQueue = useCallback(() => {
    const store = storeRef.current;
    if (store.cancelled) return;

    while (store.activeDecodes < MAX_CONCURRENT_DECODES && store.decodeQueue.length > 0) {
      const idx = store.decodeQueue.shift()!;
      if (
        idx < store.winStart ||
        idx > store.winEnd ||
        store.bitmaps.has(idx) ||
        store.decoding.has(idx)
      ) {
        continue;
      }

      const blob = store.blobs[idx];
      if (!blob) continue;

      store.decoding.add(idx);
      store.activeDecodes += 1;

      createImageBitmap(blob)
        .then((bitmap) => {
          store.decoding.delete(idx);
          store.activeDecodes -= 1;

          // Close immediately if unmounted, switched tier, or scrolled out of window
          if (store.cancelled || idx < store.winStart || idx > store.winEnd) {
            bitmap.close();
            pumpDecodeQueue();
            return;
          }

          const existing = store.bitmaps.get(idx);
          if (existing) {
            existing.close();
          }
          store.bitmaps.set(idx, bitmap);

          if (idx === 0) {
            setFirstFrameReady(true);
          }

          // Notify imperative canvas subscribers without triggering React re-renders
          store.listeners.forEach((fn) => fn(idx));
          pumpDecodeQueue();
        })
        .catch(() => {
          store.decoding.delete(idx);
          store.activeDecodes -= 1;
          pumpDecodeQueue();
        });
    }
  }, []);

  const syncDecodeWindow = useCallback(
    (center: number, direction: 1 | -1, force = false) => {
      const store = storeRef.current;
      if (store.cancelled || store.total <= 0) return;

      const roundedCenter = Math.max(0, Math.min(store.total - 1, Math.round(center)));
      const moved = Math.abs(roundedCenter - store.focusCenter);
      if (
        !force &&
        direction === store.direction &&
        moved < WINDOW_SHIFT_HYSTERESIS &&
        roundedCenter > 0 &&
        roundedCenter < store.total - 1
      ) {
        return;
      }

      store.focusCenter = roundedCenter;
      store.direction = direction;
      store.lastFocusMoveAt = performance.now();

      const [winStart, winEnd] = computeWindow(roundedCenter, direction, store.total);
      store.winStart = winStart;
      store.winEnd = winEnd;

      // Evict and release GPU/decoded memory for frames outside the ~30-frame window
      for (const [idx, bmp] of store.bitmaps.entries()) {
        if (idx < winStart || idx > winEnd) {
          bmp.close();
          store.bitmaps.delete(idx);
        }
      }

      // Build prioritized decode queue favoring current frame and scroll direction
      const nextQueue: number[] = [];
      const seen = new Set<number>();
      const enqueue = (idx: number) => {
        if (
          idx >= winStart &&
          idx <= winEnd &&
          !seen.has(idx) &&
          !store.bitmaps.has(idx) &&
          !store.decoding.has(idx) &&
          store.blobs[idx]
        ) {
          seen.add(idx);
          nextQueue.push(idx);
        }
      };

      enqueue(roundedCenter);
      const maxOffset = Math.max(WINDOW_AHEAD, WINDOW_BEHIND);
      for (let d = 1; d <= maxOffset; d++) {
        enqueue(roundedCenter + d * direction);
        if (d <= WINDOW_BEHIND) {
          enqueue(roundedCenter - d * direction);
        }
      }
      // Catch any remaining indices inside clamped edge windows
      for (let idx = winStart; idx <= winEnd; idx++) {
        enqueue(idx);
      }

      store.decodeQueue = nextQueue;
      pumpDecodeQueue();
    },
    [pumpDecodeQueue]
  );

  useEffect(() => {
    const prevStore = storeRef.current;
    // Close any lingering bitmaps from a prior tier
    prevStore.cancelled = true;
    for (const bmp of prevStore.bitmaps.values()) {
      bmp.close();
    }
    prevStore.bitmaps.clear();

    if (disabled) {
      setFirstFrameReady(true);
      setInitialProgress(100);
      return;
    }

    const abortController = new AbortController();
    const [initStart, initEnd] = computeWindow(0, 1, totalFrames);

    const store: InternalStore = {
      total: totalFrames,
      blobs: new Array<Blob | null>(totalFrames).fill(null),
      fetched: new Uint8Array(totalFrames),
      bitmaps: new Map(),
      decoding: new Set(),
      decodeQueue: [],
      activeDecodes: 0,
      focusCenter: 0,
      direction: 1,
      winStart: initStart,
      winEnd: initEnd,
      lastFocusMoveAt: 0,
      cancelled: false,
      listeners: prevStore.listeners,
    };
    storeRef.current = store;

    setFirstFrameReady(false);
    setInitialProgress(10);

    const { coarse, fillIn } = buildProgressiveQueues(totalFrames);
    // Initial preloader target: first 8 coarse frames (frame 0 + 7 evenly spaced frames)
    const preloaderTarget = Math.min(8, coarse.length);
    let coarseCompleted = 0;
    let lastReportedBucket = 0;

    const fetchFrame = async (idx: number, highPriority = false): Promise<void> => {
      if (store.cancelled || store.fetched[idx]) return;
      store.fetched[idx] = 1;
      try {
        const init: RequestInit = { signal: abortController.signal };
        if (highPriority) {
          (init as RequestInit & { priority?: string }).priority = 'high';
        }
        const res = await fetch(formatFrameUrl(tier, idx + 1), init);
        if (!res.ok || store.cancelled) return;
        const blob = await res.blob();
        if (store.cancelled) return;

        store.blobs[idx] = blob;

        // If this frame is inside the active decode window, decode off-main-thread immediately
        if (idx >= store.winStart && idx <= store.winEnd) {
          if (idx === store.focusCenter) {
            store.decodeQueue.unshift(idx);
          } else {
            store.decodeQueue.push(idx);
          }
          pumpDecodeQueue();
        }
      } catch {
        // Ignore aborts / transient fetch failures; nearest decoded frame will be drawn
      }
    };

    const run = async () => {
      // 1. Fetch & decode frame 0 first for instant hero readiness
      await fetchFrame(0, true);
      if (store.cancelled) return;
      coarseCompleted = 1;
      setInitialProgress(Math.min(100, Math.round((coarseCompleted / preloaderTarget) * 100)));

      // 2. Fetch remaining every-8th-frame pass progressively
      let coarseCursor = 1;
      const coarseConcurrency = isMobile ? 3 : 4;
      const coarseWorker = async () => {
        while (!store.cancelled && coarseCursor < coarse.length) {
          const nextIdx = coarse[coarseCursor++];
          await fetchFrame(nextIdx, false);
          if (store.cancelled) return;
          if (coarseCompleted < preloaderTarget) {
            coarseCompleted += 1;
            const pct = Math.min(100, Math.round((coarseCompleted / preloaderTarget) * 100));
            const bucket = Math.floor(pct / 20);
            if (bucket > lastReportedBucket || pct === 100) {
              lastReportedBucket = bucket;
              setInitialProgress(pct);
            }
          }
        }
      };

      await Promise.all(Array.from({ length: coarseConcurrency }, () => coarseWorker()));
      if (store.cancelled) return;

      // 3. Fill in all remaining frames, prioritizing unfetched frames inside the active scroll window
      let fillCursor = 0;
      const fillConcurrency = 2;

      const pickNextFillIndex = (): { idx: number; inWindow: boolean } => {
        // Prefer any unfetched frame in the current sliding window (favouring scroll direction)
        const center = store.focusCenter;
        const dir = store.direction;
        const maxOffset = Math.max(WINDOW_AHEAD, WINDOW_BEHIND);
        for (let d = 0; d <= maxOffset; d++) {
          const fwd = center + d * dir;
          if (fwd >= store.winStart && fwd <= store.winEnd && !store.fetched[fwd]) {
            return { idx: fwd, inWindow: true };
          }
          if (d > 0 && d <= WINDOW_BEHIND) {
            const bwd = center - d * dir;
            if (bwd >= store.winStart && bwd <= store.winEnd && !store.fetched[bwd]) {
              return { idx: bwd, inWindow: true };
            }
          }
        }
        while (fillCursor < fillIn.length) {
          const candidate = fillIn[fillCursor++];
          if (!store.fetched[candidate]) return { idx: candidate, inWindow: false };
        }
        return { idx: -1, inWindow: false };
      };

      const fillWorker = async () => {
        while (!store.cancelled) {
          const next = pickNextFillIndex();
          if (next.idx === -1) break;
          // While actively scrolling, prioritize in-window frames and yield off-window background
          // fetches briefly so background Response/Blob allocations do not trigger scroll-time GC.
          if (!next.inWindow && performance.now() - store.lastFocusMoveAt < 250) {
            await new Promise((r) => window.setTimeout(r, 120));
            continue;
          }
          await fetchFrame(next.idx, false);
          if (!next.inWindow && !store.cancelled) {
            await new Promise((r) => window.setTimeout(r, 16));
          }
        }
      };

      await Promise.all(Array.from({ length: fillConcurrency }, () => fillWorker()));
    };

    void run();

    return () => {
      store.cancelled = true;
      abortController.abort();
      for (const bmp of store.bitmaps.values()) {
        bmp.close();
      }
      store.bitmaps.clear();
      store.decoding.clear();
      store.decodeQueue.length = 0;
      store.blobs.length = 0;
    };
  }, [tier, totalFrames, disabled, isMobile, pumpDecodeQueue]);

  const setFocus = useCallback(
    (frameIndex: number, direction: 1 | -1) => {
      syncDecodeWindow(frameIndex, direction, false);
    },
    [syncDecodeWindow]
  );

  const getDecodedFrame = useCallback((index: number): ImageBitmap | null => {
    return storeRef.current.bitmaps.get(index) ?? null;
  }, []);

  const getNearestDecodedFrame = useCallback(
    (targetIndex: number): DecodedFrameResult | null => {
      const bitmaps = storeRef.current.bitmaps;
      if (bitmaps.size === 0) return null;

      const clamped = Math.max(
        0,
        Math.min(storeRef.current.total - 1, Math.round(targetIndex))
      );
      const exact = bitmaps.get(clamped);
      if (exact) {
        return { index: clamped, bitmap: exact };
      }

      // bitmaps has <= 30 entries: O(30) scan finds the nearest decoded frame with zero waiting
      let bestIdx = -1;
      let bestDist = Infinity;
      let bestBmp: ImageBitmap | null = null;
      for (const [idx, bmp] of bitmaps.entries()) {
        const dist = Math.abs(idx - clamped);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
          bestBmp = bmp;
        }
      }
      return bestBmp ? { index: bestIdx, bitmap: bestBmp } : null;
    },
    []
  );

  const subscribeFrameReady = useCallback((listener: (frameIndex: number) => void) => {
    storeRef.current.listeners.add(listener);
    return () => {
      storeRef.current.listeners.delete(listener);
    };
  }, []);

  return {
    totalFrames,
    firstFrameReady,
    initialProgress,
    setFocus,
    getDecodedFrame,
    getNearestDecodedFrame,
    subscribeFrameReady,
  };
}
