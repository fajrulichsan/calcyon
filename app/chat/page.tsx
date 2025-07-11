// // app/page.tsx
// 'use client';

// import { useState, useRef, useEffect } from 'react';
// import { Send, Bot, User } from 'lucide-react';

// interface Message {
//   id: string;
//   role: 'user' | 'assistant';
//   content: string;
//   timestamp: Date;
// }

// export default function ChatPage() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const textareaRef = useRef<HTMLTextAreaElement>(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!input.trim() || isLoading) return;

//     const userMessage: Message = {
//       id: Date.now().toString(),
//       role: 'user',
//       content: input,
//       timestamp: new Date(),
//     };

//     setMessages(prev => [...prev, userMessage]);
//     setInput('');
//     setIsLoading(true);

//     // Create assistant message placeholder
//     const assistantMessage: Message = {
//       id: (Date.now() + 1).toString(),
//       role: 'assistant',
//       content: '',
//       timestamp: new Date(),
//     };

//     setMessages(prev => [...prev, assistantMessage]);

//     try {
//       const response = await fetch('/api/chat', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           messages: [...messages, userMessage].map(msg => ({
//             role: msg.role,
//             content: msg.content
//           }))
//         }),
//       });

//       if (!response.ok) {
//         throw new Error('Failed to get response');
//       }

//       const reader = response.body?.getReader();
//       const decoder = new TextDecoder();

//       if (reader) {
//         let content = '';
        
//         while (true) {
//           const { done, value } = await reader.read();
//           if (done) break;
          
//           const chunk = decoder.decode(value);
//           const lines = chunk.split('\n');
          
//           for (const line of lines) {
//             if (line.startsWith('data: ')) {
//               const data = line.slice(6);
//               if (data === '[DONE]') break;
              
//               try {
//                 const parsed = JSON.parse(data);
//                 const delta = parsed.choices[0]?.delta?.content || '';
//                 content += delta;
                
//                 // Update the assistant message
//                 setMessages(prev => 
//                   prev.map(msg => 
//                     msg.id === assistantMessage.id 
//                       ? { ...msg, content }
//                       : msg
//                   )
//                 );
//               } catch (error) {
//                 console.error('Error parsing JSON:', error);
//               }
//             }
//           }
//         }
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       setMessages(prev => 
//         prev.map(msg => 
//           msg.id === assistantMessage.id 
//             ? { ...msg, content: 'Maaf, terjadi kesalahan. Silakan coba lagi.' }
//             : msg
//         )
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSubmit(e);
//     }
//   };

//   const formatContent = (content: string) => {
//     // Simple markdown-like formatting for math and text
//     return content
//       .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
//       .replace(/\*(.*?)\*/g, '<em>$1</em>')
//       .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
//       .replace(/\$\$(.*?)\$\$/g, '<div class="math-block bg-gray-50 p-2 rounded my-2 font-mono text-center">$1</div>')
//       .replace(/\$(.*?)\$/g, '<span class="math-inline font-mono bg-gray-50 px-1 rounded">$1</span>');
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white border-b border-gray-200 px-4 py-3">
//         <div className="max-w-4xl mx-auto">
//           <h1 className="text-xl font-semibold text-gray-800">ChatGPT Clone</h1>
//         </div>
//       </header>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto">
//         <div className="max-w-4xl mx-auto px-4 py-4">
//           {messages.length === 0 ? (
//             <div className="text-center text-gray-500 mt-20">
//               <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
//               <p className="text-lg">Mulai percakapan dengan AI</p>
//               <p className="text-sm mt-2">Tanya apa saja - matematika, persamaan, atau pertanyaan umum</p>
//             </div>
//           ) : (
//             messages.map((message) => (
//               <div key={message.id} className={`mb-6 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
//                 <div className={`inline-flex items-start max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
//                   <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
//                     message.role === 'user' 
//                       ? 'bg-blue-500 text-white ml-3' 
//                       : 'bg-green-500 text-white mr-3'
//                   }`}>
//                     {message.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
//                   </div>
//                   <div className={`rounded-lg px-4 py-2 ${
//                     message.role === 'user' 
//                       ? 'bg-blue-500 text-white' 
//                       : 'bg-white text-gray-800 border border-gray-200'
//                   }`}>
//                     <div 
//                       className="whitespace-pre-wrap"
//                       dangerouslySetInnerHTML={{ 
//                         __html: formatContent(message.content || (isLoading && message.role === 'assistant' ? 'Mengetik...' : ''))
//                       }}
//                     />
//                   </div>
//                 </div>
//                 <div className={`text-xs text-gray-500 mt-1 ${message.role === 'user' ? 'text-right mr-11' : 'text-left ml-11'}`}>
//                   {message.timestamp.toLocaleTimeString()}
//                 </div>
//               </div>
//             ))
//           )}
//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {/* Input */}
//       <div className="border-t border-gray-200 bg-white">
//         <div className="max-w-4xl mx-auto px-4 py-4">
//           <form onSubmit={handleSubmit} className="flex items-end space-x-2">
//             <div className="flex-1 relative">
//               <textarea
//                 ref={textareaRef}
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Ketik pesan Anda di sini... (gunakan $...$ untuk math inline, $$...$$ untuk math block)"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none max-h-32"
//                 rows={1}
//                 disabled={isLoading}
//               />
//             </div>
//             <button
//               type="submit"
//               disabled={!input.trim() || isLoading}
//               className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               <Send className="w-5 h-5" />
//             </button>
//           </form>
//           <div className="text-xs text-gray-500 mt-2 text-center">
//             Tekan Enter untuk kirim, Shift+Enter untuk baris baru
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { log } from 'console';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Assistant placeholder
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      });

      console.log('Response status:', response);

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let content = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') break;

              try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content || '';
                content += delta;

                setMessages(prev =>
                  prev.map(msg =>
                    msg.id === assistantMessage.id
                      ? { ...msg, content }
                      : msg
                  )
                );
              } catch (error) {
                console.error('Error parsing JSON:', error);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: 'Maaf, terjadi kesalahan. Silakan coba lagi.' }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Fungsi untuk render markdown + latex + code
  const renderMessageContent = (content: string) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={{
        code({node, inline, className, children, ...props}) {
          const match = /language-(\w+)/.exec(className || '');
          return !inline ? (
            <SyntaxHighlighter
              style={vscDarkPlus}
              language={match?.[1] || ''}
              PreTag="div"
              customStyle={{ borderRadius: 8, fontSize: 14, margin: 0 }}
              {...props}
            >{String(children).replace(/\n$/, '')}</SyntaxHighlighter>
          ) : (
            <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono" {...props}>{children}</code>
          );
        }
      }}
    //   className="prose prose-sm max-w-none"
    >
      {content}
    </ReactMarkdown>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-semibold text-gray-800">Calcyon GPT</h1>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg">Mulai percakapan dengan AI</p>
              <p className="text-sm mt-2">Tanya apa saja - matematika, coding, atau pertanyaan umum</p>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`mb-6 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`inline-flex items-start max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === 'user' 
                      ? 'bg-blue-500 text-white ml-3' 
                      : 'bg-green-500 text-white mr-3'
                  }`}>
                    {message.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`rounded-lg px-4 py-2 ${
                    message.role === 'user' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-white text-gray-800 border border-gray-200'
                  }`}>
                    <div className="whitespace-pre-wrap">
                      {renderMessageContent(message.content || (isLoading && message.role === 'assistant' ? 'Mengetik...' : ''))}
                    </div>
                  </div>
                </div>
                <div className={`text-xs text-gray-500 mt-1 ${message.role === 'user' ? 'text-right mr-11' : 'text-left ml-11'}`}>
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSubmit} className="flex items-end space-x-2">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ketik pesan Anda di sini..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none max-h-32"
                rows={1}
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <div className="text-xs text-gray-500 mt-2 text-center">
            Tekan Enter untuk kirim, Shift+Enter untuk baris baru
          </div>
        </div>
      </div>
    </div>
  );
}

