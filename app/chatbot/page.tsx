'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  Factory,
  Stethoscope,
  Sprout
} from 'lucide-react';

interface LearningContent {
  type: 'bot';
  message: string;
  icon: React.ComponentType<any>;
  delay: number;
}

const CalcyonLearningChatbot: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showNextButton, setShowNextButton] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<LearningContent[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const learningContent: LearningContent[] = [
    {
      type: 'bot',
      message: 'Hai! Saya Calcyon, asisten AI untuk belajar kalkulus. Hari ini kita akan membahas topik yang sangat menarik dan berguna: **Nilai Maksimum dan Minimum**! 🎯',
      icon: Bot,
      delay: 1000
    },
    {
      type: 'bot',
      message: 'Tahukah kamu bahwa dalam kehidupan sehari-hari, kita sering mencari **nilai terbaik** dalam situasi tertentu? Mari kita lihat beberapa contohnya!',
      icon: Lightbulb,
      delay: 1500
    },
    {
      type: 'bot',
      message: 'Contoh pertama: **Petani** 🌱\n\nSeorang petani mencari kombinasi tanaman yang menghasilkan **keuntungan maksimum**. Misalnya, berapa banyak padi dan berapa banyak jagung yang harus ditanam untuk mendapatkan profit terbesar?',
      icon: Sprout,
      delay: 2000
    },
    {
      type: 'bot',
      message: 'Contoh kedua: **Pabrik** 🏭\n\nPabrik ingin meminimalkan **biaya produksi**. Mereka perlu menentukan jumlah optimal bahan baku, tenaga kerja, dan mesin untuk menghasilkan produk dengan biaya terendah.',
      icon: Factory,
      delay: 2000
    },
    {
      type: 'bot',
      message: 'Contoh ketiga: **Dokter** 👩‍⚕️\n\nDokter ingin menentukan **dosis minimum obat** yang tetap efektif. Terlalu sedikit tidak akan menyembuhkan, terlalu banyak bisa berbahaya.',
      icon: Stethoscope,
      delay: 2000
    },
    {
      type: 'bot',
      message: 'Nah, untuk menyelesaikan masalah-masalah seperti ini, kita perlu mengetahui **kapan dan di mana suatu fungsi mencapai nilai maksimum atau minimum**. 📊',
      icon: TrendingUp,
      delay: 1500
    },
    {
      type: 'bot',
      message: 'Sekarang, bayangkan kita diberikan suatu fungsi f(x) dan daerah asal S. Kita memiliki 3 pertanyaan penting:\n\n1️⃣ **Apakah** f(x) memiliki nilai maksimum dan minimum?\n2️⃣ **Jika ya**, di mana nilai-nilai tersebut dicapai?\n3️⃣ **Bagaimana** cara menemukannya?',
      icon: BookOpen,
      delay: 2500
    },
    {
      type: 'bot',
      message: 'Mari kita mulai dengan **definisi** yang tepat! 📚',
      icon: Calculator,
      delay: 1000
    },
    {
      type: 'bot',
      message: '**DEFINISI** 📖\n\nMisalkan S adalah daerah asal dari fungsi f, dan c ∈ S.\n\n🔸 **f(c) adalah nilai maksimum** di S jika:\n   f(c) ≥ f(x) untuk semua x ∈ S\n\n🔸 **f(c) adalah nilai minimum** di S jika:\n   f(c) ≤ f(x) untuk semua x ∈ S',
      icon: BookOpen,
      delay: 3000
    },
    {
      type: 'bot',
      message: '🔸 **Jika memenuhi salah satu**, maka f(c) disebut **nilai ekstrem**.\n\n🔸 **Fungsi yang ingin kita maksimumkan atau minimumkan** adalah **fungsi objektif**.\n\nSudah paham sampai sini? Mari kita lanjut ke pembahasan yang lebih dalam! 🚀',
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
            <p className="text-sm text-gray-600">Pembelajaran Kalkulus Interactive</p>
          </div>
          <div className="ml-auto">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="flex items-start space-x-3 animate-fade-in">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-2xl rounded-tl-sm shadow-lg p-4 max-w-4xl">
                  <div 
                    className="text-gray-800 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: formatMessage(item.message) }}
                  />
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
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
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
                  ? "Klik 'Lanjut' untuk melanjutkan pembelajaran..." 
                  : "Pembelajaran selesai! Siap untuk latihan soal?"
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
                {currentStep < learningContent.length - 1 ? 'Lanjut' : 'Selesai'}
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
    </div>
  );
};

export default CalcyonLearningChatbot;