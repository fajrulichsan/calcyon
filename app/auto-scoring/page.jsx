'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, User, BookOpen, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const CorrectionResponsePage = () => {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [studentInfo, setStudentInfo] = useState({
    nama: 'Ahmad Rizki',
    nim: '123456789',
    kelas: 'MTK-A'
  });
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [streamStatus, setStreamStatus] = useState('idle'); // idle, connecting, streaming, completed, error
  
  const responseRef = useRef(null);

  // Auto scroll ke bawah saat ada response baru
  useEffect(() => {
    if (responseRef.current) {
      responseRef.current.scrollTop = responseRef.current.scrollHeight;
    }
  }, [response]);

  // Fungsi untuk render markdown dengan LaTeX support
  const renderMarkdown = (text) => {
    if (!text) return '';
    
    // Simple markdown to HTML conversion
    let html = text
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-blue-600 mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-blue-800 mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-blue-900 mt-8 mb-4">$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>')
      // Lists
      .replace(/^- (.*$)/gim, '<li class="ml-4 mb-1">• $1</li>')
      // Line breaks
      .replace(/\n/g, '<br>');

    // Basic LaTeX rendering (simplified)
    html = html
      .replace(/\$\$(.*?)\$\$/g, '<div class="math-block bg-blue-50 p-3 my-2 rounded border-l-4 border-blue-400 font-mono text-blue-800">$1</div>')
      .replace(/\$(.*?)\$/g, '<span class="math-inline bg-blue-100 px-1 rounded font-mono text-blue-700">$1</span>');

    return html;
  };

  // Fungsi untuk memanggil API koreksi
  const handleStartCorrection = async () => {
    setIsLoading(true);
    setError('');
    setResponse('');
    setStreamStatus('connecting');

    try {
      const response = await fetch('/api/auto-scoring', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mahasiswaInfo: studentInfo,
          additionalInstructions: additionalInstructions || undefined
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${Json.stringify(response)}`);
      }

      setStreamStatus('streaming');
      
      // Handle streaming response
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              const content = data.choices?.[0]?.delta?.content || '';
              if (content) {
                fullResponse += content;
                setResponse(fullResponse);
              }
            } catch (e) {
              // Skip parsing errors
            }
          }
        }
      }

      setStreamStatus('completed');
      setIsLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setError(`Error: ${error.message}`);
      setStreamStatus('error');
      setIsLoading(false);
    }
  };

  // Fungsi untuk test preview data
  const handleTestPreview = async () => {
    try {
      const response = await fetch('/api/correction?action=preview');
      const data = await response.json();
      setResponse(`## 📊 Preview Data Koreksi

**Message:** ${data.message}

**Summary:**
- Total Soal: ${data.summary.totalSoal} gambar
- Total Matriks Penilaian: ${data.summary.totalMatriksPenilaian} gambar  
- Total Jawaban Mahasiswa: ${data.summary.totalJawabanMahasiswa} gambar

**Data URLs:**
${JSON.stringify(data.data, null, 2)}`);
    } catch (error) {
      setError(`Preview Error: ${error.message}`);
    }
  };

  const getStatusColor = () => {
    switch (streamStatus) {
      case 'connecting': return 'text-yellow-600';
      case 'streaming': return 'text-blue-600';
      case 'completed': return 'text-green-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusText = () => {
    switch (streamStatus) {
      case 'connecting': return 'Menghubungkan ke AI...';
      case 'streaming': return 'Menganalisis jawaban...';
      case 'completed': return 'Analisis selesai';
      case 'error': return 'Terjadi kesalahan';
      default: return 'Siap untuk koreksi';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          {/* Response Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 h-[800px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  Hasil Analisis & Penilaian
                </h2>

                  <button
                    onClick={handleStartCorrection}
                    disabled={isLoading}
                    className="w-44 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{isLoading ? 'Menganalisis...' : 'Mulai Koreksi'}</span>
                  </button>
              </div>

              <div 
                ref={responseRef}
                className="flex-1 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50"
              >
                {!response && !isLoading ? (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>Klik "Mulai Koreksi" untuk memulai analisis</p>
                      <p className="text-sm mt-2">atau "Test Preview Data" untuk melihat data yang akan dianalisis</p>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-sm max-w-none">
                    <div 
                      dangerouslySetInnerHTML={{ 
                        __html: renderMarkdown(response) 
                      }} 
                    />
                    {isLoading && streamStatus === 'streaming' && (
                      <div className="flex items-center space-x-2 mt-4 text-blue-600">
                        <Loader className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Sedang menganalisis...</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              {streamStatus === 'streaming' && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Menganalisis gambar dan memberikan penilaian...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorrectionResponsePage;