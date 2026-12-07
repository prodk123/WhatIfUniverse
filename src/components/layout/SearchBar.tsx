'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { simulators } from '@/config/simulators';
import { guides } from '@/config/guides';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matchedSimulators = trimmed.length >= 2
    ? simulators
        .filter(
          (s) =>
            s.title.toLowerCase().includes(trimmed) ||
            s.description.toLowerCase().includes(trimmed) ||
            s.category.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  const matchedGuides = trimmed.length >= 2
    ? guides
        .filter(
          (g) =>
            g.title.toLowerCase().includes(trimmed) ||
            g.description.toLowerCase().includes(trimmed)
        )
        .slice(0, 3)
    : [];

  const hasResults = matchedSimulators.length > 0 || matchedGuides.length > 0;

  return (
    <div ref={containerRef} className="relative w-full max-w-xs hidden lg:block">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        className="relative"
      >
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search calculators & guides..."
          aria-label="Search calculators and guides"
          className="w-full pl-9 pr-3 py-1.5 text-sm rounded-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
        <svg
          className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </form>

      {open && trimmed.length >= 2 && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl z-50 overflow-hidden">
          {!hasResults ? (
            <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">
              No simulators or guides found for &quot;{query}&quot;.
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-800">
              {matchedSimulators.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Simulators
                  </div>
                  {matchedSimulators.map((sim) => (
                    <Link
                      key={sim.slug}
                      href={`/simulator/${sim.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setQuery('');
                      }}
                      className="block px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">
                        {sim.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {sim.category}
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {matchedGuides.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                    Guides
                  </div>
                  {matchedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setQuery('');
                      }}
                      className="block px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">
                        {guide.title}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {guide.readTime || 'Research Guide'}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
