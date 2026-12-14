import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_FORM_FIELDS } from '@/content/contactFormFields';

describe('EnquiryForm simplified UI & submission', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the essential fields, privacy note, and send button without extra disclosures', () => {
    render(<EnquiryForm />);

    expect(screen.getByRole('heading', { name: 'Tell us about your project' })).toBeInTheDocument();
    expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
    const phoneInput = screen.getByLabelText(/^Mobile number/i);
    expect(phoneInput).toHaveAttribute('inputmode', 'tel');
    expect(phoneInput).toHaveAttribute('autocomplete', 'tel');
    expect(screen.getByLabelText(/Service needed/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send enquiry' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');

    expect(screen.queryByText(/New Customer/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Existing Customer/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/More details/i)).not.toBeInTheDocument();
    expect(document.getElementById('form-more-details')).toBeNull();
  });

  it('shows accessible inline errors when primary fields are invalid', () => {
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Send enquiry' }));

    expect(screen.getByText('Please enter your full name')).toBeInTheDocument();
    expect(
      screen.getByText('Please enter a valid 10-digit Indian mobile number')
    ).toBeInTheDocument();
    expect(screen.getByText('Please select a service')).toBeInTheDocument();
  });

  it('submits essential fields with safe defaults for district and state and shows success state', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    render(<EnquiryForm />);
    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: 'Rajesh Das' },
    });
    fireEvent.change(screen.getByLabelText(/^Mobile number/i), {
      target: { value: '9706817032' },
    });
    fireEvent.change(screen.getByLabelText(/Service needed/i), {
      target: { value: 'Website Design & Development' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Need a business site' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send enquiry' }));

    await waitFor(() => {
      expect(screen.getByText('Enquiry Sent Successfully!')).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body || '{}')) as Record<
      string,
      unknown
    >;
    expect(body[CONTACT_FORM_FIELDS.name]).toBe('Rajesh Das');
    expect(body[CONTACT_FORM_FIELDS.phone]).toBe('9706817032');
    expect(body[CONTACT_FORM_FIELDS.service]).toBe('Website Design & Development');
    expect(body[CONTACT_FORM_FIELDS.serviceDetails]).toBe('Need a business site');
    expect(body[CONTACT_FORM_FIELDS.district]).toBe('Cachar (Silchar)');
    expect(body[CONTACT_FORM_FIELDS.state]).toBe('Assam');
  });

  it('prevents duplicate submissions on rapid clicks and displays fallback error on API failure', async () => {
    let resolveFetch!: (res: Response) => void;
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        })
    );

    render(<EnquiryForm />);
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: 'Rajesh Das' } });
    fireEvent.change(screen.getByLabelText(/^Mobile number/i), { target: { value: '9706817032' } });
    fireEvent.change(screen.getByLabelText(/Service needed/i), {
      target: { value: 'Solar Energy Solutions' },
    });

    const btn = screen.getByRole('button', { name: 'Send enquiry' });
    fireEvent.click(btn);
    fireEvent.click(screen.getByRole('button', { name: /Sending/i }));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /Sending/i })).toBeDisabled();

    resolveFetch(
      new Response(JSON.stringify({ ok: false, error: 'Could not reach our form service.' }), {
        status: 502,
      })
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Could not reach our form service.');
    });
  });
});
