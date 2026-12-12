'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/data/site';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12">
        <Link href="/#top" className="inline-flex items-center shrink-0" aria-label={SITE.fullName}>
          <img
            src="/images/logo.png"
            alt={SITE.fullName}
            width={635}
            height={459}
            className="h-16 w-auto object-contain sm:h-20 md:h-24"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal/80 transition hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#book"
            className="rounded-md bg-charcoal px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold"
          >
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-charcoal/20 text-charcoal md:hidden"
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-charcoal/10 bg-ivory px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-2xl font-medium text-charcoal transition hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 border-t border-charcoal/10 pt-4 text-sm text-muted">
            <p>{SITE.location}</p>
            <a href={SITE.phoneHref} className="mt-1 inline-block font-medium text-charcoal">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
