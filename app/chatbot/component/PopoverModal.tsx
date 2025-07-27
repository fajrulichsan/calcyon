import React from "react";

interface PopoverModalProps {
  onChatGPT: () => void;
  onGeoGebra: () => void;
  onClose?: () => void; 
}

const PopoverModal: React.FC<PopoverModalProps> = ({
  onChatGPT,
  onGeoGebra,
}) => (
  <div className="fixed top-16 right-2 z-50 bg-white rounded-2xl shadow-2xl p-4 flex flex-col gap-3 w-52 animate-fadeIn">
    <button
      onClick={onChatGPT}
      className="w-full bg-blue-500 text-white font-semibold py-2 rounded-xl hover:bg-blue-600 transition"
    >
      Tanya Calcyon
    </button>
    <button
      onClick={onGeoGebra}
      className="w-full bg-green-500 text-white font-semibold py-2 rounded-xl hover:bg-green-600 transition"
    >
      GeoGebra
    </button>
  </div>
);

export default PopoverModal;
