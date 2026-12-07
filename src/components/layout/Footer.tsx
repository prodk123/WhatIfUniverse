'use client';

import Link from 'next/link';
import React from 'react';
import { siteConfig } from '@/config/site';
import { usePathname } from 'next/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const isEmbed = pathname?.startsWith('/embed');

  if (isEmbed) return null;

  return (
    <footer className="bg-gray-50 dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 py-12 mt-12 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="font-extrabold text-lg tracking-tight text-gray-900 dark:text-white">
              What If <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Universe</span>
            </Link>
            <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm max-w-md leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Contact:{' '}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline font-medium">
                {siteConfig.contactEmail}
              </a>
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={siteConfig.social.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="What If Universe on X"
                className="text-gray-500 hover:text-primary transition-colors text-sm font-medium"
              >
                X (Twitter)
              </a>
              <span className="text-gray-300 dark:text-slate-700">•</span>
              <a
                href={siteConfig.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="What If Universe on GitHub"
                className="text-gray-500 hover:text-primary transition-colors text-sm font-medium"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link href="/category/money" className="hover:text-primary">Money</Link></li>
              <li><Link href="/category/career" className="hover:text-primary">Career</Link></li>
              <li><Link href="/category/health" className="hover:text-primary">Health</Link></li>
              <li><Link href="/category/education" className="hover:text-primary">Education</Link></li>
              <li><Link href="/category/business" className="hover:text-primary">Business</Link></li>
              <li><Link href="/category/lifestyle" className="hover:text-primary">Lifestyle</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Company &amp; Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/guides" className="hover:text-primary">Research Guides</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact &amp; Support</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-primary">Disclaimer</Link></li>
              <li><Link href="/site-map" className="hover:text-primary">HTML Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-500">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Educational &amp; informational models only —{' '}
            <Link href="/disclaimer" className="underline hover:text-primary">
              Read full Disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
