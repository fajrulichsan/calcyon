import React from "react";

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => (
  <div className="bg-gray-50 px-4 py-2 border-t border-gray-100">
    <div className="flex items-center justify-between text-sm text-gray-600">
      <span>
        Progress: {Math.min(current + 1, total)}/{total}
      </span>
      <div className="w-32 bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${(Math.min(current + 1, total) / total) * 100}%` }}
        ></div>
      </div>
    </div>
  </div>
);

export default ProgressBar;
