'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, ImageIcon, X, CheckCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { useUser } from '../../context/UserContext';

interface ImageFile {
  file: File;
  preview: string;
  id: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  images?: ImageFile[];
  timestamp: Date;
}

interface ChatComponentProps {
  correctionData?: any;
  onClose: () => void;
}

export default function ChatPage({ correctionData, onClose }: ChatComponentProps) {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showSubmitFinal, setShowSubmitFinal] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isUserScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollTopRef = useRef(0);
  const isStreamingRef = useRef(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  
  // Add debounce and request tracking
  const requestInProgressRef = useRef(false);
  const lastRequestTimeRef = useRef(0);
  const REQUEST_COOLDOWN_MS = 1000; // Minimum 1 second between requests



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

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (hasAnswered) return; // Prevent file selection if already answered
    
    const files = Array.from(e.target.files || []);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage: ImageFile = {
          file,
          preview: event.target?.result as string,
          id: Date.now().toString() + Math.random().toString(36).substring(2, 11)
        };
        setImages(prev => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Remove image
  const removeImage = (imageId: string) => {
    if (hasAnswered) return; // Prevent removing images if already answered
    setImages(prev => prev.filter(img => img.id !== imageId));
  };

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data:image/jpeg;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if request is already in progress
    if (requestInProgressRef.current) {
      console.warn('Request already in progress');
      return;
    }
    
    // Check rate limiting
    const now = Date.now();
    if (now - lastRequestTimeRef.current < REQUEST_COOLDOWN_MS) {
      console.warn('Too many requests, please wait');
      return;
    }
    
    if ((!input.trim() && images.length === 0) || isLoading || hasAnswered) return;

    // Mark request as in progress
    requestInProgressRef.current = true;
    lastRequestTimeRef.current = now;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      images: images.length > 0 ? [...images] : undefined,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setImages([]); // Clear images after sending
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
      // Prepare message data
      const messageData: any = {
        messages: [...messages, userMessage].map(msg => ({
          role: msg.role,
          content: msg.content
        }))
      };

      if (correctionData) {
        messageData.correlation = correctionData;
        console.log('Sending correction data:', correctionData);
      }

      // Add images if present
      if (userMessage.images && userMessage.images.length > 0) {
        const imageBase64Array = await Promise.all(
          userMessage.images.map(async (img) => ({
            type: img.file.type,
            data: await fileToBase64(img.file)
          }))
        );
        messageData.images = imageBase64Array;
      }

      const response = await fetch('/api/pretest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(messageData),
      });

      console.log('Response status:', response);

      if (!response.ok) {
        // Check for rate limiting from API
        if (response.status === 429) {
          throw new Error('Terlalu banyak request. Silakan tunggu beberapa saat sebelum mencoba lagi.');
        }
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

        // Mark as answered and show submit button after AI response is complete
        setHasAnswered(true);
        setShowSubmitFinal(true);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Maaf, terjadi kesalahan. Silakan coba lagi.';
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: errorMessage }
            : msg
        )
      );
      setStreamingContent(errorMessage);
      
      // Even on error, mark as answered
      setHasAnswered(true);
      setShowSubmitFinal(true);
    } finally {
      isStreamingRef.current = false;
      setIsLoading(false);
      setStreamingMessageId(null);
      setStreamingContent('');
      requestInProgressRef.current = false; // Release request lock
      
      // Final scroll setelah streaming selesai
      setTimeout(() => {
        if (!isUserScrollingRef.current) {
          scrollToBottom();
        }
      }, 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !hasAnswered) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const extractScoreFromMarkdown = (content: string): number | null => {
    const match = content.match(/\*\*Skor:\*\*\s*(\d+)\s*\/\s*\d+/i);
    if (match && match[1]) {
      return parseInt(match[1], 10);
    }
    return null;
  };
  
  

  const handleFinalSubmit = async () => {
    setSubmitStatus('loading');
    try {
      const userMsg = messages[messages.length - 2];
      const assistantMsg = messages[messages.length - 1];

      console.log('Starting final submit...');
      console.log('User message images:', userMsg?.images?.length || 0);

      let uploadedUrls: string[] = [];

      if (userMsg?.images && userMsg.images.length > 0) {
        console.log('Uploading images...');
        uploadedUrls = await Promise.all(
          userMsg.images.map(async (img, index) => {
            try {
              console.log(`Uploading image ${index + 1}/${userMsg.images!.length}...`);
              const base64 = await fileToBase64(img.file);
              console.log(`Image ${index + 1} base64 length:`, base64.length);

              const response = await fetch('/api/upload-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  base64,
                  contentType: img.file.type,
                }),
              });

              if (!response.ok) {
                const errorData = await response.json();
                console.error(`Upload failed for image ${index + 1}:`, errorData);
                throw new Error(`Upload failed: ${errorData.details || errorData.error || 'Unknown error'}`);
              }

              const data = await response.json();
              console.log(`Image ${index + 1} uploaded successfully:`, data.url);
              return data.url;
            } catch (uploadError: any) {
              console.error(`Error uploading image ${index + 1}:`, uploadError);
              throw new Error(`Failed to upload image ${index + 1}: ${uploadError.message}`);
            }
          })
        );
        console.log('All images uploaded successfully:', uploadedUrls);
      }

      const finalAnswer = {
        image: uploadedUrls,
        message: userMsg?.content || '',
      };

      const score = extractScoreFromMarkdown(assistantMsg?.content || '');
      console.log('Extracted score:', score);

      console.log('Submitting exercise data...');
      const submitResponse = await fetch('/api/exercise-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          materiName: correctionData?.materi || 'Materi Umum',
          no: correctionData?.no || 1,
          userAnswer: finalAnswer,
          point: score || 0,
        }),
      });

      if (!submitResponse.ok) {
        const submitError = await submitResponse.json();
        console.error('Exercise submit failed:', submitError);
        throw new Error(`Submit failed: ${submitError.error || 'Unknown error'}`);
      }

      console.log('Exercise submitted successfully');
      setSubmitStatus('success');

      // Close modal after short delay
      setTimeout(() => {
        onClose?.();
      }, 1000);
    } catch (error: any) {
      console.error('Error final submit:', error);
      alert(`Terjadi kesalahan saat submit: ${error.message || 'Unknown error'}`);
      setSubmitStatus('idle');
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

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        multiple
        className="hidden"
        disabled={hasAnswered}
      />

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
              <p className="text-sm text-blue-500 mt-1">✨ Sekarang bisa upload gambar!</p>
              <p className="text-xs text-orange-500 mt-2">⚠️ AI hanya akan merespons sekali</p>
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
                    {/* Images */}
                    {message.images && message.images.length > 0 && (
                      <div className="mb-3">
                        <div className="grid grid-cols-2 gap-2 max-w-md">
                          {message.images.map((img) => (
                            <div key={img.id} className="relative">
                              <img
                                src={img.preview}
                                alt="Uploaded"
                                className="w-full h-32 object-cover rounded-lg"
                              />
                              <div className="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-1 py-0.5 rounded">
                                {img.file.name.length > 15 
                                  ? img.file.name.substring(0, 15) + '...' 
                                  : img.file.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Text content */}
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

      {/* Input or Submit Final Button */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-3">
          {showSubmitFinal ? (
            <div className="text-center">
              <button
                onClick={handleFinalSubmit}
                disabled={submitStatus !== 'idle'}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  submitStatus === 'success'
                    ? 'bg-green-600 text-white cursor-default'
                    : submitStatus === 'loading'
                    ? 'bg-green-500 text-white opacity-60 cursor-not-allowed'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {submitStatus === 'loading' ? (
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    <span>Mengirim...</span>
                  </div>
                ) : submitStatus === 'success' ? (
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-white" />
                    <span>Berhasil</span>
                  </div>
                ) : (
                  'Submit'
                )}
              </button>
            </div>
          ) : (
            <>
              {/* Image preview */}
              {images.length > 0 && (
                <div className="mb-3">
                  <div className="flex flex-wrap gap-2">
                    {images.map((img) => (
                      <div key={img.id} className="relative">
                        <img
                          src={img.preview}
                          alt="Preview"
                          className="w-16 h-16 object-cover rounded border"
                        />
                        <button
                          onClick={() => removeImage(img.id)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                          disabled={hasAnswered}
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs px-1 truncate rounded-b">
                          {img.file.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex items-end space-x-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`p-3 rounded-lg transition-colors self-start ${
                    hasAnswered 
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  disabled={isLoading || hasAnswered}
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
                
                <div className="flex-1 relative">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={hasAnswered ? "AI sudah merespons. Silakan submit." : "Ketik pesan Anda di sini..."}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none resize-none max-h-32 ${
                      hasAnswered
                        ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                        : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                    }`}
                    rows={1}
                    disabled={isLoading || hasAnswered}
                    readOnly={hasAnswered}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={(!input.trim() && images.length === 0) || isLoading || hasAnswered}
                  className={`p-3 rounded-lg self-start transition-colors ${
                    hasAnswered 
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                      : 'bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
              
              <div className="text-xs text-gray-500 mt-2 text-center">
                {hasAnswered 
                  ? "AI sudah memberikan respons. Sesi chat telah selesai." 
                  : "Tekan Enter untuk kirim, Shift+Enter untuk baris baru • Klik ikon gambar untuk upload • AI hanya akan merespons sekali"
                }
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
