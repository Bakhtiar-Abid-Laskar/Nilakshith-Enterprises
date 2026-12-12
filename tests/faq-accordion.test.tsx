import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FaqAccordion } from '@/components/FaqAccordion';

const SAMPLE_FAQS = [
  { question: 'First FAQ question?', answer: 'First FAQ answer text in SSR.' },
  { question: 'Second FAQ question?', answer: 'Second FAQ answer text in SSR.' },
] as const;

describe('FaqAccordion interaction & SSR visibility (Step 3.5b)', () => {
  it('includes all FAQ answers directly in SSR HTML markup', () => {
    const html = renderToStaticMarkup(<FaqAccordion items={SAMPLE_FAQS} />);
    expect(html).toContain('First FAQ answer text in SSR.');
    expect(html).toContain('Second FAQ answer text in SSR.');
  });

  it('toggles single-open behaviour cleanly on click without double-toggle', () => {
    render(<FaqAccordion items={SAMPLE_FAQS} />);
    const q1 = screen.getByRole('button', { name: /First FAQ question/i });
    const q2 = screen.getByRole('button', { name: /Second FAQ question/i });

    expect(q1).toHaveAttribute('aria-expanded', 'false');
    expect(q2).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(q1);
    expect(q1).toHaveAttribute('aria-expanded', 'true');
    expect(q2).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(q2);
    expect(q1).toHaveAttribute('aria-expanded', 'false');
    expect(q2).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(q2);
    expect(q2).toHaveAttribute('aria-expanded', 'false');
  });
});
