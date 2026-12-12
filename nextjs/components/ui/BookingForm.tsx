'use client';

import { useRef, useState } from 'react';
import { SIGNATURE_STYLES, SITE } from '@/data/site';

const DAYS = ['Any day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function BookingForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.current?.reportValidity()) return;

    const data = new FormData(form.current);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const style = String(data.get('style') ?? '').trim();
    const day = String(data.get('day') ?? '').trim();
    const note = String(data.get('note') ?? '').trim();

    const lines = [
      'Hi Buttery Nails! I would like to book a set:',
      `• Name: ${name}`,
      `• Phone / WhatsApp: ${phone}`,
      `• Style: ${style}`,
      `• Preferred day: ${day}`,
      note ? `• Notes: ${note}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('Opening WhatsApp with your full booking message—just tap Send in the chat.');
    form.current.reset();
  };

  return (
    <form ref={form} onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">Name</span>
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your name"
          className="rounded-md border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">Phone / WhatsApp</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+91 ..."
          className="rounded-md border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">Style</span>
        <select
          name="style"
          className="rounded-md border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        >
          <option value="Not sure yet">Not sure yet</option>
          {SIGNATURE_STYLES.map(item => (
            <option key={item.title} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Custom Press-On Set">Custom Press-On Set</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">Preferred day</span>
        <select
          name="day"
          className="rounded-md border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        >
          {DAYS.map(day => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 sm:col-span-2">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">
          Design notes or press-on request
        </span>
        <textarea
          name="note"
          rows={3}
          placeholder="Share shape, length, outfit colour, or custom request..."
          className="rounded-md border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold"
        />
      </label>

      <div className="sm:col-span-2 flex flex-col gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex w-fit items-center justify-center rounded-md bg-charcoal px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold cursor-pointer"
        >
          Request a Time via WhatsApp
        </button>
        {status ? (
          <p className="text-sm text-gold" role="status" aria-live="polite">
            {status}
          </p>
        ) : null}
      </div>
    </form>
  );
}
