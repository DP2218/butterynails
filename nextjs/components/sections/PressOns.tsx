import { PRESS_ON_HIGHLIGHTS } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function PressOns() {
  return (
    <section id="press-ons" className="border-t border-charcoal/10 bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <Reveal className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-gold/25 bg-cream p-2.5 shadow-sm">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/images/studio.jpg"
                alt="Custom press-on nail set mounted on the Buttery Nails by Tinal packaging card"
                width={1620}
                height={2064}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6" delayMs={100}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Custom Press-On Nails
          </p>
          <h2 className="font-editorial mt-2 text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
            Salon Artistry, Ready to Re-Wear
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Prefer nails you can put on in minutes for weddings, Navratri, or weekend trips? Every
            press-on set is hand-painted to order by Tinal and mounted on our signature card.
          </p>

          <ul className="mt-7 space-y-3 border-t border-charcoal/10 pt-6">
            {PRESS_ON_HIGHLIGHTS.map(point => (
              <li key={point} className="flex items-start gap-3 text-sm text-charcoal">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-md bg-charcoal px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold"
            >
              Order Custom Press-Ons
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
