'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import GeoGebraModal from '../chatbot/component/GeoGebraModal';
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
  User,
  LogOut,
  CheckCircle
} from 'lucide-react';
import Copyright from '../chatbot/component/Copyright';

interface MenuItem {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  description: string;
  directLink?: string;
}

type UserData = {
  id: number;
  fullName: string;
  email: string;
  username: string;
};

const CalcyonChatbotMenu: React.FC = () => {
  useAuth(); // Protect this page - redirect to login if not authenticated
  const router = useRouter();
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [showGeoGebraModal, setShowGeoGebraModal] = useState(false);

  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
      } catch (err) {
        console.error('Failed to parse calcyon_user from localStorage:', err);
      }
    }
  }, []);


  const menuItems: MenuItem[] = [
    {
      id: 'materi',
      title: 'Materi Pembelajaran',
      subtitle: 'Konten Lengkap',
      icon: BookOpen,
      color: 'bg-gradient-to-br from-green-400 to-teal-500',
      description: 'Akses semua materi kalkulus dari dasar hingga lanjutan',
      directLink: 'materi'
    },
    {
      id: 'soal',
      title: 'Latihan Soal dan Pembahasan',
      subtitle: 'Praktik Mandiri',
      icon: FileText,
      color: 'bg-gradient-to-br from-purple-400 to-indigo-500',
      description: 'Kumpulan soal latihan dengan pembahasan detail',
      directLink: 'latihan'
    },
    // {
    //   id: 'kuis',
    //   title: 'Kuis',
    //   subtitle: 'Evaluasi Pemahaman',
    //   icon: HelpCircle,
    //   color: 'bg-gradient-to-br from-orange-400 to-red-500',
    //   description: 'Uji pemahaman dengan kuis interaktif',
    //   directLink: 'kuis'
    // },
    {
      id: 'simulasi',
      title: 'Simulasi Grafik Interaktif',
      subtitle: 'Visualisasi Konsep',
      icon: BarChart3,
      color: 'bg-gradient-to-br from-red-400 to-pink-500',
      description: 'Eksplorasi grafik fungsi secara interaktif',
    },
    {
      id: 'diskusi',
      title: 'Diskusi Bareng Calcyon',
      subtitle: 'Bantuan Personal',
      icon: MessageSquare,
      color: 'bg-gradient-to-br from-indigo-400 to-purple-500',
      description: 'Diskusi langsung dengan asisten AI Calcyon',
      directLink: 'chat'
    },
    {
      id: 'pretest',
      title: 'Pretest',
      subtitle: 'Penilaian Awal',
      icon: FileText,
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      description: 'Tes awal untuk mengetahui tingkat pemahaman Anda sebelum mempelajari materi',
      directLink: 'pretest'
    },
    {
      id: 'postest',
      title: 'Postest',
      subtitle: 'Penilaian Akhir',
      icon: CheckCircle,
      color: 'bg-gradient-to-br from-emerald-400 to-green-500',
      description: 'Tes akhir untuk mengukur peningkatan pemahaman Anda setelah mempelajari materi',
      directLink: 'postest'
    }
  ];

  const handleMenuClick = (item: any) => {
    setIsAnimating(true);
    setSelectedMenu(item.id);
  
    switch (item.id) {
      case 'simulasi':
        setShowGeoGebraModal(true);
        break;
  
      default:
        if (item.directLink) {
          router.push('/' + item.directLink);
        }
        break;
    }
  
    setIsAnimating(false); 
  };

  const handleSimulasi = () => {
    
  };
  
  

  const resetSelection = () => {
    setSelectedMenu(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-cyan-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-32 w-24 h-24 bg-indigo-500 rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-teal-500 rounded-full animate-pulse delay-3000"></div>
      </div>

      <div className="max-w-md mx-auto relative">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-2xl mb-6 overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-blue-400 to-cyan-500 p-6 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full -translate-x-8 translate-y-8"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold">Selamat Datang di</h1>
                  <h1 className="text-2xl font-bold">Calcyon</h1>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <Bot className="w-8 h-8 text-white" />
                </div>
              </div>
              <p className="text-blue-100 text-sm font-medium">Your calculus learning companion</p>
              
              {/* Mascot */}
              <div className="flex items-center mt-4 p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/20 rounded-2xl flex items-center justify-center mr-3 border border-white/20">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">Calcyon AI</p>
                  <p className="text-blue-100 text-xs">Siap membantu belajar aplikasi kalkulus!</p>
                </div>
                <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-800 font-medium text-sm">{user?.fullName || 'Guest'}</p>
                  <p className="text-gray-500 text-xs">{user?.email || ''}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <LogOut className="w-4 h-4 text-gray-500" />
              </button>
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
                } ${isSelected ? '' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  onClick={() => handleMenuClick(item)}
                  className={`${item.color} rounded-2xl p-4 shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group relative overflow-hidden border border-white/20`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-white/10 transform rotate-12 scale-150 group-hover:rotate-6 transition-transform duration-500"></div>
                  
                  <div className="relative z-10 flex items-center">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors border border-white/20">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg group-hover:text-blue-50 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm mt-1 font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                    
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors border border-white/20">
                      <Send className="w-4 h-4 text-white transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                  
                  {/* Expanded Description */}
                  <div className={`mt-4 transition-all duration-300 ${
                    isSelected ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}>
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/20">
                      <p className="text-white/90 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <button
              onClick={resetSelection}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors border border-gray-200"
            >
              <Home className="w-6 h-6 text-gray-600" />
            </button>
            
            <div className="flex-1 mx-4">
              <div className="bg-gray-50 rounded-2xl px-4 py-3 flex items-center border border-gray-200">
                <Brain className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-600 text-sm font-medium">Pilih menu untuk mulai</span>
              </div>
            </div>
            
            <button className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 border border-blue-200">
              <MessageCircle className="w-6 h-6 text-white" />
            </button>
          </div>
          <Copyright/>

        </div>
        
        {/* Spacing for fixed bottom nav */}
        <div className="h-20"></div>
      </div>


      {showGeoGebraModal && (
          <GeoGebraModal onClose={() => setShowGeoGebraModal(false)} />
      )}

    </div>
    
  );
};

export default CalcyonChatbotMenu;