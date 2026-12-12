'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '@/data/gallery';
import { SITE } from '@/data/site';

type Filter = 'all' | 'photos' | 'videos';

export default function GalleryPageClient() {
  const [filter, setFilter] = useState<Filter>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx(prev => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx(prev =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const showVideos = filter === 'all' || filter === 'videos';
  const showPhotos = filter === 'all' || filter === 'photos';
  const activePhoto = lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : undefined;

  return (
    <>
      {/* Editorial Header */}
      <section id="top" className="border-b border-charcoal/10 bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold transition hover:text-charcoal"
          >
            ← Back to Home
          </Link>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                {SITE.fullName} · Lookbook
              </p>
              <h1 className="font-editorial mt-2 text-5xl font-semibold text-charcoal sm:text-6xl">
                Studio Gallery
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Browse real client sets, chrome &amp; cat-eye finishes, bridal looks, and custom
                press-on reels handcrafted by Tinal.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery media">
              {(
                [
                  { id: 'all', label: `All (${GALLERY_PHOTOS.length + GALLERY_VIDEOS.length})` },
                  { id: 'photos', label: `Photos (${GALLERY_PHOTOS.length})` },
                  { id: 'videos', label: `Videos (${GALLERY_VIDEOS.length})` },
                ] as const
              ).map(tab => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`cursor-pointer rounded-md px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition ${
                      active
                        ? 'bg-charcoal text-ivory'
                        : 'border border-charcoal/20 bg-cream text-charcoal hover:border-gold hover:text-gold'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Photos Section */}
      {showPhotos ? (
        <section id="photos" className="bg-ivory py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between border-b border-charcoal/10 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                  Photography
                </p>
                <h2 className="font-editorial mt-1 text-3xl font-semibold text-charcoal sm:text-4xl">
                  Nail Art &amp; Client Sets
                </h2>
              </div>
              <span className="text-xs uppercase tracking-[0.16em] text-muted">
                Tap any photo to zoom
              </span>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(index)}
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-charcoal/10 bg-cream text-left transition hover:border-gold/60 hover:shadow-md"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Videos / Reels Section */}
      {showVideos ? (
        <section id="videos" className="border-t border-charcoal/10 bg-cream py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between border-b border-charcoal/10 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                  Motion &amp; Shine
                </p>
                <h2 className="font-editorial mt-1 text-3xl font-semibold text-charcoal sm:text-4xl">
                  Studio Reels &amp; Videos
                </h2>
              </div>
              <span className="text-xs uppercase tracking-[0.16em] text-muted">
                {GALLERY_VIDEOS.length} Clips
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {GALLERY_VIDEOS.map(video => (
                <div
                  key={video.id}
                  className="overflow-hidden rounded-xl border border-gold/25 bg-espresso shadow-sm"
                >
                  <div className="aspect-[9/16] bg-espresso">
                    <video
                      src={video.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      preload="auto"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-ivory px-4 py-3">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal">
                      {video.title}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-gold">
                      Buttery Nails
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Booking CTA */}
      <section className="border-t border-ivory/10 bg-charcoal py-16 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
              Ready for your set?
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-ivory sm:text-4xl">
              Save a look and book on WhatsApp
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/#book"
              className="rounded-md bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:bg-champagne"
            >
              Book Your Set
            </Link>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-ivory/30 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:border-gold-light hover:text-champagne"
            >
              {SITE.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] max-w-3xl flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] w-auto rounded-lg object-contain shadow-2xl"
            />
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                className="cursor-pointer rounded-md border border-ivory/25 bg-charcoal px-4 py-2 text-xs uppercase tracking-widest text-ivory hover:border-gold-light"
              >
                ← Prev
              </button>
              <span className="text-xs tracking-widest text-champagne">
                {lightboxIdx + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
                className="cursor-pointer rounded-md border border-ivory/25 bg-charcoal px-4 py-2 text-xs uppercase tracking-widest text-ivory hover:border-gold-light"
              >
                Next →
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="cursor-pointer rounded-md bg-ivory px-4 py-2 text-xs font-medium uppercase tracking-widest text-charcoal hover:bg-champagne"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
