'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import ChatWithGPTModal from '../../chatbot/component/ChatWithGPTModal';
import GeoGebraModal from '../../chatbot/component/GeoGebraModal';
import TypingIndicator from '../../chatbot/component/TypingIndicator';
import PopoverModal from "../../chatbot/component/PopoverModal";
import ProgressBar from "../../chatbot/component/ProgressBar";
import HelpButton from "../../chatbot/component/HelpButton";
import CalcyonHeader from "../../chatbot/component/CalcyonHeader";
import BottomActionBar from "../../chatbot/component/BottomActionBar";
import learningContent from '../../chatbot/data/latihan/monoton';

import {
  CheckCircle,
  Lightbulb
} from "lucide-react";
import CorrectionAnswer from '../../chatbot/component/CorrectionAnswer';
import Copyright from '@/app/chatbot/component/Copyright';


interface LearningContent {
  type: 'bot';
  message: string;
  icon: React.ComponentType<any>;
  delay: number;
  hasImage?: boolean;
  imageUrl?: string;
  hasMath?: boolean;
  mathContent?: string;
  hasAnswerButton?: boolean;
  correctionData?: {
    soal: string;
    tahap: string;
    kunciJawabanFile: string;
  }
}

const CalcyonLearningChatbot: React.FC = () => {
  useAuth(); // Protect this page - redirect to login if not authenticated
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showNextButton, setShowNextButton] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<LearningContent[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showGPTModal, setShowGPTModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showGeoGebraModal, setShowGeoGebraModal] = useState(false);
  const [isAnswerModalOpen, setIsAnswerModalOpen] = useState(false);
  const [correctionData, setCorrectionData] = useState<any>(null);

  const handleAnswerClick = (correctionData?: any) => {
    setCorrectionData(correctionData);
    setIsAnswerModalOpen(true);
  };
  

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
    }else{
      window.location.href = '/latihan';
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
      <CalcyonHeader
        title="Calcyon AI"
        subtitle="Pembelajaran Kalkulus: Maksimum dan Minimum"
      />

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

                  {item.hasAnswerButton && (
                    <div className="mt-4 flex justify-center">
                    <button
                      onClick={() => handleAnswerClick(item.correctionData)}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 flex items-center space-x-2 shadow-lg"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>JAWAB</span>
                    </button>
                  </div>)
                  }


                </div>
                <div className="text-xs text-gray-500 mt-1 ml-2">
                  Calcyon • Baru saja
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Input/Action Area */}
      <BottomActionBar
        currentStep={currentStep}
        totalSteps={learningContent.length}
        showNextButton={showNextButton}
        onNext={handleNext}
      />

      {/* Progress Indicator */}
      <ProgressBar current={currentStep} total={learningContent.length} />

      {/* Help Button */}
      <HelpButton onClick={() => setShowModal(!showModal)} />

      {/* Modal: Popover style */}
      {showModal && (
        <PopoverModal
          onChatGPT={() => {
            setShowModal(false);
            setShowGPTModal(true);
          }}
          onGeoGebra={() => {
            setShowModal(false);
            setShowGeoGebraModal(true);
          }}
        />
      )}

      {showGPTModal && (
          <ChatWithGPTModal onClose={() => setShowGPTModal(false)} />
        )}

      {showGeoGebraModal && (
          <GeoGebraModal onClose={() => setShowGeoGebraModal(false)} />
      )}

    {isAnswerModalOpen && (
      <CorrectionAnswer 
        onClose={() => setIsAnswerModalOpen(false)} 
        correctionData={correctionData}
      />
    )}

    <Copyright/>
    </div>

    
  );
};

export default CalcyonLearningChatbot;