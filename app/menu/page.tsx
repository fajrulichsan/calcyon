'use client';

import React, { useState } from 'react';
import { 
  MessageCircle, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  BarChart3, 
  MessageSquare, 
  Home, 
  Send,
  Bot,
  Sparkles,
  Calculator,
  Brain,
  LucideIcon
} from 'lucide-react';

interface MenuItem {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  description: string;
}

const CalcyonChatbotMenu: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    {
      id: 'chatbot',
      title: 'Chatbot AI untuk Belajar',
      subtitle: 'Aplikasi Turunan',
      icon: MessageCircle,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      description: 'Tanya jawab interaktif dengan AI untuk memahami konsep kalkulus'
    },
    {
      id: 'materi',
      title: 'Materi Pembelajaran',
      subtitle: 'Konten Lengkap',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      description: 'Akses semua materi kalkulus dari dasar hingga lanjutan'
    },
    {
      id: 'soal',
      title: 'Latihan Soal dan Pembahasan',
      subtitle: 'Praktik Mandiri',
      icon: FileText,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
      description: 'Kumpulan soal latihan dengan pembahasan detail'
    },
    {
      id: 'kuis',
      title: 'Kuis',
      subtitle: 'Evaluasi Pemahaman',
      icon: HelpCircle,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600',
      description: 'Uji pemahaman dengan kuis interaktif'
    },
    {
      id: 'simulasi',
      title: 'Simulasi Grafik Interaktif',
      subtitle: 'Visualisasi Konsep',
      icon: BarChart3,
      color: 'bg-gradient-to-br from-red-500 to-red-600',
      description: 'Eksplorasi grafik fungsi secara interaktif'
    },
    {
      id: 'diskusi',
      title: 'Diskusi Bareng Calcyon',
      subtitle: 'Bantuan Personal',
      icon: MessageSquare,
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
      description: 'Diskusi langsung dengan asisten AI Calcyon'
    }
  ];

  const handleMenuClick = (menuId: string) => {
    setIsAnimating(true);
    setSelectedMenu(menuId);
    
    setTimeout(() => {
      setIsAnimating(false);
      window.location.href = `/chatbot`;
    }, 300);
  };

  const resetSelection = () => {
    setSelectedMenu(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-2xl mb-6 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full -translate-x-8 translate-y-8"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">Selamat Datang di Calcyon</h1>
                <Bot className="w-8 h-8 text-blue-200" />
              </div>
              <p className="text-blue-100 text-sm">Your Calculus Learning Companion</p>
              
              {/* Mascot */}
              <div className="flex items-center mt-4 p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mr-3">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">Calcyon AI</p>
                  <p className="text-blue-100 text-xs">Siap membantu belajar kalkulus!</p>
                </div>
                <Sparkles className="w-5 h-5 text-yellow-300 ml-auto animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isSelected = selectedMenu === item.id;
            
            return (
              <div
                key={item.id}
                className={`transform transition-all duration-300 ${
                  isAnimating && isSelected ? 'scale-105' : 'scale-100'
                } ${isSelected ? 'ring-4 ring-blue-300' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  onClick={() => handleMenuClick(item.id)}
                  className={`${item.color} rounded-2xl p-4 shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 group relative overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-white/10 transform rotate-12 scale-150 group-hover:rotate-6 transition-transform duration-500"></div>
                  
                  <div className="relative z-10 flex items-center">
                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg group-hover:text-blue-50 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                    
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <Send className="w-4 h-4 text-white transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  
                  {/* Expanded Description */}
                  <div className={`mt-4 transition-all duration-300 ${
                    isSelected ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}>
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                      <p className="text-white/90 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <button
              onClick={resetSelection}
              className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full hover:bg-blue-200 transition-colors"
            >
              <Home className="w-6 h-6 text-blue-600" />
            </button>
            
            <div className="flex-1 mx-4">
              <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center">
                <Brain className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-600 text-sm">Pilih menu untuk mulai</span>
              </div>
            </div>
            
            <button className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors shadow-lg">
              <MessageCircle className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Spacing for fixed bottom nav */}
        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default CalcyonChatbotMenu;