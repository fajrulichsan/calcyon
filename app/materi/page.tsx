'use client';

import React, { useState } from 'react';
import { 
  BookOpen, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  Globe,
  ArrowLeft,
  Play,
  CheckCircle,
  Clock,
  Star,
  Calculator,
  Bot,
  Home,
  User
} from 'lucide-react';

interface MaterialItem {
  id: string;
  title: string;
  description: string;
  difficulty: 'Dasar' | 'Menengah' | 'Lanjutan';
  duration: string;
  progress: number;
  isCompleted: boolean;
  icon: any;
  color: string;
  link?: string; 
}

const CalcyonMaterialSelection: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const materialItems: MaterialItem[] = [
    {
      id: 'chatbot',
      title: 'Maksimum dan Minimum',
      description: 'Pelajari cara mencari nilai maksimum dan minimum fungsi menggunakan turunan',
      difficulty: 'Dasar',
      duration: '45 menit',
      progress: 0,
      isCompleted: false,
      icon: TrendingUp,
      color: 'bg-gradient-to-br from-green-400 to-teal-500',
      link : '/chatbot/maxmin'
    },
    {
      id: 'kemonotonan',
      title: 'Kemonotonan dan Kecekungan',
      description: 'Memahami sifat naik-turun dan kecekungan fungsi dengan turunan',
      difficulty: 'Menengah',
      duration: '60 menit',
      progress: 0,
      isCompleted: false,
      icon: TrendingDown,
      color: 'bg-gradient-to-br from-blue-400 to-cyan-500'
    },
    {
      id: 'ekstrim-lokal',
      title: 'Ekstrim Lokal & Global',
      description: 'Konsep ekstrim lokal dan global serta cara menentukannya',
      difficulty: 'Menengah',
      duration: '50 menit',
      progress: 0,
      isCompleted: false,
      icon: Activity,
      color: 'bg-gradient-to-br from-purple-400 to-indigo-500'
    },
    {
      id: 'grafik-kalkulus',
      title: 'Penggambaran Grafik dengan Kalkulus',
      description: 'Teknik menggambar grafik fungsi menggunakan informasi turunan',
      difficulty: 'Lanjutan',
      duration: '75 menit',
      progress: 0,
      isCompleted: false,
      icon: Globe,
      color: 'bg-gradient-to-br from-orange-400 to-red-500'
    }
  ];

  const handleMaterialClick = (materialId: string, link: string) => {
    setIsAnimating(true);
    setSelectedMaterial(materialId);
    
    setTimeout(() => {
      setIsAnimating(false);
      if (materialId === 'chatbot') {
          window.location.href = `${link}`;
      }
    }, 300);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Dasar':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Menengah':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Lanjutan':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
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
          <div className="bg-gradient-to-r from-green-400 to-teal-500 p-6 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full -translate-x-8 translate-y-8"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={() => window.history.back()}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-white" />
                </button>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h1 className="text-2xl font-bold mb-2">Materi Pembelajaran</h1>
              <p className="text-green-100 text-sm font-medium">Pilih topik yang ingin dipelajari</p>
              
              {/* Progress Overview */}
              <div className="flex items-center mt-4 p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/20 rounded-2xl flex items-center justify-center mr-3 border border-white/20">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">Progress Belajar</p>
                  <p className="text-green-100 text-xs">1 dari 4 materi selesai</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-lg">25%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Material Items */}
        <div className="space-y-4">
          {materialItems.map((item, index) => {
            const Icon = item.icon;
            const isSelected = selectedMaterial === item.id;
            
            return (
              <div
                key={item.id}
                className={`transform transition-all duration-300 ${
                  isAnimating && isSelected ? 'scale-105' : 'scale-100'
                } ${isSelected ? '' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100">
                  <div className="flex items-start">
                    <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mr-4 shadow-md`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-800 font-semibold text-lg">{item.title}</h3>
                        {item.isCompleted && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                        {item.description}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(item.difficulty)}`}>
                          {item.difficulty}
                        </span>
                        <div className="flex items-center text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-xs">{item.duration}</span>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      {/* <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-500">Progress</span>
                          <span className="text-xs font-medium text-gray-700">{item.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div> */}
                      
                      {/* Action Button */}
                      <button
                        onClick={() => handleMaterialClick(item.id, item.link || '')}
                        className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {item.progress === 0 ? 'Mulai Belajar' : item.isCompleted ? 'Ulangi Materi' : 'Lanjutkan'}
                      </button>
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
              onClick={() => window.location.href = '/menu'}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors border border-gray-200"
            >
              <Home className="w-6 h-6 text-gray-600" />
            </button>
            
            <div className="flex-1 mx-4">
              <div className="bg-gray-50 rounded-2xl px-4 py-3 flex items-center border border-gray-200">
                <Bot className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-600 text-sm font-medium">Pilih materi untuk memulai</span>
              </div>
            </div>
            
            <button className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl hover:from-green-600 hover:to-teal-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              <User className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Spacing for fixed bottom nav */}
        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default CalcyonMaterialSelection;