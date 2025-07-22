// import OpenAI from 'openai';

// const openai = new OpenAI({
//     apiKey: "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",
// });

// export default async function handler(req, res) {
//   console.log('Received request:', req.method, req.body);
//   if (req.method !== 'POST') {
//     return res.status(405).json({ error: 'Method not allowed' });
//   }

//   const { image, mimeType } = req.body;

//   if (!image) {
//     return res.status(400).json({ error: 'Image data is required' });
//   }

//   try {
//     const completion = await openai.chat.completions.create({
//       model: 'gpt-4o',
//       messages: [
//         {
//           role: 'user',
//           content: [
//             {
//               type: 'text',
//               text: 'Tolong baca dan transkripsi semua tulisan tangan dalam gambar ini. Berikan hasil dalam bahasa Indonesia yang mudah dibaca dan bisa diedit. Jika ada kata yang tidak jelas, berikan yang paling mendekati. Pertahankan struktur dan format tulisan asli sebisa mungkin.'
//             },
//             {
//               type: 'image_url',
//               image_url: {
//                 url: `data:${mimeType || 'image/jpeg'};base64,${image}`
//               }
//             }
//           ]
//         }
//       ],
//       max_tokens: 1500
//     });

//     console.log('OpenAI response:', completion);

//     const extractedText = completion.choices[0].message.content;
//     res.status(200).json({ text: extractedText });

//   } catch (error) {
//     console.error('Conversion error:', error);
    
//     if (error.message.includes('API key') || error.message.includes('Unauthorized')) {
//       res.status(401).json({ error: 'API key tidak valid. Periksa konfigurasi OpenAI API key.' });
//     } else if (error.message.includes('quota') || error.message.includes('rate_limit')) {
//       res.status(429).json({ error: 'Quota API habis. Silakan coba lagi nanti.' });
//     } else if (error.message.includes('invalid_request_error')) {
//       res.status(400).json({ error: 'Request tidak valid. Periksa format gambar atau data input.' });
//     } else {
//       res.status(500).json({ error: 'Gagal memproses gambar. Silakan coba lagi.' });
//     }
//   }
// }

import OpenAI from 'openai';
import { NextResponse } from 'next/server';

// Initialize OpenAI with API key from environment variables
var apiKey = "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"
const openai = new OpenAI({
  apiKey: apiKey
 });

export async function POST(request) {
  try {
    console.log('Received POST request to /api/convert');
    
    // Parse the request body
    const body = await request.json();
    const { image, mimeType } = body;

    // Validate input
    if (!image) {
      return NextResponse.json(
        { error: 'Image data is required' },
        { status: 400 }
      );
    }

    // Validate API key
    if (!apiKey) {
      console.error('OpenAI API key not found in environment variables');
      return NextResponse.json(
        { error: 'Server configuration error. API key not configured.' },
        { status: 500 }
      );
    }

    console.log('Sending request to OpenAI...');
    
    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Tolong baca dan transkripsi semua tulisan tangan dalam gambar ini. Berikan hasil dalam bahasa Indonesia yang mudah dibaca dan bisa diedit. Jika ada kata yang tidak jelas, berikan yang paling mendekati. Pertahankan struktur dan format tulisan asli sebisa mungkin.'
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType || 'image/jpeg'};base64,${image}`
              }
            }
          ]
        }
      ],
      max_tokens: 1500,
      temperature: 0.1 // Lower temperature for more consistent results
    });

    console.log('OpenAI response received successfully');

    const extractedText = completion.choices[0].message.content;
    
    return NextResponse.json({ 
      text: extractedText,
      success: true 
    });

  } catch (error) {
    console.error('API Error:', error);
    
    // Handle different types of errors
    if (error.code === 'invalid_api_key' || error.message.includes('API key')) {
      return NextResponse.json(
        { error: 'API key tidak valid. Periksa konfigurasi OpenAI API key.' },
        { status: 401 }
      );
    } 
    
    if (error.code === 'rate_limit_exceeded' || error.message.includes('quota')) {
      return NextResponse.json(
        { error: 'Quota API habis atau rate limit terlampaui. Silakan coba lagi nanti.' },
        { status: 429 }
      );
    }
    
    if (error.code === 'invalid_request_error') {
      return NextResponse.json(
        { error: 'Request tidak valid. Periksa format gambar atau ukuran file.' },
        { status: 400 }
      );
    }
    
    // Generic server error
    return NextResponse.json(
      { error: 'Gagal memproses gambar. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method GET not supported on this endpoint' },
    { status: 405 }
  );
}