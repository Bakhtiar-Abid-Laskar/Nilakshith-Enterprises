'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function FaqBinder() {
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.faq-item'));
    if (items.length === 0) return;

    const cleanups: Array<() => void> = [];

    items.forEach((item, idx) => {
      const question = item.querySelector<HTMLElement>('.faq-item__question');
      const answer = item.querySelector<HTMLElement>('.faq-item__answer');
      if (!question || !answer) return;

      const answerId = answer.id || `faq-answer-${idx}`;
      answer.id = answerId;
      question.setAttribute('tabindex', '0');
      question.setAttribute('role', 'button');
      question.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
      question.setAttribute('aria-controls', answerId);

      const toggle = () => {
        const isOpen = item.classList.contains('open');
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            const otherQ = other.querySelector<HTMLElement>('.faq-item__question');
            const otherA = other.querySelector<HTMLElement>('.faq-item__answer');
            if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
            if (otherA) otherA.style.maxHeight = '';
          }
        });

        if (isOpen) {
          item.classList.remove('open');
          question.setAttribute('aria-expanded', 'false');
          answer.style.maxHeight = '';
        } else {
          item.classList.add('open');
          question.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      };

      question.addEventListener('click', toggle);
      question.addEventListener('keydown', onKeyDown);
      cleanups.push(() => {
        question.removeEventListener('click', toggle);
        question.removeEventListener('keydown', onKeyDown);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
