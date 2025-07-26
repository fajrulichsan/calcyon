import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
});

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Atau gpt-4 jika Anda punya akses
      // model: 'gpt-4o-mini', // Atau gpt-4 jika Anda punya akses
      messages: [
        {
            role: 'system',
            content: `
          Anda adalah asisten AI matematika. 
          - Gunakan **format markdown** untuk semua penjelasan (list, bold, italic, code, dsb).
          - Jika ada persamaan matematika, tuliskan dalam format **LaTeX** diapit tanda dolar ($...$ untuk inline, $$...$$ untuk block).
          - Jika memberi contoh kode, gunakan code block markdown (\`\`\`bahasa ... \`\`\`).
          - Jangan gunakan format lain seperti kurung siku [ ... ] untuk rumus.
          - Jawaban harus mudah diproses oleh aplikasi React dengan \`react-markdown\`, \`remark-math\`, dan \`rehype-katex\`.
          `
          },
        ...messages
      ],
      stream: true,
      max_tokens: 1000,
      temperature: 0.7,
    });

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
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}