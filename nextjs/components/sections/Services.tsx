import { PROCESS_STEPS, SERVICE_GROUPS, SITE } from '@/data/site';
import Reveal from '@/components/ui/Reveal';

export default function Services() {
  return (
    <section id="services" className="border-t border-charcoal/10 bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Services &amp; Craft
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
              Tailored Nail Care &amp; Custom Art
            </h2>
            <p className="mt-4 text-base text-muted">
              Pricing varies by length, shape, and detailing. Message {SITE.instagramHandle} or
              WhatsApp {SITE.phoneDisplay} with your inspiration for an exact quote.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICE_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delayMs={idx * 90}>
              <div className="flex h-full flex-col rounded-xl border border-charcoal/12 bg-ivory p-7">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                  {group.subtitle}
                </span>
                <h3 className="font-editorial mt-1.5 text-3xl font-semibold text-charcoal">
                  {group.title}
                </h3>
                <ul className="mt-6 flex-1 space-y-3 border-t border-charcoal/10 pt-5 text-sm text-charcoal/90">
                  {group.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-14 rounded-xl border border-gold/25 bg-ivory p-7 sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
              How Every Set Is Built
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map(step => (
                <div key={step.step} className="border-t border-charcoal/10 pt-4">
                  <span className="font-editorial text-2xl font-semibold text-gold">
                    {step.step}
                  </span>
                  <h4 className="mt-1 text-base font-semibold text-charcoal">{step.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
