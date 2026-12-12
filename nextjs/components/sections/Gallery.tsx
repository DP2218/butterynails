import Link from 'next/link';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '@/data/gallery';
import { SITE } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function Gallery() {
  const previewPhotos = GALLERY_PHOTOS.slice(0, 5);
  const featuredVideo = GALLERY_VIDEOS[0];

  return (
    <section id="gallery" className="border-t border-ivory/10 bg-charcoal py-20 text-ivory lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
                Portfolio &amp; Reels
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-ivory sm:text-5xl">
                Recent Work by Tinal
              </h2>
              <p className="mt-3 max-w-xl text-sm text-ivory/75">
                A glimpse of our client sets and studio reels—explore all {GALLERY_PHOTOS.length}{' '}
                photos and {GALLERY_VIDEOS.length} videos in the full gallery.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/gallery"
                className="rounded-md bg-ivory px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:bg-champagne"
              >
                Open Full Gallery →
              </Link>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-gold-light pb-1 text-xs font-medium uppercase tracking-[0.16em] text-champagne transition hover:text-gold-light"
              >
                {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewPhotos.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 3) * 80}>
              <Link
                href="/gallery#photos"
                className="group block overflow-hidden rounded-xl border border-ivory/10 bg-espresso transition hover:border-gold-light/60"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </Reveal>
          ))}

          {featuredVideo ? (
            <Reveal delayMs={160}>
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gold-light/30 bg-espresso">
                <div className="aspect-[4/5] overflow-hidden">
                  <video
                    src={featuredVideo.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    preload="auto"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-champagne">
                    Featured Reel
                  </span>
                  <Link
                    href="/gallery#videos"
                    className="text-xs uppercase tracking-[0.14em] text-gold-light hover:underline"
                  >
                    All {GALLERY_VIDEOS.length} Videos →
                  </Link>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
