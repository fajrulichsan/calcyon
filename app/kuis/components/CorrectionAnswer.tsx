
import React from "react";
import { Bot } from "lucide-react";
import Correction from "../components/Correction"; 

const CorrectionAnswer = ({ onClose, correctionData }: { 
    onClose: () => void; 
    correctionData?: {
      soal: string;
      tahap: string;
      kunciJawabanFile: string;
      materi: string;
      no: number
    }
  }) => (
  <div className="fixed inset-0 z-50 bg-gray-400 flex items-center justify-center">
    <div className="w-full h-full p-2 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl w-full h-full max-w-[100vw] max-h-[100vh] flex flex-col">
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
        <div className="flex-1 overflow-hidden">
          <Correction correctionData={correctionData} onClose={onClose}/>
        </div>
      </div>
    </div>
  </div>
);

export default CorrectionAnswer;
