import React from "react";
import { Bot } from "lucide-react";

interface CalcyonHeaderProps {
  title?: string;
  subtitle?: string;
}

const CalcyonHeader: React.FC<CalcyonHeaderProps> = ({
  title = "Calcyon AI",
  subtitle = "Pembelajaran Kalkulus: Maksimum dan Minimum",
}) => (
  <div className="bg-white shadow-lg border-b border-gray-200 px-6 py-4">
    <div className="flex items-center">
      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mr-3">
        <Bot className="w-6 h-6 text-white" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      <div className="ml-auto"></div>
    </div>
  </div>
);

export default CalcyonHeader;
