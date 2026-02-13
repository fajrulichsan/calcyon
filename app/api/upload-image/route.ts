// app/api/upload-image/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { uploadToS3 } from '@/lib/s3Uploader';

export async function POST(req: NextRequest) {
  try {
    const { base64, contentType } = await req.json();

    if (!base64 || !contentType) {
      console.error('Missing required fields:', { hasBase64: !!base64, hasContentType: !!contentType });
      return NextResponse.json({ error: 'Missing base64 or contentType' }, { status: 400 });
    }

    console.log('Uploading image to S3, contentType:', contentType);
    const url = await uploadToS3(base64, contentType);
    console.log('Upload successful, URL:', url);

    return NextResponse.json({ url }, { status: 200 });
  } catch (error: any) {
    console.error('Upload error details:', {
      message: error?.message,
      code: error?.code,
      statusCode: error?.statusCode,
      stack: error?.stack
    });
    return NextResponse.json({
      error: 'Upload failed',
      details: error?.message || 'Unknown error'
    }, { status: 500 });
  }
}
