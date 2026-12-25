import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const CONSENT_KEY = 'secubuzz_cookie_consent';

declare global {
  interface Window {
    __enableSecuBuzzAnalytics?: () => void;
  }
}

export function CookieConsentBanner() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (location.pathname === '/toolkit' || location.pathname === '/ir') {
      setVisible(false);
      return;
    }
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      setVisible(!saved);
    } catch {
      setVisible(false);
    }
  }, [location.pathname]);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {}
    if (choice === 'accepted') {
      window.__enableSecuBuzzAnalytics?.();
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-lg border border-line bg-surface/95 p-3.5 shadow-lg backdrop-blur"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">
          We use cookies to count site traffic stats. Press Decline to opt out. Analyst Toolkit (<span className="font-mono text-ink">/toolkit</span>) is excluded from analytics.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className="rounded border border-line bg-bg px-3 py-1.5 text-xs font-medium text-subtle hover:text-ink"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="rounded bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink hover:bg-accent/90"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
