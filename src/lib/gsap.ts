'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

let registered = false;

export function canUseScrollTrigger(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function';
}

export function ensureGsapRegistered(): void {
  if (!canUseScrollTrigger() || registered) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  registered = true;
}

ensureGsapRegistered();

export { gsap, ScrollTrigger, useGSAP };
