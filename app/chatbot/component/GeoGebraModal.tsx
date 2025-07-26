import React from "react";
import GeoGebraPage from "../../grafik/page";

const GeoGebraModal = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="bg-white rounded-xl shadow-2xl w-full h-full max-w-[100vw] max-h-[100vh] flex flex-col p-2 my-4 md:my-8">
      <div className="flex justify-between items-center px-4 py-2 border-b">
        <span className="font-bold text-blue-700">GeoGebra Visualizer</span>
        <button onClick={onClose} className="rounded-full p-1 hover:bg-gray-200">
          <span className="text-xl font-bold">&times;</span>
        </button>
      </div>
      <div className="flex-1 overflow-auto">
        <GeoGebraPage />
      </div>
    </div>
  </div>
);

export default GeoGebraModal;
