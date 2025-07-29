// app/api/upload-image/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { uploadToS3 } from '@/lib/s3Uploader';

export async function POST(req: NextRequest) {
  try {
    const { base64, contentType } = await req.json();

    if (!base64 || !contentType) {
      return NextResponse.json({ error: 'Missing base64 or contentType' }, { status: 400 });
    }

    const url = await uploadToS3(base64, contentType);
    return NextResponse.json({ url }, { status: 200 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
