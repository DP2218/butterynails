import { SIGNATURE_STYLES } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function StylesShowcase() {
  return (
    <section id="styles" className="border-t border-charcoal/10 bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                Signature Finishes
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
                Six Styles, One Gloss
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              From subtle everyday shimmer and magnetic cat-eye to hand-painted festive motifs and
              reusable press-on boxes.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_STYLES.map((item, idx) => (
            <Reveal key={item.title} delayMs={(idx % 3) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-charcoal/10 bg-ivory transition hover:border-gold/50 hover:shadow-lg">
                <div className="aspect-[4/5] overflow-hidden bg-cream">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                      {item.tag}
                    </span>
                    <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <div className="mt-5 border-t border-charcoal/10 pt-3.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal">
                    DM or WhatsApp for quote
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
