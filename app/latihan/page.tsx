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
  User,
  Target,
  Trophy
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Copyright from '../chatbot/component/Copyright';

interface PracticeItem {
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
  questionsCount: number;
  bestScore?: number;
}

const CalcyonPracticeSelection: React.FC = () => {
  useAuth(); // Protect this page - redirect to login if not authenticated
  const [selectedPractice, setSelectedPractice] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const practiceItems: PracticeItem[] = [
    {
      id: 'practice-maxmin',
      title: 'Latihan Maksimum dan Minimum',
      description: 'Kerjakan soal-soal mencari nilai maksimum dan minimum fungsi',
      difficulty: 'Dasar',
      duration: '30 menit',
      progress: 75,
      isCompleted: false,
      icon: TrendingUp,
      color: 'bg-gradient-to-br from-green-400 to-teal-500',
      link: '/latihan/maxmin',
      questionsCount: 15,
      bestScore: 85
    },
    {
      id: 'practice-kemonotonan',
      title: 'Latihan Kemonotonan dan Kecekungan',
      description: 'Soal-soal tentang analisis naik-turun dan kecekungan fungsi',
      difficulty: 'Menengah',
      duration: '45 menit',
      progress: 40,
      isCompleted: false,
      icon: TrendingDown,
      color: 'bg-gradient-to-br from-blue-400 to-cyan-500',
      link: '/latihan/monoton',
      questionsCount: 20,
      bestScore: 72
    },
    {
      id: 'practice-ekstrim',
      title: 'Latihan Ekstrim Lokal & Ekstrim Pada Interval',
      description: 'Berlatih menentukan titik ekstrim lokal dan ekstrim pada interval',
      difficulty: 'Menengah',
      duration: '40 menit',
      progress: 60,
      isCompleted: false,
      icon: Activity,
      color: 'bg-gradient-to-br from-purple-400 to-indigo-500',
      link: '/latihan/extrim',
      questionsCount: 18,
      bestScore: 90
    },
    {
      id: 'practice-grafik',
      title: 'Aplikasi Soal Praktis',
      description: 'Implementasi teori untuk menjawab permasalahan soal praktis',
      difficulty: 'Lanjutan',
      duration: '60 menit',
      progress: 20,
      isCompleted: false,
      icon: Globe,
      color: 'bg-gradient-to-br from-orange-400 to-red-500',
      link: '/latihan/soal-praktis',
      questionsCount: 12,
      bestScore: 65
    }
  ];

  const handlePracticeClick = (practiceId: string, link: string) => {
    setIsAnimating(true);
    setSelectedPractice(practiceId);
    
    setTimeout(() => {
      setIsAnimating(false);
      window.location.href = `${link}`;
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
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
                  <Target className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h1 className="text-2xl font-bold mb-2">Latihan Soal</h1>
              <p className="text-green-100 text-sm font-medium">Asah kemampuan dengan berbagai soal</p>
              
              {/* Progress Overview */}
              <div className="flex items-center mt-4 p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/20 rounded-2xl flex items-center justify-center mr-3 border border-white/20">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">Skor Tertinggi</p>
                  <p className="text-green-100 text-xs">Rata-rata: 78 poin</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-lg">90</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Practice Items */}
        <div className="space-y-4">
          {practiceItems.map((item, index) => {
            const Icon = item.icon;
            const isSelected = selectedPractice === item.id;
            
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
                      {/* <div className="flex items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(item.difficulty)}`}>
                          {item.difficulty}
                        </span>
                        <div className="flex items-center text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-xs">{item.duration}</span>
                        </div>
                        <div className="flex items-center text-gray-500">
                          <BookOpen className="w-4 h-4 mr-1" />
                          <span className="text-xs">{item.questionsCount} soal</span>
                        </div>
                      </div> */}

                      {/* Score and Progress */}
                      {/* <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-1" />
                          <span className={`text-sm font-semibold ${getScoreColor(item.bestScore || 0)}`}>
                            Terbaik: {item.bestScore || 0}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-gray-700">{item.progress}% selesai</span>
                      </div> */}
                      
                      {/* Progress Bar */}
                      {/* <div className="mb-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div> */}
                      
                      {/* Action Button */}
                      <button
                        onClick={() => handlePracticeClick(item.id, item.link || '')}
                        className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {item.progress === 0 ? 'Mulai Latihan' : item.progress === 100 ? 'Mulai Latihan' : 'Mulai Latihan'}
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
                <span className="text-gray-600 text-sm font-medium">Pilih latihan untuk berlatih</span>
              </div>
            </div>
            
            <button className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl hover:from-green-600 hover:to-teal-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              <User className="w-6 h-6 text-white" />
            </button>
          </div>
          <Copyright/>
        </div>

        {/* Spacing for fixed bottom nav */}
        <div className="h-20"></div>
      </div>
    </div>
  );
};

export default CalcyonPracticeSelection;