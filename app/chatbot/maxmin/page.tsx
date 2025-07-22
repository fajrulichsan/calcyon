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
      message: 'Hai! Saya Calcyon, asisten AI untuk belajar kalkulus. Hari ini kita akan membahas topik yang sangat penting: **Maksimum dan Minimum**! 🎯',
      icon: Bot,
      delay: 1000
    },
    {
      type: 'bot',
      message: '**Pengantar** 📚\n\nDalam kehidupan sehari-hari, kita sering mencari **nilai terbaik** dalam situasi tertentu.',
      icon: Lightbulb,
      delay: 1500
    },
    {
      type: 'bot',
      message: 'Misalnya:\n• Petani mencari kombinasi tanaman yang menghasilkan **keuntungan maksimum**\n• Pabrik ingin meminimalkan **harga produksi**\n• Dokter ingin menentukan **dosis minimum** obat yang tetap efektif',
      icon: Target,
      delay: 1200
    },
    {
      type: 'bot',
      message: 'Untuk itu, kita perlu mengetahui **kapan dan di mana suatu fungsi mencapai nilai maksimum atau minimum**.',
      icon: TrendingUp,
      delay: 1200
    },
    {
      type: 'bot',
      message: 'Mari kita lihat visualisasi grafik fungsi yang menunjukkan nilai maksimum dan minimum:',
      icon: Image,
      delay: 1000,
      hasImage: true,
      imageUrl: '/max-min-1.jpg' 
    },
    {
      type: 'bot',
      message: 'Misalkan kita diberikan suatu fungsi **f(x)** dan daerah asal **S** (lihat Gambar 1). Sekarang kita memiliki **3 pertanyaan**:',
      icon: HelpCircle,
      delay: 1500
    },
    {
      type: 'bot',
      message: '**1️⃣ Apakah** f(x) memiliki nilai maksimum dan minimum?\n\n**2️⃣ Jika ya**, di mana nilai-nilai tersebut dicapai?\n\n**3️⃣ Bagaimana** cara menemukannya?',
      icon: Target,
      delay: 2000
    },
    {
      type: 'bot',
      message: 'Menjawab ketiga pertanyaan tersebut merupakan **sasaran utama** subbab ini. Kita mulai dengan memperkenalkan **kosakata yang tepat**.',
      icon: BookOpen,
      delay: 1800
    },
    {
      type: 'bot',
      message: '**DEFINISI** 📖\n\nMisalkan **S** adalah daerah asal dari fungsi **f**, dan **c ∈ S**.',
      icon: FileText,
      delay: 1000
    },
    {
      type: 'bot',
      message: '**f(c)** adalah **nilai maksimum** di S jika:',
      icon: Calculator,
      delay: 1200,
      hasMath: true,
      mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-xl font-mono text-red-700">
              f(c) ≥ f(x) untuk semua x ∈ S
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**f(c)** adalah **nilai minimum** di S jika:',
      icon: Calculator,
      delay: 1200,
      hasMath: true,
      mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-xl font-mono text-green-700">
              f(c) ≤ f(x) untuk semua x ∈ S
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Jika memenuhi salah satu**, maka **f(c)** disebut **nilai ekstrem**.',
      icon: Zap,
      delay: 1500,
      hasMath: true,
      mathContent: `
        <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-purple-700">
              f(c) = nilai ekstrem
            </div>
            <div class="text-sm text-purple-600 mt-2">
              (maksimum atau minimum)
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Fungsi yang ingin kita maksimumkan atau minimumkan** adalah **fungsi objektif**.',
      icon: Target,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-blue-700">
              Fungsi Objektif
            </div>
            <div class="text-sm text-blue-600 mt-2">
              Fungsi yang akan dioptimalkan (dimaksimumkan atau diminimumkan)
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Ringkasan Konsep** 📝\n\n✅ **Nilai maksimum**: f(c) ≥ f(x) untuk semua x ∈ S\n✅ **Nilai minimum**: f(c) ≤ f(x) untuk semua x ∈ S\n✅ **Nilai ekstrem**: maksimum atau minimum\n✅ **Fungsi objektif**: fungsi yang dioptimalkan',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: 'Bagus! Kita telah memahami **definisi dasar** nilai maksimum dan minimum. Sekarang mari kita lanjutkan ke **Teorema Keberadaan Maks-Min**! 📊',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: '**TEOREMA A** 🔢\n\n**Jika f kontinu pada interval tertutup [a, b], maka f memiliki nilai maksimum dan nilai minimum di sana.**',
      icon: BookOpen,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-amber-700">
              Teorema Keberadaan Maks-Min
            </div>
            <div class="text-sm text-amber-600 mt-2">
              Fungsi kontinu pada interval tertutup [a, b] selalu memiliki nilai maksimum dan minimum
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Perhatikan kata-kata kunci dalam teorema A:**\n\n🔑 **f** harus **kontinu**\n🔑 **Himpunan S** harus berupa **interval tertutup**',
      icon: Lightbulb,
      delay: 1500
    },
    {
      type: 'bot',
      message: '**Pertanyaan penting:** Di mana terjadinya nilai-nilai ekstrim? **Titik Kritis**!',
      icon: HelpCircle,
      delay: 1200
    },
    {
      type: 'bot',
      message: '**Nilai maksimum atau minimum sering terjadi di:**\n\n1️⃣ **Titik ujung interval**\n2️⃣ **Titik stasioner**: f\'(c) = 0\n3️⃣ **Titik singular**: turunan tidak ada di titik itu',
      icon: Target,
      delay: 2000
    },
    {
      type: 'bot',
      message: 'Mari kita lihat visualisasi dari ketiga jenis titik ini:',
      icon: Image,
      delay: 1000,
      hasImage: true,
      imageUrl: '/max-min-2.jpg' 
    },
    {
      type: 'bot',
      message: '**TEOREMA B - TITIK KRITIS** 🎯\n\n**Misalkan f didefinisikan pada interval I yang memuat titik c. Jika f(c) adalah nilai ekstrim, maka c haruslah berupa suatu titik kritis.**',
      icon: Calculator,
      delay: 2000,
      hasMath: true,
      mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-red-700">
              Teorema Titik Kritis
            </div>
            <div class="text-sm text-red-600 mt-2">
              Setiap nilai ekstrim terjadi di titik kritis
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Dengan kata lain, c adalah salah satu dari:**\n\n• **Titik ujung** dari I\n• **Titik stasioner** dari f; yakni titik di mana f\'(c) = 0, atau\n• **Titik singular** dari f; yakni titik di mana f\'(c) tidak ada',
      icon: Zap,
      delay: 2000
    },
    {
      type: 'bot',
      message: '**Langkah-langkah Mencari Nilai Ekstrim:**\n\n1️⃣ Tentukan **domain** fungsi\n2️⃣ Cari **titik kritis** (stasioner dan singular)\n3️⃣ Evaluasi fungsi di **titik kritis** dan **titik ujung**\n4️⃣ Bandingkan semua nilai untuk menentukan **maksimum** dan **minimum**',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: '**Ringkasan Konsep Lanjutan** 📝\n\n✅ **Teorema A**: Fungsi kontinu pada [a,b] memiliki maks-min\n✅ **Titik Kritis**: Ujung interval, stasioner (f\'=0), atau singular\n✅ **Teorema B**: Nilai ekstrim selalu terjadi di titik kritis\n✅ **Metode**: Evaluasi fungsi di semua titik kritis',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: 'Luar biasa! Sekarang kita sudah memahami **teorema fundamental** tentang keberadaan nilai maksimum dan minimum, serta **konsep titik kritis**. \n\nMari kita lihat **contoh soal** untuk menerapkan konsep-konsep ini! 📝',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: '**CONTOH SOAL DAN PEMBAHASAN** 🧮\n\n**Soal:** Fungsi f(x) = -2x³ + 3x² pada interval [-½, 2]. Hitung titik kritis, nilai maksimum, dan nilai minimum.',
      icon: Calculator,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <div class="text-center">
            <div class="text-xl font-mono text-yellow-700">
              f(x) = -2x³ + 3x² pada interval [-½, 2]
            </div>
            <div class="text-sm text-yellow-600 mt-2">
              Tentukan titik kritis, nilai maksimum, dan nilai minimum
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**PENYELESAIAN:**\n\n**Langkah 1: Identifikasi Titik Ujung**\n• Titik ujung: x = -½, x = 2',
      icon: Target,
      delay: 1500
    },
    {
      type: 'bot',
      message: '**Langkah 2: Cari Titik Stasioner**\n\nTurunan: f\'(x) = -6x² + 6x = 0',
      icon: Calculator,
      delay: 1200,
      hasMath: true,
      mathContent: `
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div class="text-center">
            <div class="text-lg font-mono text-blue-700">
              f'(x) = -6x² + 6x = 0
            </div>
            <div class="text-sm text-blue-600 mt-2">
              Faktorkan: x(-6x + 6) = 0
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Penyelesaian persamaan:**\n\nx(-6x + 6) = 0\n\n**Solusi:** x = 0, x = 1',
      icon: Zap,
      delay: 1500,
      hasMath: true,
      mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-green-700">
              Titik Stasioner: x = 0 dan x = 1
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Langkah 3: Evaluasi Fungsi**\n\nHitung f(x) di semua titik kritis:',
      icon: Calculator,
      delay: 1200,
      hasMath: true,
      mathContent: `
        <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div class="space-y-2">
            <div class="text-lg font-mono text-purple-700">
              f(-½) = -2(-½)³ + 3(-½)² = ¼ + ¾ = 1
            </div>
            <div class="text-lg font-mono text-purple-700">
              f(0) = -2(0)³ + 3(0)² = 0
            </div>
            <div class="text-lg font-mono text-purple-700">
              f(1) = -2(1)³ + 3(1)² = -2 + 3 = 1
            </div>
            <div class="text-lg font-mono text-purple-700">
              f(2) = -2(2)³ + 3(2)² = -16 + 12 = -4
            </div>
          </div>
        </div>
      `
    },
    {
      type: 'bot',
      message: '**Langkah 4: Bandingkan Nilai**\n\nDari evaluasi di atas:',
      icon: TrendingUp,
      delay: 1500,
      hasMath: true,
      mathContent: `
        <div class="bg-gradient-to-r from-red-50 to-green-50 p-4 rounded-lg border-2 border-gray-300">
          <div class="grid grid-cols-2 gap-4">
            <div class="text-center">
              <div class="text-2xl font-bold text-red-600">MAKSIMUM</div>
              <div class="text-lg font-mono text-red-700">f(-½) = f(1) = 1</div>
              <div class="text-sm text-red-600">Terjadi di x = -½ dan x = 1</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-green-600">MINIMUM</div>
              <div class="text-lg font-mono text-green-700">f(2) = -4</div>
              <div class="text-sm text-green-600">Terjadi di x = 2</div>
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
      imageUrl: '/max-min-3.jpg'
    },
    {
      type: 'bot',
      message: '**KESIMPULAN:**\n\n✅ **Nilai maksimum** adalah **1** (di x = -½ dan x = 1)\n✅ **Nilai minimum** adalah **-4** (di x = 2)\n✅ **Titik kritis** yang ditemukan: ujung interval dan titik stasioner\n✅ **Metode** evaluasi di semua titik kritis berhasil diterapkan',
      icon: CheckCircle,
      delay: 2500
    },
    {
      type: 'bot',
      message: 'Sempurna! Kita telah berhasil menerapkan **teorema dan metode** yang dipelajari untuk menyelesaikan masalah optimasi konkret. \n\nSekarang Anda sudah siap untuk menghadapi **berbagai masalah optimasi** dalam kalkulus! 🎯🚀',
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