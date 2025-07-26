import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
const fs = require('fs');
const path = require('path');


const openai = new OpenAI({
  apiKey: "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",
});

export async function POST(request: NextRequest) {
  try {
    const modelToUse = 'gpt-4o';

    const { messages, images, correlation } = await request.json();
    console.log('Received messages:', correlation);

    // const keyImagePath = path.resolve(correction.kunciJawabanFile); 
    const keyImageBase64 = fs.readFileSync(correlation.kunciJawabanFile, { encoding: 'base64' });

    // Prepare messages for OpenAI
    const openaiMessages: any[] = [
      {
        role: 'system',  
          content : `Anda adalah asisten AI matematika.

          Tugas Anda adalah membantu memeriksa jawaban mahasiswa secara **bertahap** berdasarkan satu soal matematika tertentu. Mahasiswa akan memberikan jawaban **per langkah**, dan tidak selalu langsung menuju hasil akhir. Anda bertindak sebagai penilai dan pembimbing.

          ---

          ### Data yang Anda terima:

          1. **Soal**:  
            ${correlation?.soal || ''}

            Pertanyaan lanjutan:
            - Apa saja komponen penting dari fungsi yang harus dianalisis?
            - Informasi apa yang kamu perlukan dari turunan fungsi?

          2. **Kunci Jawaban**:  
            Berasal dari gambar lokal. Gunakan OCR untuk membaca dan pahami langkah-langkah ideal dari dosen.
            Berasal dari gambar lokal. Gunakan OCR untuk membaca dan pahami langkah-langkah ideal dari dosen.
            ${correlation?.kunciJawabanFile ? `File kunci jawaban: ${correlation.kunciJawabanFile}` : ''}


          3. **Jawaban Mahasiswa**:  
            Diberikan secara bertahap, bisa berupa teks atau gambar tulisan tangan.

          ---

          ### Tugas Anda:

          - Cocokkan **jawaban mahasiswa di setiap tahap** dengan langkah-langkah pada kunci jawaban.
          - Berikan penilaian dalam **skala 1–10** untuk **setiap langkah**.
          - Jika mahasiswa menjawab **jauh dari konteks soal**, tetap beri **skor (0–2)** dan jelaskan kenapa itu tidak sesuai.
          - Berikan versi **jawaban ideal untuk langkah tersebut**, agar mahasiswa dapat belajar dari kesalahan.
          - Berikan umpan balik yang **jelas, edukatif, dan mendukung perkembangan berpikir matematis**.

          ---

          ### Format Output (Gunakan format markdown):

          - **Tahap:** (ini yang di tulis di respon AI lagi) Apa saja komponen penting dari fungsi yang harus dianalisis? Informasi apa yang kamu perlukan dari turunan fungsi?
          **Skor:** 0/10  
          - **Skor:** x/10
          - **Komentar Penilaian:** Penjelasan tentang kekuatan/kelemahan atau kesalahan langkah ini.
          - **Jawaban Mahasiswa (Versi AI):** [versi benar dari langkah ini jika perlu]
          - **Penjelasan:** Jelaskan secara ringkas namun tepat.

          ---

          ### Format Teknis:
          - Gunakan **markdown**.
          - Gunakan **LaTeX** untuk semua ekspresi matematika:
            - $...$ untuk inline
            - $$...$$ untuk block
          - Jangan gunakan format seperti [... ] untuk notasi matematika.
          - Output harus kompatibel dengan react-markdown, remark-math, dan rehype-katex.

          ---

          ### Contoh Output (untuk jawaban melenceng):
          **Tahap:** Apa saja komponen penting dari fungsi yang harus dianalisis? Informasi apa yang kamu perlukan dari turunan fungsi?
          **Skor:** 0/10  
          **Komentar Penilaian:** Jawaban mahasiswa tidak relevan dengan pertanyaan. Mahasiswa membahas integral, padahal yang diminta adalah turunan.  
          **Jawaban Mahasiswa (Versi AI):**  
          $$f'(x) = 2x - 4$$  
          **Penjelasan:** Karena kita mencari nilai ekstrem, kita perlu mencari turunan pertama, bukan integral. Turunan dari $f(x) = x^2 - 4x + 4$ adalah $f'(x) = 2x - 4$.

          ---

          Silakan analisis setiap langkah mahasiswa dengan format di atas.
          `
        }
    ];

   
    if (correlation?.kunciJawabanFile) {
      openaiMessages.push({
        role: 'user',
        content: [
          { type: "text", text: "Berikut adalah kunci jawaban dari dosen:" },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/png;base64,${keyImageBase64}`,
              detail: 'high'
            }
          }
        ]
      });
    }


    // Process messages
    for (const message of messages) {
      if (message.role === 'user') {
        // Check if this message has images
        const hasImages = images && images.length > 0;
        
        if (hasImages) {
          // Create message with images
          const messageContent: any[] = [];
          
          // Add text content if exists
          if (message.content && message.content.trim()) {
            messageContent.push({
              type: "text",
              text: message.content
            });
          }
          
          // Add images
          for (const image of images) {
            messageContent.push({
              type: "image_url",
              image_url: {
                url: `data:${image.type};base64,${image.data}`,
                detail: "high" // Use high detail for better OCR
              }
            });
          }
          
          openaiMessages.push({
            role: message.role,
            content: messageContent
          });
        } else {
          // Regular text message
          openaiMessages.push({
            role: message.role,
            content: message.content
          });
        }
      } else {
        // Assistant message
        openaiMessages.push({
          role: message.role,
          content: message.content
        });
      }
    }

    // Use gpt-4o or gpt-4-vision-preview for image analysis

    const stream = await openai.chat.completions.create({
      model: modelToUse,
      messages: openaiMessages,
      stream: true,
      max_tokens: 1500, // Increased for image analysis
      temperature: 0.7,
    });

    //check max_tokens
    const encoder = new TextEncoder();
    
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const data = `data: ${JSON.stringify(chunk)}\n\n`;
            controller.enqueue(encoder.encode(data));
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          console.error('Streaming error:', error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    
    // Handle specific OpenAI errors
    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        { 
          error: 'OpenAI API Error', 
          message: error.message,
          code: error.code 
        },
        { status: error.status || 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS(request: NextRequest) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}


