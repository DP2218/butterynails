import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/15 pb-12 md:grid-cols-3">
          <div>
            <p className="font-editorial text-3xl font-semibold tracking-wide text-ivory">
              {SITE.fullName}
            </p>
            <p className="mt-2 text-sm text-champagne/90">{SITE.tagline}</p>
            <p className="mt-4 text-sm text-ivory/70">{SITE.location}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-light">
              Explore
            </span>
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-sm text-ivory/80 transition hover:text-champagne"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#book"
              className="w-fit text-sm text-ivory/80 transition hover:text-champagne"
            >
              Book
            </Link>
          </nav>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-light">
              Connect
            </span>
            <a href={SITE.phoneHref} className="w-fit text-sm text-ivory/80 transition hover:text-champagne">
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm text-ivory/80 transition hover:text-champagne"
            >
              Instagram · {SITE.instagramHandle}
            </a>
            <a
              href={SITE.artistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm text-ivory/80 transition hover:text-champagne"
            >
              Artist · {SITE.artistHandle}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
          <a href="#top" className="uppercase tracking-[0.16em] text-ivory/75 transition hover:text-champagne">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
