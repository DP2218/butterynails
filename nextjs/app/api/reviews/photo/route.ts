import { type NextRequest, NextResponse } from 'next/server';
import { get } from '@vercel/blob';

function getBlobToken(): string | undefined {
  const raw =
    process.env.BLOB_READ_WRITE_TOKEN ||
    Object.entries(process.env).find(
      ([key, val]) => key.endsWith('_READ_WRITE_TOKEN') && Boolean(val)
    )?.[1];
  return raw ? raw.trim().replace(/^["']|["']$/g, '') : undefined;
}

export async function GET(request: NextRequest) {
  const pathname = request.nextUrl.searchParams.get('pathname');
  if (
    !pathname ||
    (!pathname.startsWith('reviews/') && !pathname.startsWith('review-uploads/')) ||
    pathname.includes('..')
  ) {
    return NextResponse.json({ error: 'Invalid pathname' }, { status: 400 });
  }

  const token = getBlobToken();
  if (!token) {
    return new NextResponse('Storage not configured', { status: 404 });
  }

  try {
    const result = await get(pathname, { access: 'private', token });
    if (result?.statusCode !== 200 || !result.stream) {
      return new NextResponse('Not found', { status: 404 });
    }

    if (pathname.startsWith('review-uploads/')) {
      return new NextResponse(result.stream, {
        headers: {
          'Content-Type': result.blob.contentType || 'image/jpeg',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    const review = (await new Response(result.stream).json()) as { image?: string };
    const image = review.image ?? '';
    const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(image);
    if (!match || !match[1] || !match[2]) {
      return new NextResponse('No uploaded photo', { status: 404 });
    }

    const buffer = Buffer.from(match[2], 'base64');
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': match[1],
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new NextResponse('Not found', { status: 404 });
  }
}
