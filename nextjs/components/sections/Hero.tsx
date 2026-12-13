export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip border-t border-gold/50 bg-[#1e1c1a] text-ivory"
    >
      {/* Thin gold accent line & subtle top transition from the ivory navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-gold-light/80 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-10 gap-y-6 px-5 py-9 sm:px-8 md:grid-cols-[45fr_55fr] md:gap-y-0 md:py-14 lg:gap-x-14 lg:px-12 lg:py-16">
        {/* Label & Headline (Mobile: 1st, Desktop: left top) */}
        <div className="hero-fade order-1 md:col-start-1 md:row-start-1 md:self-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            Nail Care &amp; Custom Designs · Vadodara
          </p>
          <h1 className="font-editorial mt-3 text-5xl font-semibold leading-[1.03] tracking-tight text-ivory sm:text-6xl lg:text-[4.25rem]">
            Beauty in Every <span className="italic text-gold-light">Detail</span>
          </h1>
        </div>

        {/* Image Showcase (Mobile: 2nd, Desktop: right 55% spanning both rows) */}
        <div className="hero-fade order-2 relative flex items-center justify-center py-4 md:col-start-2 md:row-start-1 md:row-span-2 md:py-2">
          {/* Soft warm gold glow behind the arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[76%] w-[72%] rounded-full bg-gold-light/20 blur-3xl"
          />

          {/* Tall Almond-Shaped Arch Stage */}
          <div className="relative flex w-full max-w-[440px] items-center justify-center px-4 sm:px-6">
            {/* Main Hero Image: /images/finish-1.jpg inside tall almond arch */}
            <div className="relative aspect-[3/4] w-full max-w-[330px] overflow-hidden rounded-[50%_50%_44%_44%_/_38%_38%_22%_22%] border border-gold-light/65 bg-charcoal shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] sm:max-w-[360px] md:max-w-[380px]">
              <img
                src="/images/finish-1.jpg"
                alt="Soft pink cat-eye nails with 3D white florals and gold foil tips by Buttery Nails by Tinal"
                width={1179}
                height={2096}
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
              {/* Single slow light shine sweep */}
              <span
                aria-hidden="true"
                className="hero-shine pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-ivory/30 to-transparent"
              />
            </div>

            {/* Floating close-up 1: Festive (/images/finish-4.jpg) — shown on mobile & desktop */}
            <div className="hero-float absolute left-1 top-6 z-10 w-[88px] overflow-hidden rounded-xl border border-gold-light/50 bg-[#272421] p-1 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)] sm:left-0 sm:top-8 sm:w-[110px] md:-left-2 md:w-[118px]">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img
                  src="/images/finish-4.jpg"
                  alt="Festive lotus nail art with gold French tips"
                  width={1620}
                  height={2160}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-1 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-champagne">
                Festive
              </p>
            </div>

            {/* Floating close-up 2: Bridal / Pearl (/images/finish-3.jpg) — desktop/tablet only */}
            <div className="hero-float-delayed absolute bottom-6 right-0 z-10 hidden w-[112px] overflow-hidden rounded-xl border border-gold-light/50 bg-[#272421] p-1 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)] md:block lg:-right-2 lg:w-[122px]">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img
                  src="/images/finish-3.jpg"
                  alt="Bridal milky pearl press-on nails"
                  width={1179}
                  height={2096}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-1 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-champagne">
                Bridal · Pearl
              </p>
            </div>
          </div>
        </div>

        {/* Short line, Buttons & Bottom Strip (Mobile: 3rd, Desktop: left bottom) */}
        <div className="hero-fade order-3 md:col-start-1 md:row-start-2 md:self-start md:pt-5">
          <p className="max-w-lg text-base leading-relaxed text-champagne/90 sm:text-lg">
            Custom nail art, gel extensions and reusable press-ons, handcrafted by Tinal.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#book"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-gold-light px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition hover:bg-champagne"
            >
              Book a Set
            </a>
            <a
              href="#styles"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-champagne/45 bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:border-gold-light hover:text-champagne"
            >
              Explore Styles
            </a>
          </div>

          <div className="mt-8 border-t border-ivory/15 pt-5 text-xs font-medium uppercase tracking-[0.14em] text-champagne/80">
            Studio Appointments · Custom Press-Ons · Bridal &amp; Festive
          </div>
        </div>
      </div>
    </section>
  );
}
