import { SITE } from '@/data/site';

export default function Hero() {
  return (
    <section id="top" className="relative bg-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-16 lg:gap-16 lg:px-12 lg:py-20">
        <div className="md:col-span-6 lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
            {SITE.location} · Nail Care &amp; Custom Designs
          </p>
          <h1 className="font-editorial mt-4 text-5xl font-semibold leading-[1.04] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
            Beauty in Every Detail
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            “{SITE.bioQuote}” Custom nail care, gel extensions, chrome &amp; cat-eye finishes,
            bridal sets, and reusable press-on nails handcrafted by Tinal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-md bg-charcoal px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold"
            >
              Book a Set
            </a>
            <a
              href="#styles"
              className="inline-flex items-center justify-center rounded-md border border-charcoal/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition hover:border-gold hover:text-gold"
            >
              Explore Styles
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-charcoal/10 pt-6 text-xs uppercase tracking-[0.14em] text-muted">
            <span>Studio Appointments</span>
            <span>Custom Press-Ons</span>
            <span>Bridal &amp; Festive</span>
          </div>
        </div>

        <div className="md:col-span-6 lg:col-span-6">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-xl border border-gold/25 bg-cream p-2.5 shadow-[0_24px_60px_-24px_rgba(44,42,39,0.28)] md:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/images/hero.jpg"
                alt="Glossy peachy-pink almond nail extensions by Buttery Nails"
                width={720}
                height={960}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
