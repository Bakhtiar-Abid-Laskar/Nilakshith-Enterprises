'use client';

import { m } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION } from '@/lib/motion';

export interface LightboxSlide {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
  readonly blurDataURL?: string;
  readonly title?: string;
  readonly caption?: string;
  readonly subtitle?: string;
}

interface LightboxModalProps {
  slides: readonly LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  ariaLabel?: string;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  ariaLabel = 'Image preview',
}: LightboxModalProps) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null && slides.length > 0 && slides[activeIndex] !== undefined;
  const total = slides.length;

  const goPrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, total, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || activeIndex === null) return null;
  const slide = slides[activeIndex];
  if (!slide) return null;

  return (
    <div
      ref={dialogRef}
      className={`ne-lightbox${reducedMotion ? ' is-reduced' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        touchStartXRef.current = null;
        if (startX === null || endX === null) return;
        const delta = endX - startX;
        if (Math.abs(delta) > 48) {
          if (delta > 0) goPrev();
          else goNext();
        }
      }}
    >
      <div className="ne-lightbox__dialog">
        <div className="ne-lightbox__bar">
          <div className="ne-lightbox__meta">
            {total > 1 && (
              <span className="ne-lightbox__counter">
                {activeIndex + 1} / {total}
              </span>
            )}
            {slide.title && <span className="ne-lightbox__title">{slide.title}</span>}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="ne-lightbox__close"
            aria-label="Close preview"
            onClick={onClose}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="ne-lightbox__stage">
          {total > 1 && (
            <button
              type="button"
              className="ne-lightbox__nav ne-lightbox__nav--prev"
              aria-label="Previous image"
              onClick={goPrev}
            >
              ‹
            </button>
          )}

          <div className="ne-lightbox__media">
            <m.div
              key={slide.src}
              initial={reducedMotion ? false : { opacity: 0.45, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : MOTION.durations.fast, ease: MOTION.ease.out }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width || 1200}
                height={slide.height || 900}
                placeholder={slide.blurDataURL ? 'blur' : 'empty'}
                blurDataURL={slide.blurDataURL}
                sizes="95vw"
                className="ne-lightbox__img"
                priority
              />
            </m.div>
          </div>

          {total > 1 && (
            <button
              type="button"
              className="ne-lightbox__nav ne-lightbox__nav--next"
              aria-label="Next image"
              onClick={goNext}
            >
              ›
            </button>
          )}
        </div>

        {(slide.caption || slide.subtitle || slide.alt) && (
          <div className="ne-lightbox__caption">
            {slide.subtitle && <p className="ne-lightbox__sub">{slide.subtitle}</p>}
            <p className="ne-lightbox__text">{slide.caption || slide.alt}</p>
          </div>
        )}
      </div>
    </div>
  );
}
