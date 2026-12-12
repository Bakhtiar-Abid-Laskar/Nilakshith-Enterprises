'use client';

import { useEffect, useRef, useState } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';

export interface UseViewportAnimationStateOptions {
  /** Optional ancestor selector to observe via IntersectionObserver instead of the SVG itself. */
  containerSelector?: string;
  /** Optional descendant selector (inside container) for an <img> that must load before animating. */
  waitForImageSelector?: string;
  threshold?: number;
}

export function useViewportAnimationState(options: UseViewportAnimationStateOptions = {}) {
  const {
    containerSelector,
    waitForImageSelector,
    threshold = 0.12,
  } = options;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isMounted = useIsMounted();
  const prefersReducedMotion = useReducedMotion();

  const [imageReady, setImageReady] = useState(!waitForImageSelector);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const container = containerSelector ? svg.closest(containerSelector) : svg;

    let cleanupImg: (() => void) | undefined;
    if (waitForImageSelector) {
      const heroImg = container?.querySelector(waitForImageSelector);
      if (heroImg instanceof HTMLImageElement) {
        if (heroImg.complete && heroImg.naturalWidth > 0) {
          setImageReady(true);
        } else {
          const onLoad = () => setImageReady(true);
          heroImg.addEventListener('load', onLoad, { once: true });
          cleanupImg = () => heroImg.removeEventListener('load', onLoad);
        }
      } else {
        setImageReady(true);
      }
    }

    let observer: IntersectionObserver | undefined;
    const observeTarget = container ?? svg;
    if (observeTarget && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInView(entry.isIntersecting);
          }
        },
        { threshold },
      );
      observer.observe(observeTarget);
    }

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cleanupImg?.();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [containerSelector, waitForImageSelector, threshold]);

  const isPlaying = isMounted && imageReady && isInView && isTabVisible && !prefersReducedMotion;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== 'function') return;

    if (isPlaying) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }, [isPlaying]);

  const animationStateAttr: 'reduced' | 'running' | 'paused' = prefersReducedMotion
    ? 'reduced'
    : isPlaying
      ? 'running'
      : 'paused';

  return {
    svgRef,
    isPlaying,
    prefersReducedMotion,
    animationStateAttr,
  };
}
