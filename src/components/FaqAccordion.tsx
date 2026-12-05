'use client';

import { useId, useState } from 'react';

export interface FaqItemData {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItemData[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const answerId = `${baseId}-answer-${idx}`;
        return (
          <div key={item.question} className={`faq-item${isOpen ? ' open' : ''}`}>
            <button
              type="button"
              className="faq-item__question"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggle(idx)}
            >
              <span>{item.question}</span>
              <span className="faq-item__icon" aria-hidden="true">
                +
              </span>
            </button>
            <div
              id={answerId}
              className="faq-item__answer"
              style={{ maxHeight: isOpen ? '600px' : '0px' }}
            >
              <div className="faq-item__answer-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
