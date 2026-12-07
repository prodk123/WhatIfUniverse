'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const isEmbed = pathname?.startsWith('/embed');

  useEffect(() => {
    if (isEmbed) return;
    try {
      const stored = localStorage.getItem('wiu_cookie_consent');
      if (!stored) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [isEmbed]);

  const handleChoice = (choice: 'all' | 'essential') => {
    try {
      localStorage.setItem('wiu_cookie_consent', choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (isEmbed || !visible) return null;

  return (
    <aside
      aria-label="Cookie consent notice"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-5 shadow-2xl"
    >
      <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1.5">
        Cookie &amp; Privacy Preferences
      </h3>
      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
        We use essential cookies to remember your theme and currency preferences, and optional analytics/advertising cookies (Google AdSense) to keep our simulators free. Read our{' '}
        <Link href="/privacy-policy" className="text-primary underline hover:opacity-80">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('all')}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-gray-900 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 transition-opacity"
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}
