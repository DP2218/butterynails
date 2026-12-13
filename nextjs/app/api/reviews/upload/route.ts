import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';

function getBlobToken(): string | undefined {
  const raw =
    process.env.BLOB_READ_WRITE_TOKEN ||
    Object.entries(process.env).find(
      ([key, val]) => key.endsWith('_READ_WRITE_TOKEN') && Boolean(val)
    )?.[1];
  return raw ? raw.trim().replace(/^["']|["']$/g, '') : undefined;
}

export async function POST(request: Request) {
  let body: { image?: string };
  try {
    body = (await request.json()) as { image?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const image = String(body.image ?? '').trim();
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(image);
  if (!match || !match[1] || !match[2]) {
    return NextResponse.json({ error: 'Valid image required' }, { status: 400 });
  }

  const token = getBlobToken();
  if (!token) {
    return NextResponse.json({ uploaded: false, reason: 'missing_blob_token' });
  }

  try {
    const buffer = Buffer.from(match[2], 'base64');
    const ext = match[1].includes('png') ? 'png' : 'jpg';
    const pathname = `review-uploads/photo-${Date.now()}.${ext}`;
    const uploaded = await put(pathname, buffer, {
      access: 'private',
      contentType: match[1],
      addRandomSuffix: true,
      token,
    });

    return NextResponse.json({
      uploaded: true,
      pathname: uploaded.pathname,
    });
  } catch (err) {
    return NextResponse.json({
      uploaded: false,
      reason: err instanceof Error ? err.message : 'upload_failed',
    });
  }
}
