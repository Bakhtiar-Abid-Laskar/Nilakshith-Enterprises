'use client';

import { useEffect, useState } from 'react';

export interface ScrollSnapshot {
  progress: number;
  scrollY: number;
  direction: 'up' | 'down';
}

export interface ScrollFlagState {
  direction: 'up' | 'down';
  isScrolled: boolean;
  isPastSecondary: boolean;
}

type ScrollSubscriber = (snap: ScrollSnapshot) => void;

const subscribers = new Set<ScrollSubscriber>();
let listening = false;
let rafId = 0;
let lastY = 0;
let currentDirection: 'up' | 'down' = 'up';
let latestSnap: ScrollSnapshot = { progress: 0, scrollY: 0, direction: 'up' };

function computeSnapshot(): ScrollSnapshot {
  if (typeof window === 'undefined') return latestSnap;
  const y = window.scrollY;
  const dy = y - lastY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

  if (y <= 16) {
    currentDirection = 'up';
  } else if (dy > 4) {
    currentDirection = 'down';
  } else if (dy < -4) {
    currentDirection = 'up';
  }

  lastY = y;
  latestSnap = { progress, scrollY: y, direction: currentDirection };
  return latestSnap;
}

function flushSubscribers() {
  rafId = 0;
  const snap = computeSnapshot();
  subscribers.forEach((cb) => cb(snap));
}

function onWindowScroll() {
  if (rafId === 0) {
    rafId = window.requestAnimationFrame(flushSubscribers);
  }
}

function ensureListening() {
  if (listening || typeof window === 'undefined') return;
  lastY = window.scrollY;
  computeSnapshot();
  window.addEventListener('scroll', onWindowScroll, { passive: true });
  window.addEventListener('resize', onWindowScroll, { passive: true });
  listening = true;
}

function maybeStopListening() {
  if (!listening || subscribers.size > 0 || typeof window === 'undefined') return;
  window.removeEventListener('scroll', onWindowScroll);
  window.removeEventListener('resize', onWindowScroll);
  if (rafId !== 0) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  listening = false;
}

/**
 * Subscribe directly to shared rAF-throttled scroll snapshots without triggering React re-renders.
 */
export function subscribeScroll(cb: ScrollSubscriber): () => void {
  if (typeof window === 'undefined') return () => {};
  ensureListening();
  subscribers.add(cb);
  cb(latestSnap);
  return () => {
    subscribers.delete(cb);
    maybeStopListening();
  };
}

/**
 * React state hook that updates ONLY when discrete scroll thresholds or direction change.
 */
export function useScrollProgress(
  scrollThreshold = 24,
  secondaryThreshold = 140
): ScrollFlagState {
  const [state, setState] = useState<ScrollFlagState>({
    direction: 'up',
    isScrolled: false,
    isPastSecondary: false,
  });

  useEffect(() => {
    return subscribeScroll((snap) => {
      const nextScrolled = snap.scrollY > scrollThreshold;
      const nextSecondary = snap.scrollY > secondaryThreshold;
      const nextDirection = snap.direction;

      setState((prev) => {
        if (
          prev.isScrolled === nextScrolled &&
          prev.isPastSecondary === nextSecondary &&
          prev.direction === nextDirection
        ) {
          return prev;
        }
        return {
          direction: nextDirection,
          isScrolled: nextScrolled,
          isPastSecondary: nextSecondary,
        };
      });
    });
  }, [scrollThreshold, secondaryThreshold]);

  return state;
}
