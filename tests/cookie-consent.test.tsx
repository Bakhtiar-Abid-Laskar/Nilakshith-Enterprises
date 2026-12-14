import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { CookieConsent } from '@/components/CookieConsent';

describe('CookieConsent preferences dialog', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('traps keyboard focus and restores it to the opener when dismissed', async () => {
    render(<CookieConsent />);

    const opener = await screen.findByRole('button', { name: 'Manage preferences' });
    opener.focus();
    fireEvent.click(opener);

    await screen.findByRole('dialog', { name: 'Cookie preferences' });
    const closeButton = screen.getByRole('button', { name: 'Close cookie preferences' });
    const lastButton = screen.getByRole('button', { name: 'Accept All' });
    expect(closeButton).toHaveFocus();

    lastButton.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(closeButton).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(opener).toHaveFocus());
  });
});
