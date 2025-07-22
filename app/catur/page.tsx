'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Send, BookOpen, Trophy, Clock, CheckCircle, XCircle, Brain, Sparkles } from 'lucide-react';

interface Question {
  id: number;
  type: 'multiple_choice' | 'essay';
  question: string;
  options?: string[];
  correct?: number;
  explanation?: string;
  rubric?: string;
}

interface UserAnswer {
  questionId: number;
  answer: string | number;
  isCorrect: boolean | null;
}

interface Message {
  id: number;
  content: string | QuestionContent | ResultContent;
  isBot: boolean;
  type: 'text' | 'question' | 'result';
  timestamp: string;
}

interface QuestionContent {
  question: string;
  options?: string[];
  questionNumber: number;
  totalQuestions: number;
  type: 'multiple_choice' | 'essay';
}

interface ResultContent {
  score: number;
  total: number;
  percentage: number;
  timeUsed: number;
  type: 'result';
}

const QuizChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 menit
  const [timerActive, setTimerActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Bank soal matematika dengan campuran pilihan ganda dan essay
  const questions: Question[] = [
    {
      id: 1,
      type: 'multiple_choice',
      question: 'Berapa hasil dari 15 × 8 + 25?',
      options: ['145', '155', '165', '175'],
      correct: 0,
      explanation: '15 × 8 = 120, kemudian 120 + 25 = 145'
    },
    {
      id: 2,
      type: 'essay',
      question: 'Jelaskan langkah-langkah untuk menyelesaikan persamaan linear 2x + 5 = 13! Berikan penjelasan yang detail untuk setiap langkah.',
      rubric: 'Jawaban yang baik harus mencakup: isolasi variabel x, operasi yang sama di kedua sisi, dan perhitungan yang benar (x = 4).'
    },
    {
      id: 3,
      type: 'multiple_choice',
      question: 'Jika sebuah segitiga memiliki sisi 3 cm, 4 cm, dan 5 cm, maka luas segitiga tersebut adalah...',
      options: [
        '6 cm²',
        '12 cm²',
        '10 cm²',
        '15 cm²'
      ],
      correct: 0,
      explanation: 'Segitiga dengan sisi 3, 4, 5 adalah segitiga siku-siku. Luas = ½ × alas × tinggi = ½ × 3 × 4 = 6 cm²'
    },
    {
      id: 4,
      type: 'essay',
      question: 'Sebuah toko memberikan diskon 20% untuk semua barang. Jika harga asli sepatu adalah Rp 250.000, berapa harga setelah diskon? Jelaskan cara perhitungannya!',
      rubric: 'Jawaban yang baik harus menunjukkan: perhitungan diskon (20% × 250.000 = 50.000), harga akhir (250.000 - 50.000 = 200.000), dan penjelasan yang logis.'
    },
    {
      id: 5,
      type: 'multiple_choice',
      question: 'Nilai dari √144 + 2³ adalah...',
      options: ['20', '18', '16', '14'],
      correct: 0,
      explanation: '√144 = 12 dan 2³ = 8, jadi 12 + 8 = 20'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !quizCompleted) {
      handleQuizComplete();
    }
  }, [timeLeft, timerActive, quizCompleted]);

  const addMessage = (content: string | QuestionContent | ResultContent, isBot: boolean = false, type: 'text' | 'question' | 'result' = 'text') => {
    const newMessage: Message = {
      id: Date.now(),
      content,
      isBot,
      type,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const simulateTyping = (callback: () => void) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, 1500);
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setTimerActive(true);
    simulateTyping(() => {
      addMessage('🎯 Quiz Matematika dimulai! Kamu memiliki 5 menit untuk menyelesaikan 5 soal. Hitung dengan teliti! 🧮✨', true);
      setTimeout(() => showQuestion(0), 1000);
    });
  };

  const showQuestion = (questionIndex: number) => {
    const question = questions[questionIndex];
    const questionNumber = questionIndex + 1;
    
    if (question.type === 'multiple_choice') {
      const questionContent: QuestionContent = {
        question: question.question,
        options: question.options,
        questionNumber,
        totalQuestions: questions.length,
        type: 'multiple_choice'
      };
      addMessage(questionContent, true, 'question');
    } else {
      const questionContent: QuestionContent = {
        question: question.question,
        questionNumber,
        totalQuestions: questions.length,
        type: 'essay'
      };
      addMessage(questionContent, true, 'question');
    }
  };

  const handleAnswer = (answer: string | number, isOption: boolean = false) => {
    const question = questions[currentQuestion];
    const newAnswer: UserAnswer = {
      questionId: question.id,
      answer,
      isCorrect: question.type === 'multiple_choice' ? answer === question.correct : null
    };
    
    setUserAnswers(prev => [...prev, newAnswer]);
    
    if (isOption && question.options) {
      addMessage(`Pilihan: ${question.options[answer as number]}`, false);
    } else {
      addMessage(answer as string, false);
    }

    if (question.type === 'multiple_choice') {
      const isCorrect = answer === question.correct;
      if (isCorrect) {
        setScore(prev => prev + 1);
        simulateTyping(() => {
          addMessage('✅ Benar! ' + (question.explanation || ''), true);
          proceedToNext();
        });
      } else {
        simulateTyping(() => {
          addMessage('❌ Kurang tepat. ' + (question.explanation || ''), true);
          proceedToNext();
        });
      }
    } else {
      simulateTyping(() => {
        addMessage('📝 Jawaban essay kamu sudah diterima! Mari lanjut ke soal berikutnya.', true);
        proceedToNext();
      });
    }
  };

  const proceedToNext = () => {
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        showQuestion(currentQuestion + 1);
      } else {
        handleQuizComplete();
      }
    }, 2000);
  };

  const handleQuizComplete = () => {
    setQuizCompleted(true);
    setTimerActive(false);
    const mcQuestions = questions.filter(q => q.type === 'multiple_choice').length;
    const percentage = Math.round((score / mcQuestions) * 100);
    
    simulateTyping(() => {
      addMessage({
        score,
        total: mcQuestions,
        percentage,
        timeUsed: 300 - timeLeft,
        type: 'result'
      } as ResultContent, true, 'result');
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;
    
    if (!quizStarted) {
      addMessage(currentInput, false);
      setCurrentInput('');
      
      if (currentInput.toLowerCase().includes('mulai') || currentInput.toLowerCase().includes('start')) {
        startQuiz();
      } else {
        simulateTyping(() => {
          addMessage('👋 Halo! Selamat datang di Math Quiz Bot! 🤖🧮\n\nAyo tingkatkan kemampuan matematika kamu dengan 5 soal yang menarik dan menantang!\n\nKetik "mulai" untuk memulai quiz matematika.', true);
        });
      }
    } else if (!quizCompleted) {
      const question = questions[currentQuestion];
      if (question.type === 'essay') {
        handleAnswer(currentInput);
        setCurrentInput('');
      }
    }
  };

  const QuestionComponent = ({ content }: { content: QuestionContent }) => {
    if (content.type === 'multiple_choice') {
      return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="text-blue-600" size={24} />
            <span className="font-bold text-blue-800">Soal {content.questionNumber}/{content.totalQuestions}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{content.question}</h3>
          <div className="grid gap-3">
            {content.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index, true)}
                className="p-4 text-left bg-white hover:bg-blue-50 border-2 border-blue-200 hover:border-blue-400 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-sm"
              >
                <span className="font-medium text-blue-600 mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    } else {
      return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-200 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="text-green-600" size={24} />
            <span className="font-bold text-green-800">Soal Essay {content.questionNumber}/{content.totalQuestions}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{content.question}</h3>
          <div className="bg-white p-4 rounded-xl border border-green-200">
            <p className="text-sm text-green-700">💡 Tip: Berikan jawaban yang lengkap dan jelas!</p>
          </div>
        </div>
      );
    }
  };

  const ResultComponent = ({ content }: { content: ResultContent }) => {
    const getGrade = (percentage: number) => {
      if (percentage >= 90) return { grade: 'A', color: 'text-green-600', emoji: '🏆' };
      if (percentage >= 80) return { grade: 'B', color: 'text-blue-600', emoji: '🎉' };
      if (percentage >= 70) return { grade: 'C', color: 'text-yellow-600', emoji: '👍' };
      if (percentage >= 60) return { grade: 'D', color: 'text-orange-600', emoji: '💪' };
      return { grade: 'E', color: 'text-red-600', emoji: '📚' };
    };

    const gradeInfo = getGrade(content.percentage);

    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200 shadow-lg">
        <div className="text-center">
          <Trophy className="mx-auto mb-4 text-purple-600" size={48} />
          <h3 className="text-2xl font-bold text-purple-800 mb-4">🎊 Quiz Selesai! 🎊</h3>
          
          <div className="bg-white p-6 rounded-xl shadow-inner mb-4">
            <div className="text-4xl font-bold text-purple-600 mb-2">{gradeInfo.emoji}</div>
            <div className={`text-3xl font-bold mb-2 ${gradeInfo.color}`}>{content.score}/{content.total}</div>
            <div className="text-xl font-semibold text-gray-700">Nilai: {gradeInfo.grade} ({content.percentage}%)</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Clock className="mx-auto mb-1 text-blue-600" size={20} />
              <div className="font-semibold">Waktu Digunakan</div>
              <div>{formatTime(content.timeUsed)}</div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="mx-auto mb-1 text-green-600" size={20} />
              <div className="font-semibold">Soal Benar</div>
              <div>{content.score} soal</div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
            <Sparkles className="inline mr-2 text-purple-600" size={20} />
            <span className="font-medium text-purple-800">
              {content.percentage >= 80 ? 'Luar biasa! Kamu sangat pintar!' : 
               content.percentage >= 60 ? 'Bagus! Terus belajar ya!' : 
               'Jangan menyerah! Belajar lagi dan coba lagi!'}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl h-screen max-h-[100vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 p-6 text-white flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <Brain className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Math Quiz Bot</h1>
                <p className="text-blue-100">Asisten belajar matematika</p>
              </div>
            </div>
            
            {timerActive && (
              <div className="bg-white/20 px-4 py-2 rounded-full flex items-center gap-2">
                <Clock size={20} />
                <span className="font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {quizStarted && !quizCompleted && (
          <div className="bg-gray-100 p-4 flex-shrink-0">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Progress Quiz</span>
              <span className="text-sm font-medium text-gray-600">{currentQuestion + 1}/{questions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-8 rounded-2xl max-w-md mx-auto">
                <Brain className="mx-auto mb-4 text-purple-600" size={48} />
                <h2 className="text-xl font-bold text-gray-800 mb-2">Selamat Datang di Math Quiz Bot!</h2>
                <p className="text-gray-600 mb-4">Siap mengasah kemampuan matematika dengan quiz interaktif?</p>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <p className="text-sm text-gray-700">
                    <strong>Yang akan kamu pelajari:</strong><br/>
                    • Operasi hitung dasar & kombinasi<br/>
                    • Persamaan linear<br/>
                    • Geometri (luas & keliling)<br/>
                    • Akar kuadrat & pangkat<br/>
                    • Soal cerita matematika
                  </p>
                </div>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-2xl lg:max-w-3xl xl:max-w-4xl w-full ${message.isBot ? 'bg-white border-2 border-gray-200' : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'} rounded-2xl p-6 shadow-lg`}>
                {message.type === 'question' ? (
                  <QuestionComponent content={message.content as QuestionContent} />
                ) : message.type === 'result' ? (
                  <ResultComponent content={message.content as ResultContent} />
                ) : (
                  <div>
                    <p className="whitespace-pre-wrap text-base leading-relaxed">{typeof message.content === 'string' ? message.content : 'Content not displayable'}</p>
                    <p className="text-xs opacity-70 mt-3">{message.timestamp}</p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg max-w-md">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                  <span className="text-sm text-gray-500">Bot sedang mengetik...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t-2 border-gray-100 flex-shrink-0">
          <div className="flex gap-3">
            <input
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={
                !quizStarted ? 'Ketik "mulai" untuk memulai quiz...' :
                quizCompleted ? 'Quiz sudah selesai!' :
                questions[currentQuestion]?.type === 'essay' ? 'Tulis jawaban essay kamu di sini...' :
                'Pilih salah satu opsi di atas...'
              }
              disabled={quizCompleted || (quizStarted && questions[currentQuestion]?.type === 'multiple_choice')}
              className="flex-1 p-4 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed text-gray-800"
            />
            <button
              onClick={handleSendMessage}
              disabled={!currentInput.trim() || quizCompleted || (quizStarted && questions[currentQuestion]?.type === 'multiple_choice')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4 rounded-xl hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizChatbot;