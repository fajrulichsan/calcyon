import React from "react";
import { HelpCircle } from "lucide-react";

interface HelpButtonProps {
  onClick: () => void;
}

const HelpButton: React.FC<HelpButtonProps> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="fixed top-2 right-2 bg-gradient-to-br from-green-500 to-blue-500 text-white p-3 rounded-full shadow-xl hover:scale-110 transition-all z-50 flex items-center"
    aria-label="Bantuan"
  >
    <HelpCircle className="w-6 h-6" />
  </button>
);

export default HelpButton;
