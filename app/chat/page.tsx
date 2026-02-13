'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Home } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  useAuth(); // Protect this page - redirect to login if not authenticated
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollTopRef = useRef(0);
  const isStreamingRef = useRef(false);

  // Fungsi untuk scroll ke bawah
  const scrollToBottom = useCallback(() => {
    if (!isUserScrollingRef.current && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Deteksi scroll manual user
  const handleScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;

    // Jika user scroll ke atas, set flag
    if (scrollTop < lastScrollTopRef.current && !isAtBottom) {
      isUserScrollingRef.current = true;
    }

    lastScrollTopRef.current = scrollTop;

    // Reset auto-scroll jika user sudah di bottom
    if (isAtBottom && isUserScrollingRef.current) {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        isUserScrollingRef.current = false;
      }, 1000);
    }
  }, []);

  // Setup scroll listener
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [handleScroll]);

  // Auto-scroll hanya untuk pesan baru (bukan saat streaming)
  useEffect(() => {
    if (!isStreamingRef.current) {
      setTimeout(() => scrollToBottom(), 50);
    }
  }, [messages, scrollToBottom]);

  // Scroll khusus untuk streaming (lebih jarang)
  useEffect(() => {
    if (isStreamingRef.current && streamingContent && !isUserScrollingRef.current) {
      // Hanya scroll setiap 200ms untuk mengurangi jank
      const scrollInterval = setInterval(() => {
        if (messagesEndRef.current && !isUserScrollingRef.current) {
          messagesEndRef.current.scrollIntoView({ behavior: 'auto' });
        }
      }, 200);

      return () => clearInterval(scrollInterval);
    }
  }, [streamingContent]);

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
    isUserScrollingRef.current = false; // Reset untuk pesan baru
    
    // Assistant placeholder
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setStreamingMessageId(assistantMessage.id);
    setStreamingContent('');
    isStreamingRef.current = true;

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
        let accumulatedContent = '';
        let chunkCount = 0;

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
                accumulatedContent += delta;
                chunkCount++;
                
                // Batasi update frequency untuk mengurangi re-render
                if (chunkCount % 3 === 0 || delta.length > 10) {
                  setStreamingContent(accumulatedContent);
                }
              } catch (error) {
                console.error('Error parsing JSON:', error);
              }
            }
          }
        }

        // Final update
        setStreamingContent(accumulatedContent);

        // Setelah streaming selesai, update message final
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessage.id
              ? { ...msg, content: accumulatedContent }
              : msg
          )
        );
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = 'Maaf, terjadi kesalahan. Silakan coba lagi.';
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: errorMessage }
            : msg
        )
      );
      setStreamingContent(errorMessage);
    } finally {
      isStreamingRef.current = false;
      setIsLoading(false);
      setStreamingMessageId(null);
      setStreamingContent('');
      
      // Final scroll setelah streaming selesai
      setTimeout(() => {
        if (!isUserScrollingRef.current) {
          scrollToBottom();
        }
      }, 100);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const renderMessageContent = (content: string, isStreaming = false) => (
    <div className="message-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          code(props) {
            const { className, children } = props as { className?: string; children: React.ReactNode };
            const match = /language-(\w+)/.exec(className || '');
            if (match) {
              return (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ borderRadius: 8, fontSize: 14, margin: 0 }}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              );
            }
            return (
              <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
      {isStreaming && (
        <span className="typing-cursor">|</span>
      )}
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <style jsx>{`
        .typing-cursor {
          display: inline-block;
          animation: blink 1s infinite;
          font-weight: bold;
          margin-left: 2px;
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .message-content {
          min-height: 1.5rem;
        }
        
        .scroll-container {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Messages */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto scroll-container mt-20"
      >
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
                <div className={`inline-flex items-start max-w-[95%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full items-center justify-center hidden sm:flex ${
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
                      {message.role === 'assistant' && streamingMessageId === message.id ? (
                        streamingContent ? 
                          renderMessageContent(streamingContent, true) : 
                          <div className="flex items-center space-x-2">
                            <span>Mengetik</span>
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                          </div>
                      ) : (
                        renderMessageContent(message.content)
                      )}
                    </div>
                  </div>
                </div>
                <div className={`text-xs text-gray-500 mt-1 ${message.role === 'user' ? 'text-right mr-0' : 'text-left ml-0'}`}>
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
        <div className="max-w-4xl mx-auto px-4 py-3">
          <form onSubmit={handleSubmit} className="flex items-end space-x-2">
          <button
              onClick={() => { window.location.href = '/menu' }}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl self-start hover:bg-gray-200 transition-colors border border-gray-200"
            >
              <Home className="w-6 h-6 text-gray-600" />
            </button>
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
              className="bg-blue-500 text-white p-3 rounded-lg self-start hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
