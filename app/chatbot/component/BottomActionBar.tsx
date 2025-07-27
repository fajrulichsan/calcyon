import React from "react";
import { BookOpen, ChevronRight } from "lucide-react";

interface BottomActionBarProps {
  currentStep: number;
  totalSteps: number;
  showNextButton: boolean;
  onNext: () => void;
}

const BottomActionBar: React.FC<BottomActionBarProps> = ({
  currentStep,
  totalSteps,
  showNextButton,
  onNext,
}) => (
  <div className="bg-white border-t border-gray-200 p-4">
    <div className="flex items-center space-x-4">
      <div className="flex-1">
        <div className="bg-gray-100 rounded-full px-4 py-3 flex items-center">
          <BookOpen className="w-5 h-5 text-gray-500 mr-2" />
          <span className="text-gray-600 text-sm">
            {currentStep < totalSteps - 1
              ? "Klik 'Next' untuk lanjut .."
              : "Selesai !!"}
          </span>
        </div>
      </div>
      {showNextButton && (
        <button
          onClick={onNext}
          // disabled={currentStep >= totalSteps - 1}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span className="font-medium">
            {currentStep < totalSteps - 1 ? "Next" : "Selesai"}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

export default BottomActionBar;
