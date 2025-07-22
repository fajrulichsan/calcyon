'use client';

import React, { useState, useEffect, useRef } from 'react';
import ChatComponent from '../../chat/page'; // Ganti sesuai path file kamu
import GeoGebraPage from '../../grafik/page'; 

import { 
  Bot, 
  User, 
  ChevronRight, 
  ArrowUp, 
  BookOpen, 
  Lightbulb, 
  CheckCircle,
  Calculator,
  TrendingUp,
  Target,
  Image,
  FileText,
  HelpCircle,
  Zap
} from 'lucide-react';

interface LearningContent {
  type: 'bot';
  message: string;
  icon: React.ComponentType<any>;
  delay: number;
  hasImage?: boolean;
  imageUrl?: string;
  hasMath?: boolean;
  mathContent?: string;
}

const CalcyonLearningChatbot: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showNextButton, setShowNextButton] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<LearningContent[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showGPTModal, setShowGPTModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showGeoGebraModal, setShowGeoGebraModal] = useState(false);

  const learningContent: LearningContent[] = [
    {
      type: 'bot',
      message: 'Hai! Saya Calcyon, asisten AI untuk belajar kalkulus. Hari ini kita akan membahas topik yang sangat menarik: **Kemonotonan dan Kecekungan**! 📈📊',
      icon: Bot,
      delay: 1000
    },
    {
      type: 'bot',
      message: '**Pengantar** 📚\n\nKita ingin mengetahui di mana fungsi **naik dan turun** berdasarkan tanda dari turunan pertama **f\'(x)**.',
      icon: Lightbulb,
      delay: 1500
    },
    {
      type: 'bot',
      message: '**KEMONOTONAN** 📈\n\n**Definisi:**\n🔹 Fungsi **naik** pada interval I jika f\'(x) > 0 untuk semua x∈I.\n🔹 Fungsi **turun** pada interval I jika f\'(x) < 0 untuk semua x∈I.\n🔹 Fungsi disebut **monoton murni** jika konsisten naik/turun.',
      icon: TrendingUp,
      delay: 1200
    },
    {
      type: 'bot',
      message: '**Teorema Kemonotonan:**\n\nJika f kontinu dan terdiferensiasi pada interval III, maka:\n🔹 Jika f\'(x) > 0 untuk semua x∈I → f **naik**\n🔹 Jika f\'(x) < 0 untuk semua x∈I → f **turun**',
      icon: BookOpen,
      delay: 2000
    },
    {
      type: 'bot',
      message: '**CONTOH SOAL KEMONOTONAN** 🧮\n\n**Soal:** Jika f(x) = x³ - 3x² + 2, maka:',
      icon: Calculator,
      delay: 1200,
      hasMath: true,
      mathContent: `
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div class="text-center">
            <div class="text-xl font-mono text-blue-700">
              f(x) = x³ - 3x² + 2
            </div>
            <div class="text-sm text-blue-600 mt-2">
              f'(x) = 3x² - 6x
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**PENYELESAIAN:**\n\n**Langkah 1: Cari Titik Stasioner**\n\nSet f\'(x) = 0: 3x² - 6x = 0',
      icon: Target,
      delay: 1500,
      hasMath: true,
      mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-lg font-mono text-green-700">
              3x(x - 2) = 0
            </div>
            <div class="text-sm text-green-600 mt-2">
              Solusi: x = 0 dan x = 2
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: 'Mari kita lihat visualisasi grafik fungsi ini:',
      icon: Image,
      delay: 1000,
      hasImage: true,
      imageUrl: '/monoton-graph.jpg'
    },
    {
      type: 'bot',
      message: '**Langkah 2: Analisis Tanda f\'(x)**\n\n• Untuk x < 0: f\'(x) > 0 (fungsi **naik**)\n• Untuk 0 < x < 2: f\'(x) < 0 (fungsi **turun**)\n• Untuk x > 2: f\'(x) > 0 (fungsi **naik**)',
      icon: TrendingUp,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-purple-700">
              Kesimpulan Kemonotonan
            </div>
            <div class="text-sm text-purple-600 mt-2">
              Naik: (-∞, 0) ∪ (2, ∞) | Turun: (0, 2)
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '🔗 **Lihat Grafik Interaktif**\n\nExplore grafik fungsi secara interaktif dengan GeoGebra:',
      icon: TrendingUp,
      delay: 2600,
      mathContent: `
        <div>
          <button> Geogebra</button>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**KECEKUNGAN (Konkavitas)** 🔄\n\n**Menjelaskan arah kelengkungan grafik** berdasarkan turunan kedua **f\'\'(x)**:',
      icon: Calculator,
      delay: 1500
    },
    {
      type: 'bot',
      message: '• Jika f\'\'(x) > 0, grafik **cekung ke atas** (smile 😊)\n• Jika f\'\'(x) < 0, grafik **cekung ke bawah** (frown 😞)',
      icon: Target,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-yellow-700">
              f''(x) > 0 → cekung ke atas
            </div>
            <div class="text-lg font-semibold text-yellow-700">
              f''(x) < 0 → cekung ke bawah
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Teorema Kecekungan:**\n\nJika f terdiferensiasi dua kali di interval III, maka:\n🔹 f\'\'(x) > 0 → cekung ke atas\n🔹 f\'\'(x) < 0 → cekung ke bawah',
      icon: BookOpen,
      delay: 1800
    },
    {
      type: 'bot',
      message: '🔴 **Titik Belok (Infleksi):**\n\nTitik di mana f\'\'(x) = 0 dan terjadi perubahan kecekungan.',
      icon: Target,
      delay: 1500,
      hasMath: true,
      mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-red-700">
              Titik Belok: f''(x) = 0
            </div>
            <div class="text-sm text-red-600 mt-2">
              Perubahan dari cekung ke atas → cekung ke bawah (atau sebaliknya)
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: 'Luar biasa! Anda telah menguasai **konsep kemonotonan dan kecekungan**. Sekarang Anda bisa menganalisis perilaku fungsi secara menyeluruh dan membuat sketsa grafik yang akurat! 🎯📈\n\nSiap untuk **tantangan soal** berikutnya? 🚀',
      icon: CheckCircle,
      delay: 2500
    }
  ];

  const scrollToBottom = (): void => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  useEffect(() => {
    if (currentStep < learningContent.length) {
      const currentContent = learningContent[currentStep];
      
      setIsTyping(true);
      setShowNextButton(false);

      const timer = setTimeout(() => {
        setChatHistory(prev => [...prev, currentContent]);
        setIsTyping(false);
        setShowNextButton(true);
      }, currentContent.delay);

      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleNext = (): void => {
    if (currentStep < learningContent.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowNextButton(false);
    }
  };

  const formatMessage = (message: string): string => {
    return message
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-600 font-semibold">$1</strong>')
      .replace(/\n/g, '<br>');
  };

  // Modal sederhana (bisa ganti dengan komponen lain)
  const ChatWithGPTModal = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 z-50 bg-gray-400  flex items-center justify-center">
      <div className="w-full h-full p-2 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl w-full h-full max-w-[100vw] max-h-[100vh] flex flex-col">
          {/* Modal Header */}
          <div className="flex justify-between items-center px-4 py-2 border-b">
            <div className="text-base font-bold text-blue-700 flex items-center space-x-2">
              <Bot className="w-5 h-5 text-green-500" />
              <span>Calcyon GPT</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-1 hover:bg-gray-100 transition"
            >
              <span className="text-xl font-bold">&times;</span>
            </button>
          </div>
          {/* Isi: ChatComponent */}
          <div className="flex-1 overflow-hidden">
            <ChatComponent />
          </div>
        </div>
      </div>
    </div>
  );

  const GeoGebraModal = ({ onClose }: { onClose: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-2xl w-full h-full max-w-[100vw] max-h-[100vh] flex flex-col p-2 my-4 md:my-8">
        <div className="flex justify-between items-center px-4 py-2 border-b">
          <span className="font-bold text-blue-700">GeoGebra Visualizer</span>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-gray-200">
            <span className="text-xl font-bold">&times;</span>
          </button>
        </div>
        <div className="flex-1 overflow-auto">
          <GeoGebraPage />
        </div>
      </div>
    </div>
  );
  
  


  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200 px-6 py-4">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mr-3">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Calcyon AI</h1>
            <p className="text-sm text-gray-600">Pembelajaran Kalkulus: Maksimum dan Minimum</p>
          </div>
          <div className="ml-auto">
            
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="flex items-start space-x-3 animate-fade-in">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                <IconComponent className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-2xl rounded-tl-sm shadow-lg p-4 max-w-4xl">
                  <div 
                    className="text-gray-800 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: formatMessage(item.message) }}
                  />
                  
                  {/* Image Content */}
                  {item.hasImage && item.imageUrl && (
                    <div className="mt-4">
                      <div className="bg-gray-100 p-4 rounded-lg border-2 border-dashed border-gray-300">
                        <div className="text-center">
                        <img
                            src={item.imageUrl}
                            alt="Gambar: Grafik fungsi f(x) maksimum dan minimum"
                            className="max-w-full h-auto mx-auto mb-2 rounded-xl shadow"
                            style={{ maxHeight: 240 }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Math Content */}
                  {item.hasMath && item.mathContent && (
                    <div className="mt-4">
                      <div dangerouslySetInnerHTML={{ __html: item.mathContent }} />
                    </div>
                  )}
                </div>
                <div className="text-xs text-gray-500 mt-1 ml-2">
                  Calcyon • Baru saja
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="bg-white rounded-2xl rounded-tl-sm shadow-lg p-4 max-w-md">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">Calcyon sedang mengetik...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Input/Action Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="bg-gray-100 rounded-full px-4 py-3 flex items-center">
              <BookOpen className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-gray-600 text-sm">
                {currentStep < learningContent.length - 1 
                  ? "Klik 'Next' untuk lanjut .." 
                  : "Selesai !!"
                }
              </span>
            </div>
          </div>
          
          {showNextButton && (
            <button
              onClick={handleNext}
              disabled={currentStep >= learningContent.length - 1}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <span className="font-medium">
                {currentStep < learningContent.length - 1 ? 'Next' : 'Selesai'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-gray-50 px-4 py-2 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Progress: {Math.min(currentStep + 1, learningContent.length)}/{learningContent.length}</span>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(Math.min(currentStep + 1, learningContent.length) / learningContent.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* <>
        <button
          onClick={() => setShowGPTModal(true)}
          className="fixed top-2 right-2 bg-gradient-to-br from-green-500 to-blue-500 text-white p-3 rounded-full shadow-xl hover:scale-110 transition-all z-50 flex items-center space-x-2"
          aria-label="Chat with GPT"
        >
          <Zap className="w-6 h-6" />
          <span className="hidden md:inline font-semibold">Chat GPT</span>
        </button>

        {showGPTModal && (
          <ChatWithGPTModal onClose={() => setShowGPTModal(false)} />
        )}
      </> */}
      {/* Floating Button */}
      <button
        onClick={() => setShowModal(!showModal)}
        className="fixed top-2 right-2 bg-gradient-to-br from-green-500 to-blue-500 text-white p-3 rounded-full shadow-xl hover:scale-110 transition-all z-50 flex items-center"
        aria-label="Bantuan"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Modal: Popover style */}
      {showModal && (
        <div className="fixed top-16 right-2 z-50 bg-white rounded-2xl shadow-2xl p-4 flex flex-col gap-3 w-52 animate-fadeIn">
          <button
            onClick={() => {
              setShowModal(false);
              setShowGPTModal(true);
            }}
            className="w-full bg-blue-500 text-white font-semibold py-2 rounded-xl hover:bg-blue-600 transition"
          >
            Chat GPT
          </button>
          <button
            onClick={() => {
              setShowModal(false);
              setShowGeoGebraModal(true)
            }}
            className="w-full bg-green-500 text-white font-semibold py-2 rounded-xl hover:bg-green-600 transition"
          >
            GeoGebra
          </button>
        </div>
      )}

    {showGPTModal && (
          <ChatWithGPTModal onClose={() => setShowGPTModal(false)} />
        )}

{showGeoGebraModal && (
          <GeoGebraModal onClose={() => setShowGeoGebraModal(false)} />
        )}


    </div>

    
  );
};

export default CalcyonLearningChatbot;