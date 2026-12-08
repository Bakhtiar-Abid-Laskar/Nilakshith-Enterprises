'use client';

import { useState } from 'react';

export function CopyAddressButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ds-btn ds-btn--secondary"
      style={{ minHeight: '44px', padding: '8px 14px', fontSize: '0.875rem', marginTop: '8px' }}
    >
      {copied ? 'Address Copied ✓' : 'Copy Address'}
    </button>
  );
}
