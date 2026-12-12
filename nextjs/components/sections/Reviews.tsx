'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/data/site';

export interface ReviewItem {
  id: string;
  name: string;
  service: string;
  rating: number;
  description: string;
  image: string;
  date: string;
}

const STORAGE_KEY = 'buttery_nails_reviews_v1';

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Aayushi P.',
    service: 'Chrome & Cat-Eye',
    rating: 5,
    description:
      'The magnetic cat-eye shine came out even better than my reference photo. Super neat cuticle work and lasted weeks without lifting.',
    image: '/images/finish-2.jpg',
    date: 'Vadodara Studio',
  },
  {
    id: 'r2',
    name: 'Riya S.',
    service: 'Custom Press-On Box',
    rating: 5,
    description:
      'Picked up my festive press-on set from the pop-up—fitted perfectly, lightweight, and I have already re-worn them twice.',
    image: '/images/artist-3.jpg',
    date: 'Press-On Client',
  },
  {
    id: 'r3',
    name: 'Meera K.',
    service: '3D Floral & Foil',
    rating: 5,
    description:
      'Loved the delicate 3D floral detailing and gold foil tips. Tinal took so much care with every single nail.',
    image: '/images/finish-1.jpg',
    date: 'Bridal & Festive',
  },
];

const SERVICE_OPTIONS = [
  'Gel Extensions',
  'Chrome & Cat-Eye',
  '3D Floral & Foil',
  'Milky & Pearl',
  'Custom Press-On Box',
  'Bridal / Festive Set',
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(n => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 ${n <= count ? 'text-gold' : 'text-charcoal/20'}`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.16 3.57a1 1 0 00.95.69h3.755c.969 0 1.371 1.24.588 1.81l-3.038 2.207a1 1 0 00-.364 1.118l1.16 3.57c.3.921-.755 1.688-1.538 1.118l-3.038-2.207a1 1 0 00-1.176 0l-3.038 2.207c-.783.57-1.838-.197-1.538-1.118l1.16-3.57a1 1 0 00-.364-1.118L2.596 8.997c-.783-.57-.38-1.81.588-1.81h3.755a1 1 0 00.95-.69l1.16-3.57z" />
        </svg>
      ))}
    </div>
  );
}

function compressImage(file: File): Promise<string> {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        resolve('');
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

export default function Reviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Guided review form states
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0] ?? 'Gel Extensions');
  const [rating, setRating] = useState(5);
  const [finishNote, setFinishNote] = useState('');
  const [photoData, setPhotoData] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  useEffect(() => {
    let active = true;
    async function loadReviews() {
      let localList: ReviewItem[] = [];
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ReviewItem[];
          if (Array.isArray(parsed)) localList = parsed;
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch('/api/reviews', { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as { reviews?: ReviewItem[]; persistent?: boolean };
          if (!active) return;
          const serverList = Array.isArray(data.reviews) ? data.reviews : [];
          if (data.persistent) {
            setReviews([...serverList, ...INITIAL_REVIEWS]);
            return;
          }
        }
      } catch {
        // Fallback to local reviews below
      }

      if (active && localList.length > 0) {
        setReviews([...localList, ...INITIAL_REVIEWS]);
      }
    }
    loadReviews();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoData('');
      return;
    }
    const compressed = await compressImage(file);
    setPhotoData(compressed);
  };

  const slideBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.85));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !finishNote.trim() || submitting) return;

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      service,
      rating,
      description: finishNote.trim(),
      image: photoData || '/gallery/photos/photo-01.jpg',
    };

    let savedReview: ReviewItem = {
      id: `user-${Date.now()}`,
      ...payload,
      date: 'Just now',
    };
    let isPersistent = false;

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as { review?: ReviewItem; persistent?: boolean };
        if (data.review) savedReview = data.review;
        isPersistent = Boolean(data.persistent);
      }
    } catch {
      // Fallback to localStorage below
    }

    if (!isPersistent) {
      try {
        const existingRaw = window.localStorage.getItem(STORAGE_KEY);
        const existing = existingRaw ? (JSON.parse(existingRaw) as ReviewItem[]) : [];
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([savedReview, ...existing]));
      } catch {
        // Ignore storage errors
      }
    }

    setReviews(prev => [savedReview, ...prev]);
    setName('');
    setService(SERVICE_OPTIONS[0] ?? 'Gel Extensions');
    setRating(5);
    setFinishNote('');
    setPhotoData('');
    setSubmitting(false);
    setModalOpen(false);
    setSubmittedNotice('Thank you! Your review has been added to the slider below.');
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  return (
    <section id="reviews" className="border-t border-charcoal/10 bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Client Love · {SITE.instagramHandle}
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-semibold text-charcoal sm:text-5xl">
              Client Reviews
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Real sets, real feedback. Swipe through reviews or share your experience with{' '}
              {SITE.fullName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Previous reviews"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-charcoal/20 bg-cream text-charcoal transition hover:border-gold hover:text-gold"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Next reviews"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-charcoal/20 bg-cream text-charcoal transition hover:border-gold hover:text-gold"
            >
              →
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedNotice('');
                setModalOpen(true);
              }}
              className="inline-flex cursor-pointer items-center justify-center rounded-md bg-charcoal px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold"
            >
              Write Review
            </button>
          </div>
        </div>

        {submittedNotice ? (
          <p
            className="mt-6 rounded-lg border border-gold/30 bg-cream px-4 py-3 text-sm font-medium text-gold"
            role="status"
          >
            {submittedNotice}
          </p>
        ) : null}

        {/* Horizontal Slider */}
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth"
        >
          {reviews.map(review => (
            <article
              key={review.id}
              className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-charcoal/12 bg-cream transition hover:border-gold/50 hover:shadow-md sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-ivory">
                <img
                  src={review.image}
                  alt={`${review.service} review by ${review.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Stars count={review.rating} />
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                      {review.service}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
                    “{review.description}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4 text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-charcoal">
                    {review.name}
                  </span>
                  <span className="text-muted">{review.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Write Review Guided Modal */}
      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/30 bg-ivory p-6 shadow-2xl sm:p-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                  Share Your Experience
                </p>
                <h3
                  id="write-review-title"
                  className="font-editorial mt-1 text-3xl font-semibold text-charcoal"
                >
                  Write a Review
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review form"
                className="cursor-pointer rounded-md border border-charcoal/20 px-3 py-1.5 text-xs uppercase tracking-widest text-charcoal hover:border-gold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <label className="block">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                  1. What is your name?
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Mahima Panchal"
                  className="mt-1.5 w-full rounded-md border border-charcoal/20 bg-cream px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-gold"
                />
              </label>

              <div>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                  2. How many stars would you give your set?
                </span>
                <div className="mt-2 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer rounded p-1 transition hover:scale-110"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`h-7 w-7 ${
                          star <= rating ? 'text-gold' : 'text-charcoal/20'
                        }`}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.16 3.57a1 1 0 00.95.69h3.755c.969 0 1.371 1.24.588 1.81l-3.038 2.207a1 1 0 00-.364 1.118l1.16 3.57c.3.921-.755 1.688-1.538 1.118l-3.038-2.207a1 1 0 00-1.176 0l-3.038 2.207c-.783.57-1.838-.197-1.538-1.118l1.16-3.57a1 1 0 00-.364-1.118L2.596 8.997c-.783-.57-.38-1.81.588-1.81h3.755a1 1 0 00.95-.69l1.16-3.57z" />
                      </svg>
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-medium text-muted">{rating} / 5</span>
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                  3. Which service or style did you get?
                </span>
                <select
                  value={service}
                  onChange={e => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-charcoal/20 bg-cream px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-gold"
                >
                  {SERVICE_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                  4. How did you like the finish, comfort &amp; detailing?
                </span>
                <textarea
                  rows={3}
                  required
                  value={finishNote}
                  onChange={e => setFinishNote(e.target.value)}
                  placeholder="Share what you loved about your nails..."
                  className="mt-1.5 w-full rounded-md border border-charcoal/20 bg-cream px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-gold"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal">
                  5. Add a photo of your nails (optional)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="mt-1.5 block w-full cursor-pointer text-xs text-muted file:mr-3 file:cursor-pointer file:rounded-md file:border file:border-charcoal/20 file:bg-cream file:px-3 file:py-2 file:text-xs file:font-medium file:text-charcoal hover:file:border-gold"
                />
                {photoData ? (
                  <img
                    src={photoData}
                    alt="Uploaded nail preview"
                    className="mt-3 h-28 w-28 rounded-lg border border-gold/30 object-cover"
                  />
                ) : null}
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer rounded-md bg-charcoal px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition hover:bg-gold disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}
