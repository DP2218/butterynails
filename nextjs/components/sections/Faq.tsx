import { FAQS } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function Faq() {
  return (
    <section id="faq" className="border-t border-charcoal/10 bg-cream py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Common Questions
          </p>
          <h2 className="font-editorial mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
            Before You Book
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Everything you need to know about appointments, custom press-on sizing, and outfit
            matching.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delayMs={80}>
          <div className="divide-y divide-charcoal/12 rounded-xl border border-charcoal/12 bg-ivory px-6">
            {FAQS.map(item => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-charcoal">
                  <span>{item.q}</span>
                  <span className="text-xl text-gold transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
