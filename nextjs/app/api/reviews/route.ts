import { NextResponse } from 'next/server';
import { get, list, put } from '@vercel/blob';

export interface StoredReview {
  id: string;
  name: string;
  service: string;
  rating: number;
  description: string;
  image: string;
  date: string;
}

const BLOB_PREFIX = 'reviews/';

function getBlobToken(): string | undefined {
  const raw =
    process.env.BLOB_READ_WRITE_TOKEN ||
    Object.entries(process.env).find(
      ([key, val]) => key.endsWith('_READ_WRITE_TOKEN') && Boolean(val)
    )?.[1];
  return raw ? raw.trim().replace(/^["']|["']$/g, '') : undefined;
}

async function readBlobReview(
  pathname: string,
  url: string,
  token: string
): Promise<StoredReview | null> {
  try {
    const result = await get(pathname, { access: 'private', token });
    if (result?.statusCode === 200 && result.stream) {
      return (await new Response(result.stream).json()) as StoredReview;
    }
  } catch {
    // Fall back to direct fetch if store is public
  }

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      return (await res.json()) as StoredReview;
    }
  } catch {
    // Ignore unreadable blob
  }

  return null;
}

export async function GET() {
  const token = getBlobToken();
  if (!token) {
    return NextResponse.json({
      reviews: [],
      persistent: false,
      reason: 'missing_blob_token',
    });
  }

  try {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 100, token });
    const sorted = [...blobs].sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );

    const items = await Promise.all(
      sorted.map(b => readBlobReview(b.pathname, b.url, token))
    );
    const reviews = items.filter((item): item is StoredReview => Boolean(item && item.id));

    return NextResponse.json({ reviews, persistent: true });
  } catch (err) {
    return NextResponse.json({
      reviews: [],
      persistent: false,
      reason: err instanceof Error ? err.message : 'blob_list_failed',
    });
  }
}

export async function POST(request: Request) {
  let body: Partial<StoredReview>;
  try {
    body = (await request.json()) as Partial<StoredReview>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const name = String(body.name ?? '').trim().slice(0, 80);
  const service = String(body.service ?? 'Gel Extensions').trim().slice(0, 80);
  const description = String(body.description ?? '').trim().slice(0, 1000);
  const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
  const image = String(body.image ?? '').trim() || '/gallery/photos/photo-01.jpg';

  if (!name || !description) {
    return NextResponse.json(
      { error: 'Name and review description are required.' },
      { status: 400 }
    );
  }

  const review: StoredReview = {
    id: `rev-${Date.now()}`,
    name,
    service,
    rating,
    description,
    image,
    date: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  };

  const token = getBlobToken();
  if (!token) {
    return NextResponse.json(
      { review, persistent: false, reason: 'missing_blob_token' },
      { status: 201 }
    );
  }

  const pathname = `${BLOB_PREFIX}${review.id}.json`;
  const payload = JSON.stringify(review);

  try {
    const uploaded = await put(pathname, payload, {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: true,
      token,
    });

    return NextResponse.json(
      { review, persistent: true, blobPathname: uploaded.pathname },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        review,
        persistent: false,
        reason: err instanceof Error ? err.message : 'blob_put_failed',
      },
      { status: 201 }
    );
  }
}
