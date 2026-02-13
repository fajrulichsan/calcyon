// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { Send, BookOpen, Loader } from 'lucide-react';
// import { studentAnswerService } from '../../lib/crudAutoScoring';
// import { message } from 'antd';

// const CorrectionResponsePage = ({record, onClose}) => {
//   const [response, setResponse] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [streamStatus, setStreamStatus] = useState('idle');
//   const [isCorrectionFinished, setIsCorrectionFinished] = useState(false);

  
//   const responseRef = useRef(null);

//   // Auto scroll ke bawah saat ada response baru
//   useEffect(() => {
//     if (responseRef.current) {
//       responseRef.current.scrollTop = responseRef.current.scrollHeight;
//     }
//   }, [response]);

//   // Fungsi untuk render markdown dengan LaTeX support
//   const renderMarkdown = (text) => {
//     if (!text) return '';
    
//     // Simple markdown to HTML conversion
//     let html = text
//       // Headers
//       .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-blue-600 mt-4 mb-2">$1</h3>')
//       .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-blue-800 mt-6 mb-3">$1</h2>')
//       .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-blue-900 mt-8 mb-4">$1</h1>')
//       // Bold
//       .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>')
//       // Lists
//       .replace(/^- (.*$)/gim, '<li class="ml-4 mb-1">• $1</li>')
//       // Line breaks
//       .replace(/\n/g, '<br>');

//     // Basic LaTeX rendering (simplified)
//     html = html
//       .replace(/\$\$(.*?)\$\$/g, '<div class="math-block bg-blue-50 p-3 my-2 rounded border-l-4 border-blue-400 font-mono text-blue-800">$1</div>')
//       .replace(/\$(.*?)\$/g, '<span class="math-inline bg-blue-100 px-1 rounded font-mono text-blue-700">$1</span>');

//     return html;
//   };

//   // Fungsi untuk memanggil API koreksi
//   const handleStartCorrection = async () => {
//     setIsLoading(true);
//     setResponse('');
//     setStreamStatus('connecting');

//     console.log(record)

//     try {
//       const response = await fetch('/api/auto-scoring', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           record: record,
//         })
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${JSON.stringify(response)}`);
//       }

//       setStreamStatus('streaming');
      
//       // Handle streaming response
//       const reader = response.body.getReader();
//       const decoder = new TextDecoder();
//       let fullResponse = '';

//       while (true) {
//         const { done, value } = await reader.read();
//         if (done) break;
        
//         const chunk = decoder.decode(value);
//         const lines = chunk.split('\n');
        
//         for (const line of lines) {
//           if (line.startsWith('data: ') && line !== 'data: [DONE]') {
//             try {
//               const data = JSON.parse(line.slice(6));
//               const content = data.choices?.[0]?.delta?.content || '';
//               if (content) {
//                 fullResponse += content;
//                 setResponse(fullResponse);
//               }
//             } catch (e) {
//               // Skip parsing errors
//             }
//           }
//         }
//       }

//       setStreamStatus('completed');
//       setIsCorrectionFinished(true);
//       setIsLoading(false);
//     } catch (error) {
//       console.error('Error:', error);
//       setStreamStatus('error');
//       setIsLoading(false);
//     }
//   };

//   const buildScorePayloadFromResponse = () => {
//     if (!response || typeof response !== 'string') {
//       console.warn('Tidak ada response untuk diparse.');
//       return;
//     }
  
//     const rowRegex = /^\|\s*([^\|\n]+?)\s*\|\s*([+-]?(?:\d+(?:\.\d+)?))\s*\|\s*([+-]?(?:\d+(?:\.\d+)?))\s*\|/gm;
//     const items = [];
//     let m;
//     while ((m = rowRegex.exec(response)) !== null) {
//       const subSoal = m[1].trim();
//       const wot = parseFloat(String(m[2]).replace(',', '.'));
//       const wou = parseFloat(String(m[3]).replace(',', '.'));
//       if (Number.isFinite(wot) && Number.isFinite(wou)) {
//         items.push({ subSoal, wot, wou });
//       }
//     }
  
//     const totalWoT = items.reduce((s, r) => s + r.wot, 0);
//     const totalWoU = items.reduce((s, r) => s + r.wou, 0);
  
//     const lineGrab = (label) => {
//       const rx = new RegExp(
//         String.raw`^[\s•\-]*${label}\s*:\s*(.+)$`,
//         'gmi'
//       );
//       const match = rx.exec(response);
//       return match ? match[1].trim() : null;
//     };
  
//     // Total Score: "123/900" -> ambil numerator & max
//     const totalScoreRaw = lineGrab('Total\\s*Score');
//     let totalScore = null, maxScore = null;
//     if (totalScoreRaw) {
//       const mTS = totalScoreRaw.match(/([+-]?\d+(?:\.\d+)?)\s*\/\s*(\d+)/);
//       if (mTS) {
//         totalScore = parseFloat(mTS[1]);
//         maxScore = parseInt(mTS[2], 10);
//       }
//     }
  
//     // Average Score
//     const averageScoreRaw = lineGrab('Average\\s*Score');
//     const averageScore = averageScoreRaw ? parseFloat(averageScoreRaw.replace(',', '.')) : null;
  
//     // Level
//     const level = lineGrab('Level');
  
//     // Analisis
//     const analisisCapaian = lineGrab('Analisis\\s*Capaian');
//     const analisisWoT = lineGrab('Analisis\\s*WoT');
//     const analisisWoU = lineGrab('Analisis\\s*WoU');
  
//     // ========= 3) Build payload skor komplit =========
//     return {
//       items,        // [{ subSoal, wot, wou }, ...]
//       totalScore: Number.isFinite(totalScore) ? totalScore : null,
//       maxScore: Number.isFinite(maxScore) ? maxScore : null,
//       averageScore: Number.isFinite(averageScore) ? averageScore : null,
//       level: level || null,
//       analisisCapaian: analisisCapaian || null,
//       analisisWoT: analisisWoT || null,
//       analisisWoU: analisisWoU || null,
//     };
//   }

  
//   const handleSubmitCorrection = async () => {
//     if (!response) return;
  
//     const scorePayload =  buildScorePayloadFromResponse(response);
//     console.log(scorePayload)
  
//     const updatedData = {
//       score: scorePayload,                      
//       submittedAt: new Date().toISOString(),
//     };

//     console.log(record)
  
//     try {
//       const { data, error } = await studentAnswerService.updateAnswer(record.id, updatedData);
//       if (error) {
//         console.error('Gagal submit:', error);
//         // tampilkan toast/notif jika perlu
//         return;
//       }
//       onClose?.(); 
//     } catch (e) {
//       console.error('Exception submit:', e);
//     }
//   };
  

  

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}

//         <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
//           {/* Response Panel */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-lg p-6 h-[800px] flex flex-col">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-lg font-semibold text-gray-800">
//                   Hasil Analisis & Penilaian
//                 </h2>

//                   <button
//                       onClick={isCorrectionFinished ? handleSubmitCorrection : handleStartCorrection}
//                       disabled={isLoading}
//                       className="w-44 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
//                     >
//                       {isLoading ? (
//                         <Loader className="w-4 h-4 animate-spin" />
//                       ) : (
//                         <Send className="w-4 h-4" />
//                       )}
//                       <span>
//                         {isLoading
//                           ? 'Menganalisis...'
//                           : isCorrectionFinished
//                           ? 'Submit Penilaian'
//                           : 'Mulai Koreksi'}
//                       </span>
//                     </button>

//               </div>

//               <div 
//                 ref={responseRef}
//                 className="flex-1 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50"
//               >
//                 {!response && !isLoading ? (
//                   <div className="flex items-center justify-center h-full text-gray-500">
//                     <div className="text-center">
//                       <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
//                       <p>Klik "Mulai Koreksi" untuk memulai analisis</p>
//                       <p className="text-sm mt-2">atau "Test Preview Data" untuk melihat data yang akan dianalisis</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="prose prose-sm max-w-none">
//                     <div 
//                       dangerouslySetInnerHTML={{ 
//                         __html: renderMarkdown(response) 
//                       }} 
//                     />
//                     {isLoading && streamStatus === 'streaming' && (
//                       <div className="flex items-center space-x-2 mt-4 text-blue-600">
//                         <Loader className="w-4 h-4 animate-spin" />
//                         <span className="text-sm">Sedang menganalisis...</span>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Progress Bar */}
//               {streamStatus === 'streaming' && (
//                 <div className="mt-4">
//                   <div className="w-full bg-gray-200 rounded-full h-2">
//                     <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
//                   </div>
//                   <p className="text-xs text-gray-600 mt-1">Menganalisis gambar dan memberikan penilaian...</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CorrectionResponsePage;

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, BookOpen, Loader } from 'lucide-react';



const CorrectionResponsePage = ({ answerUrl, soalIndex }) => {
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamStatus, setStreamStatus] = useState('idle');
  const [isCorrectionFinished, setIsCorrectionFinished] = useState(false);

  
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
    setResponse('');
    setStreamStatus('connecting');

    console.log({ answerUrl, soalIndex })

    try {
      const response = await fetch('/api/auto-scoring', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          answerUrl: answerUrl || '',
          soalIndex: soalIndex || 0
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${JSON.stringify(response)}`);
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
      setIsCorrectionFinished(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setStreamStatus('error');
      setIsLoading(false);
    }
  };

  // Fungsi untuk test preview data
  const handleSubmitCorrection = () => {
    // Ambil konten dari response (string HTML)
    const parser = new DOMParser();
    const doc = parser.parseFromString(response, 'text/html');
  
    const rows = [...doc.querySelectorAll('table')][0]?.rows || [];
    const scores = [];
  
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i].children;
      scores.push({
        subSoal: cols[0]?.textContent?.trim(),
        wot: parseInt(cols[1]?.textContent),
        wou: parseInt(cols[2]?.textContent),
        keterangan: cols[3]?.textContent?.trim()
      });
    }
  
    console.log('📊 Skor yang akan disubmit:', scores);
  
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

                  {/* <button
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
                  </button> */}

                  <button
                      onClick={isCorrectionFinished ? handleSubmitCorrection : handleStartCorrection}
                      disabled={isLoading}
                      className="w-44 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <Loader className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>
                        {isLoading
                          ? 'Menganalisis...'
                          : isCorrectionFinished
                          ? 'Submit Penilaian'
                          : 'Mulai Koreksi'}
                      </span>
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