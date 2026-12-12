import { GALLERY_ITEMS, SITE } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function Gallery() {
  return (
    <section id="gallery" className="border-t border-ivory/10 bg-charcoal py-20 text-ivory lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
                Portfolio &amp; Collabs
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-ivory sm:text-5xl">
                Recent Work by Tinal
              </h2>
            </div>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit border-b border-gold-light pb-1 text-xs font-medium uppercase tracking-[0.16em] text-champagne transition hover:text-gold-light"
            >
              Follow {SITE.instagramHandle} →
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.caption} delayMs={(idx % 3) * 80}>
              <figure className="group overflow-hidden rounded-xl border border-ivory/10 bg-espresso">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm font-medium text-champagne">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
