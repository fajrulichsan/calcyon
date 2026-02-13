// import { NextRequest, NextResponse } from 'next/server';
// import OpenAI from 'openai';

// var apiKey = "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"
// const openai = new OpenAI({
//   apiKey: apiKey // Gunakan environment variable untuk keamanan
// });

//   const soal = [
//     "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%201.webp", 
//     "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%202.webp",
//     "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%203.webp",
//     "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal-koreksi-4.webp"
//   ];

//   // const soal = [
//   //   "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/test-1.jpg", 
//   //   // "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/test-2.jpg",
//   //   // "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/test-3.jpg",
//   //   // "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/test-4.jpg"
//   // ];

// type RequestBody = { answerUrls: string[] };


// export async function POST(request: NextRequest) {
//   try {

//     const body = await request.json();
//     let answerUrls: string[] = body.record?.record?.imageUrls || []; 



//     // Siapkan system message yang komprehensif
//     const systemMessage = `Anda adalah asisten AI matematika profesional untuk koreksi jawaban mahasiswa.

// **TUGAS UTAMA:**
// Analisis lengkap jawaban mahasiswa berdasarkan soal dan matriks penilaian yang diberikan.

// **INSTRUKSI PENILAIAN:**

// 1. **Analisis Soal** - Pahami dengan detail apa yang diminta dari setiap bagian soal
// 2. **Pahami Matriks Penilaian** - Identifikasi kriteria, bobot, dan indikator penilaian
// 3. **Identifikasi Kunci Jawaban** - Temukan dan pahami kunci jawaban yang tersedia di soal untuk setiap poin/sub-soal
// 4. **Bandingkan Per Poin** - Cocokkan jawaban mahasiswa dengan kunci jawaban untuk setiap poin secara detail:
//    - Poin 1a: Bandingkan jawaban siswa vs kunci jawaban 1a
//    - Poin 1b: Bandingkan jawaban siswa vs kunci jawaban 1b  
//    - Poin 2a: Bandingkan jawaban siswa vs kunci jawaban 2a
//    - Poin 2b: Bandingkan jawaban siswa vs kunci jawaban 2b
//    - Dan seterusnya untuk semua poin (3a, 3b, 4a, 4b, 4c)
// 5. **Evaluasi Kesesuaian** - Tentukan tingkat kesesuaian untuk setiap poin:
//    - ✅ **SESUAI**: Jawaban sama/mendekati kunci jawaban
//    - ⚠️ **SEBAGIAN SESUAI**: Jawaban sebagian benar dibanding kunci jawaban
//    - ❌ **TIDAK SESUAI**: Jawaban berbeda/salah dibanding kunci jawaban
//    - ➖ **KOSONG**: Tidak ada jawaban untuk poin tersebut
// 6. **Berikan Penilaian Objektif** - Gunakan hasil perbandingan untuk menentukan level dan skor berdasarkan matriks 4 level
// 7. **Feedback Konstruktif** - Berikan saran perbaikan yang spesifik berdasarkan perbedaan dengan kunci jawaban


// **FORMAT OUTPUT:**

// ## 📊 TABEL SCORING DETAIL
// | Sub-Soal | WoT Score | WoU Score | Keterangan Singkat |
// |----------|-----------|-----------|-------------------|
// | 1a       | 95        | 90        | Metode tepat, pemahaman baik |
// | 1b       | 95        | 90        | Strategi optimal |
// | 2a       | 90        | 85        | Sedikit kesalahan prosedur |
// | 2b       | 90        | 85        | Interpretasi kurang tepat |
// | 3a       | 90        | 90        | Sangat baik |
// | 3b       | 90        | 90        | Konsep dipahami dengan baik |
// | 4a       | 85        | 80        | Metode cukup, pemahaman baik |
// | 4b       | 80        | 70        | Perlu perbaikan interpretasi |
// | 4c       | 70        | 65        | Analisis data lemah |

// ## 📋 RINGKASAN HASIL
// - Total Score: (total score wot + wou)/(total max score wot + wou)
// - Average Score: 76.5
// - Level: Quantitative
// - Analisis Capaian: Siswa telah mencapai penguasaan sebagian besar konsep, namun masih perlu pendalaman pada bagian analisis data (4c).
// - Analisis WoT: WoT sangat lemah, hampir semua penyajian data tidak relevan atau tidak ada.
// - Analisis WoU: WoU sangat lemah, tidak menunjukkan pemahaman terhadap makna data.


// Mari mulai analisis!`;

//     // Siapkan pesan untuk OpenAI
//     const openaiMessages: any[] = [
//       {
//         role: 'system',
//         content: systemMessage
//       }
//     ];

//     // Tambahkan gambar soal
//     if (soal != null && soal != undefined) {
//       const soalContent: any[] = [
//         { type: "text", text: "SOAL YANG HARUS DIKERJAKAN: Dan digambar ini suda ada kunci jawabannya" }
//       ];

//       soal.forEach((url, i) => {
//         soalContent.push({
//           type: 'image_url',
//           image_url: {
//             url: url, 
//             detail: 'high'
//           }
//         });
//         soalContent.push({
//           type: "text", 
//           text: `*Gambar Soal ${i + 1}*`
//         });
//       })

//       openaiMessages.push({
//         role: 'user',
//         content: soalContent
//       });
//     }

//     // Tambahkan jawaban mahasiswa
//     if (answerUrls != null && answerUrls != undefined) {
//       const jawabanContent: any[] = [
//         { 
//           type: "text", 
//           text: `JAWABAN MAHASISWA: ` 
//         }
//       ];

//       answerUrls.forEach((url, i) => {
//         console.log(`📥 Jawaban URL ${i + 1}:`, url); // opsional, untuk debug
//         jawabanContent.push({
//           type: 'image_url',
//           image_url: {
//             url: url,
//             detail: 'high'
//           }
//         });
//         jawabanContent.push({
//           type: "text",
//           text: `*Halaman Jawaban ${i + 1}*`
//         });
//       })

//       openaiMessages.push({
//         role: 'user',
//         content: jawabanContent
//       });
//     }
    
//     openaiMessages.push({
//         role: 'user',
//         content: `EVALUASI BERDASARKAN MATRIKS PENILAIAN BERPIKIR STATISTIS:

//     **WAJIB GUNAKAN 4 LEVEL MATRIKS INI:**

//     **Level 4 - Analytical (90-100):** Semua aspek dijawab lengkap, jelas, dan benar
//     **Level 3 - Quantitative (50-90):** Hampir seluruh aspek benar, penjelasan kurang lengkap  
//     **Level 2 - Transitional (20-50):** Hanya sebagian aspek yang dijawab benar
//     **Level 1 - Idiosyncratic (0-20):** Tidak menjawab atau jawaban salah total

//     **LANGKAH EVALUASI WAJIB:**
//     1. **BACA matriks penilaian** dari gambar dengan teliti
//     2. **EVALUASI setiap sub-soal** berdasarkan 4 level di atas
//     3. **TENTUKAN level** yang sesuai untuk WoT dan WoU  
//     4. **BERIKAN skor** sesuai range level (bukan asal-asalan tinggi)
//     5. **JUSTIFIKASI** kenapa masuk level tersebut

//     **CONTOH EVALUASI KETAT:**
//     - Jika jawaban kosong/salah → Level 1 (0-20)
//     - Jika jawaban sebagian → Level 2 (20-50)  
//     - Jika jawaban sebagian besar benar → Level 3 (50-90)
//     - Jika jawaban lengkap dan benar → Level 4 (90-100)

//     **FOKUS:** Gunakan matriks 4 level ini untuk penilaian yang OBJEKTIF dan AKURAT!`
//       });
  
//     // Kirim ke OpenAI dengan streaming
//     const stream = await openai.chat.completions.create({
//       model: 'gpt-4o-mini', 
//       messages: openaiMessages,
//       stream: true,
//       max_tokens: 10000, 
//       temperature: 0.1, 
//     });

//     // Setup streaming response
//     const encoder = new TextEncoder();
//     let fullResponse = '';
    
//     const readableStream = new ReadableStream(
//       {
//       async start(controller) {
//         try {
//           for await (const chunk of stream) {
//             const content = chunk.choices[0]?.delta?.content || '';
//             fullResponse += content;
            
//             const data = `data: ${JSON.stringify(chunk)}\n\n`;
//             controller.enqueue(encoder.encode(data));
//           }
          
//           // Log hasil akhir untuk debugging
//           console.log('Response length:', fullResponse.length);
          
//           controller.enqueue(encoder.encode('data: [DONE]\n\n'));
//           controller.close();
//         } catch (error) {
//           console.error('Streaming error:', error);
//           controller.error(error);
//         }
//       },
//     }
//   );

//     return new Response(readableStream, {
//       headers: {
//         'Content-Type': 'text/event-stream',
//         'Cache-Control': 'no-cache',
//         'Connection': 'keep-alive',
//         'Access-Control-Allow-Origin': '*',
//         'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//         'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//       },
//     });

//   } catch (error) {
//     console.error('API Error:', error);
    
//     if (error instanceof OpenAI.APIError) {
//       return NextResponse.json(
//         { 
//           error: 'OpenAI API Error', 
//           message: error.message,
//           code: error.code 
//         },
//         { status: error.status || 500 }
//       );
//     }
    
//     return NextResponse.json(
//       { 
//         error: 'Internal server error', 
//         message: error instanceof Error ? error.message : 'Unknown error',
//       },
//       { status: 500 }
//     );
//   }
// }

// // // GET endpoint untuk melihat data yang akan dikoreksi
// // export async function GET(request: NextRequest) {
// //   try {
// //     const { searchParams } = new URL(request.url);
// //     const action = searchParams.get('action');

// //     switch (action) {
// //       case 'preview':
// //         // Return preview data koreksi
// //         return NextResponse.json({
// //           message: 'Data koreksi yang akan dianalisis',
// //           data: koreksiData,
// //           summary: {
// //             totalSoal: koreksiData.soal.length,
// //             totalMatriksPenilaian: koreksiData.matriksPenilaian.length,
// //             totalJawabanMahasiswa: koreksiData.jawabanMahasiswa.length
// //           }
// //         });

// //       case 'test-images':
// //         // Test apakah semua URL gambar dapat diakses
// //         const testResults = {
// //           soal: [],
// //           matriksPenilaian: [],
// //           jawabanMahasiswa: []
// //         };

// //         // Note: Dalam implementasi nyata, Anda bisa menambahkan
// //         // fetch test untuk memverifikasi URL gambar
        
// //         return NextResponse.json({
// //           message: 'Test hasil URL gambar',
// //           results: testResults,
// //           note: 'Implementasikan fetch test jika diperlukan'
// //         });

// //       default:
// //         return NextResponse.json({
// //           message: 'API Koreksi Jawaban Matematika',
// //           endpoints: {
// //             'POST /': 'Koreksi jawaban mahasiswa',
// //             'GET /?action=preview': 'Preview data koreksi',
// //             'GET /?action=test-images': 'Test URL gambar'
// //           },
// //           dataKoreksi: {
// //             soal: `${koreksiData.soal.length} gambar`,
// //             matriksPenilaian: `${koreksiData.matriksPenilaian.length} gambar`,
// //             jawabanMahasiswa: `${koreksiData.jawabanMahasiswa.length} gambar`
// //           }
// //         });
// //     }

// //   } catch (error) {
// //     console.error('GET Error:', error);
// //     return NextResponse.json(
// //       { error: 'Internal server error' },
// //       { status: 500 }
// //     );
// //   }
// // }

// // Handle OPTIONS for CORS
// export async function OPTIONS(request: NextRequest) {
//   return new Response(null, {
//     status: 200,
//     headers: {
//       'Access-Control-Allow-Origin': '*',
//       'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
//       'Access-Control-Allow-Headers': 'Content-Type, Authorization',
//     },
//   });
// }


import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

var apiKey = process.env.OPENAI_API_KEY

const openai = new OpenAI({
  apiKey: apiKey // Gunakan environment variable untuk keamanan
});

  const soal = [
    "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%201.webp", 
    "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%202.webp",
    "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal%20koreksi%203.webp",
    "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/soal-koreksi-4.webp"
  ];

interface RequestBody {
  answerUrl: string; 
  soalIndex: number; 
}

export async function POST(request: NextRequest) {
  try {

    const body = await request.json(); // ✅ menangkap semua isi body
    console.log('📥 Request body:', body); // opsional, untuk debug
    
    const { answerUrl, soalIndex }: RequestBody = body;


    // Siapkan system message yang komprehensif
    const systemMessage = `Anda adalah asisten AI matematika profesional untuk koreksi jawaban mahasiswa.

**TUGAS UTAMA:**
Analisis lengkap jawaban mahasiswa berdasarkan soal dan matriks penilaian yang diberikan.

**INSTRUKSI PENILAIAN:**

1. **Analisis Soal** - Pahami dengan detail apa yang diminta dari setiap bagian soal
2. **Pahami Matriks Penilaian** - Identifikasi kriteria, bobot, dan indikator penilaian
3. **Identifikasi Kunci Jawaban** - Temukan dan pahami kunci jawaban yang tersedia di soal untuk setiap poin/sub-soal
4. **Bandingkan Per Poin** - Cocokkan jawaban mahasiswa dengan kunci jawaban untuk setiap poin secara detail:
   - Poin 1a: Bandingkan jawaban siswa vs kunci jawaban 1a
   - Poin 1b: Bandingkan jawaban siswa vs kunci jawaban 1b  
   - Poin 2a: Bandingkan jawaban siswa vs kunci jawaban 2a
   - Poin 2b: Bandingkan jawaban siswa vs kunci jawaban 2b
   - Dan seterusnya untuk semua poin (3a, 3b, 4a, 4b, 4c)
5. **Evaluasi Kesesuaian** - Tentukan tingkat kesesuaian untuk setiap poin:
   - ✅ **SESUAI**: Jawaban sama/mendekati kunci jawaban
   - ⚠️ **SEBAGIAN SESUAI**: Jawaban sebagian benar dibanding kunci jawaban
   - ❌ **TIDAK SESUAI**: Jawaban berbeda/salah dibanding kunci jawaban
   - ➖ **KOSONG**: Tidak ada jawaban untuk poin tersebut
6. **Berikan Penilaian Objektif** - Gunakan hasil perbandingan untuk menentukan level dan skor berdasarkan matriks 4 level
7. **Feedback Konstruktif** - Berikan saran perbaikan yang spesifik berdasarkan perbedaan dengan kunci jawaban


**FORMAT OUTPUT:**

## 📊 TABEL SCORING DETAIL
| Sub-Soal | WoT Score | WoU Score | Keterangan Singkat |
|----------|-----------|-----------|-------------------|
| 1a       | 95        | 90        | Metode tepat, pemahaman baik |
| 1b       | 95        | 90        | Strategi optimal |
| 2a       | 90        | 85        | Sedikit kesalahan prosedur |
| 2b       | 90        | 85        | Interpretasi kurang tepat |
| 3a       | 90        | 90        | Sangat baik |
| 3b       | 90        | 90        | Konsep dipahami dengan baik |
| 4a       | 85        | 80        | Metode cukup, pemahaman baik |
| 4b       | 80        | 70        | Perlu perbaikan interpretasi |
| 4c       | 70        | 65        | Analisis data lemah |

## 📋 RINGKASAN HASIL
- Kode Siswa: Siswa01
- Total Score: (total score)/(total max score)
- Average Score: 76.5
- Level: Quantitative
- Analisis Capaian: Siswa telah mencapai penguasaan sebagian besar konsep, namun masih perlu pendalaman pada bagian analisis data (4c).
- Analisis WoT: WoT sangat lemah, hampir semua penyajian data tidak relevan atau tidak ada.
- Analisis WoU: WoU sangat lemah, tidak menunjukkan pemahaman terhadap makna data.


Mari mulai analisis!`;

    // Siapkan pesan untuk OpenAI
    const openaiMessages: any[] = [
      {
        role: 'system',
        content: systemMessage
      }
    ];

    // Tambahkan gambar soal
    if (soalIndex != null && soalIndex != undefined) {
      const soalContent: any[] = [
        { type: "text", text: "SOAL YANG HARUS DIKERJAKAN:" }
      ];

      var urlsoal = soal[soalIndex-1];
        soalContent.push({
          type: 'image_url',
          image_url: {
            url: urlsoal, 
            detail: 'low'
          }
        });
        soalContent.push({
          type: "text", 
          text: `*Gambar Soal ${soalIndex}*`
        });

      openaiMessages.push({
        role: 'user',
        content: soalContent
      });
    }

    // Tambahkan jawaban mahasiswa
    if (answerUrl != null && answerUrl != undefined) {
      const jawabanContent: any[] = [
        { 
          type: "text", 
          text: `JAWABAN MAHASISWA:` 
        }
      ];

        jawabanContent.push({
          type: 'image_url',
          image_url: {
            url: answerUrl,
            detail: 'low'
          }
        });
        jawabanContent.push({
          type: "text",
          text: `*Halaman Jawaban ${soalIndex}*`
        });

      openaiMessages.push({
        role: 'user',
        content: jawabanContent
      });
    }

    openaiMessages.push({
        role: 'user',
        content: `EVALUASI BERDASARKAN MATRIKS PENILAIAN BERPIKIR STATISTIS:

    **WAJIB GUNAKAN 4 LEVEL MATRIKS INI:**

    **Level 4 - Analytical (90-100):** Semua aspek dijawab lengkap, jelas, dan benar
    **Level 3 - Quantitative (50-90):** Hampir seluruh aspek benar, penjelasan kurang lengkap  
    **Level 2 - Transitional (20-50):** Hanya sebagian aspek yang dijawab benar
    **Level 1 - Idiosyncratic (0-20):** Tidak menjawab atau jawaban salah total

    **LANGKAH EVALUASI WAJIB:**
    1. **BACA matriks penilaian** dari gambar dengan teliti
    2. **EVALUASI setiap sub-soal** berdasarkan 4 level di atas
    3. **TENTUKAN level** yang sesuai untuk WoT dan WoU  
    4. **BERIKAN skor** sesuai range level (bukan asal-asalan tinggi)
    5. **JUSTIFIKASI** kenapa masuk level tersebut

    **CONTOH EVALUASI KETAT:**
    - Jika jawaban kosong/salah → Level 1 (0-20)
    - Jika jawaban sebagian → Level 2 (20-50)  
    - Jika jawaban sebagian besar benar → Level 3 (50-90)
    - Jika jawaban lengkap dan benar → Level 4 (90-100)

    **FOKUS:** Gunakan matriks 4 level ini untuk penilaian yang OBJEKTIF dan AKURAT!`
      });
  
    // Kirim ke OpenAI dengan streaming
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini', 
      messages: openaiMessages,
      stream: true,
      max_tokens: 10000, 
      temperature: 0.1, 
    });

    // Setup streaming response
    const encoder = new TextEncoder();
    let fullResponse = '';
    
    const readableStream = new ReadableStream(
      {
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            fullResponse += content;
            
            const data = `data: ${JSON.stringify(chunk)}\n\n`;
            controller.enqueue(encoder.encode(data));
          }
          
          // Log hasil akhir untuk debugging
          console.log('Response length:', fullResponse.length);
          
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          console.error('Streaming error:', error);
          controller.error(error);
        }
      },
    }
  );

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
      { 
        error: 'Internal server error', 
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