import { SITE } from '@/data/site';
import BookingForm from '@/components/ui/BookingForm';
import Reveal from '@/components/ui/Reveal';

export default function Booking() {
  return (
    <section id="book" className="border-t border-charcoal/10 bg-champagne/55 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-2xl border border-gold/25 bg-cream p-7 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                Appointments &amp; Orders
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
                Book Your Set
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Fill in your details and tap the button to open WhatsApp with your complete request
                ready to send, or message us directly on Instagram.
              </p>

              <dl className="mt-8 space-y-5 border-t border-charcoal/10 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-gold">
                    Location
                  </dt>
                  <dd className="mt-1 text-charcoal">{SITE.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-gold">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a href={SITE.phoneHref} className="text-charcoal underline underline-offset-4 hover:text-gold">
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-gold">
                    Instagram DM
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal underline underline-offset-4 hover:text-gold"
                    >
                      {SITE.instagramHandle}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
