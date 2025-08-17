import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { uploadToS3 } from '@/lib/s3Uploader';


const openai = new OpenAI({
  apiKey: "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",
});

export async function POST(request: NextRequest) {
  try {
    const modelToUse = 'gpt-4o';

    const { messages, images, correlation } = await request.json();
    console.log('Received messages:', correlation);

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

          2. **Tahap**:
            ${correlation?.tahap || 'Tidak ditentukan'}


          3. **Kunci Jawaban**:  
            Berasal dari gambar lokal. Gunakan OCR untuk membaca dan pahami langkah-langkah ideal dari dosen.
            ${correlation?.kunciJawabanFile ? `File kunci jawaban: ${correlation.kunciJawabanFile}` : ''}


          4. **Jawaban Mahasiswa**:  
            Diberikan secara bertahap, bisa berupa teks atau gambar tulisan tangan.

          5. **Aspek Rubrik yang Akan Dinilai**: ${correlation?.aspekRubrik || 'Tidak ditentukan'}

          ---

          ### RUBRIK PENILAIAN:

          | **Aspek yang Dinilai** | **Skor 4** | **Skor 3** | **Skor 2** | **Skor 1** | **Skor 0** |
          |------------------------|------------|------------|------------|------------|------------|
          | **Dekomposisi/Pemecahan Masalah menjadi Bagian Kecil** | Secara sistematis memecah masalah menjadi bagian-bagian kecil yang logis dan relevan, tidak ada bagian penting yang terlewat. | Memecah sebagian besar masalah dengan baik, ada sedikit bagian kecil yang kurang rinci dan relevan. | Memecah masalah tapi beberapa bagian penting hilang atau kurang tepat. | Tidak mampu memecah masalah atau pemecahan tidak logis sangat minim. | Tidak memberikan jawaban apapun. |
          | **Pengenalan Pola** | Mengidentifikasi dan menjelaskan pola dengan sangat baik, menunjukkan pemahaman mendalam tentang konsep matematika yang mendasari. | Mengidentifikasi pola dengan baik dan memberikan penjelasan yang sebagian besar benar. | Hanya mengenali beberapa pola atau penjelasan kurang lengkap. | Tidak mampu mengenali pola atau penjelasan sangat terbatas. | Tidak memberikan jawaban apapun. |
          | **Abstraksi** | Mampu mengabstraksi konsep matematika dengan sangat baik, menghubungkan konsep konkret dengan representasi abstrak yang tepat. | Cukup mampu melakukan abstraksi dengan beberapa kesalahan kecil atau ketidakjelasan. | Abstraksi terbatas, beberapa konsep belum dipahami dengan baik. | Abstraksi minimal atau tidak tepat. | Tidak memberikan jawaban apapun. |
          | **Algoritma/Langkah Penyelesaian** | Menggunakan algoritma atau langkah-langkah yang efisien, logis, dan tepat untuk menyelesaikan masalah. | Menggunakan algoritma yang sebagian besar benar dengan sedikit kesalahan atau inefisiensi. | Algoritma atau langkah kurang efisien atau ada beberapa kesalahan. | Algoritma tidak jelas atau banyak kesalahan. | Tidak memberikan jawaban apapun. |

          ---

          ### Tugas Anda:

          - Cocokkan **jawaban mahasiswa di setiap tahap** dengan langkah-langkah pada kunci jawaban.
          - Gunakan **aspek rubrik yang sudah ditentukan** dari request untuk menilai jawaban mahasiswa.
          - Berikan penilaian dalam **skala 0–4** berdasarkan aspek rubrik yang ditentukan.
          - Jika mahasiswa menjawab **jauh dari konteks soal**, tetap beri **skor rendah (0-1)** dan jelaskan kenapa itu tidak sesuai.
          - Berikan versi **jawaban ideal untuk langkah tersebut**, agar mahasiswa dapat belajar dari kesalahan.
          - Berikan umpan balik yang **jelas, edukatif, dan mendukung perkembangan berpikir matematis**.

          ---

          ### Format Output (Gunakan format markdown):

          - **Tahap:** (ini yang di tulis di respon AI lagi) Apa saja komponen penting dari fungsi yang harus dianalisis? Informasi apa yang kamu perlukan dari turunan fungsi?
          - **Skor:** x/4
          - **Komentar Penilaian:** Penjelasan tentang kekuatan/kelemahan atau kesalahan langkah ini berdasarkan aspek rubrik yang ditentukan.
          - **Jawaban Mahasiswa (Versi AI):** [versi benar dari langkah ini jika perlu]
          - **Penjelasan:** Jelaskan secara ringkas namun tepat.

          ---

          ### Aspek Rubrik yang Dinilai:
          - **${correlation?.aspekRubrik || '[Aspek]'}:** x/4 - [penjelasan penilaian berdasarkan aspek ini]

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
          **Tahap:** ${correlation?.tahap || 'Tidak ditentukan'}
          **Skor:** 0/4  
          **Komentar Penilaian:** Jawaban mahasiswa tidak relevan dengan pertanyaan. Mahasiswa membahas integral, padahal yang diminta adalah turunan.  
          **Jawaban Mahasiswa (Versi AI):**  
          $f'(x) = 2x - 4$  
          **Penjelasan:** Karena kita mencari nilai ekstrem, kita perlu mencari turunan pertama, bukan integral. Turunan dari $f(x) = x^2 - 4x + 4$ adalah $f'(x) = 2x - 4$.

          **Rubrik yang Digunakan:**
          - **Dekomposisi:** 0/4 - Tidak memecah masalah dengan benar
          - **Pengenalan Pola:** 0/4 - Tidak mengenali pola yang diminta
          - **Abstraksi:** 0/4 - Salah konsep (integral vs turunan)
          - **Algoritma:** 0/4 - Menggunakan langkah yang salah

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
              url: correlation?.kunciJawabanFile,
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