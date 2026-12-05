'use client';

import { useEffect, useState } from 'react';

function computeIstStatus(): { isOpen: boolean; text: string } {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const ist = new Date(istString);
  const day = ist.getDay(); // 0 = Sun, 1..6 = Mon..Sat
  const minutes = ist.getHours() * 60 + ist.getMinutes();

  const isOpen = day >= 1 && day <= 6 && minutes >= 9 * 60 && minutes < 19 * 60;
  if (isOpen) {
    return { isOpen: true, text: 'Open now · Closes 7:00 PM IST' };
  }
  if (day === 0) {
    return { isOpen: false, text: 'Closed today · Opens Mon 9:00 AM IST' };
  }
  if (minutes < 9 * 60) {
    return { isOpen: false, text: 'Closed now · Opens today 9:00 AM IST' };
  }
  const nextDayLabel = day === 6 ? 'Mon' : 'tomorrow';
  return { isOpen: false, text: `Closed now · Opens ${nextDayLabel} 9:00 AM IST` };
}

export function BusinessHoursBadge() {
  const [status, setStatus] = useState<{ isOpen: boolean; text: string } | null>(null);

  useEffect(() => {
    const initial = window.setTimeout(() => setStatus(computeIstStatus()), 0);
    const interval = window.setInterval(() => {
      setStatus(computeIstStatus());
    }, 60000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <p
      className={`footer__hours-status${status ? (status.isOpen ? ' is-open' : ' is-closed') : ''}`}
      data-business-status
      aria-live="polite"
    >
      {status ? status.text : ''}
    </p>
  );
}
