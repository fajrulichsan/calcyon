'use client';

import { useState } from 'react';

export default function GeoGebraPage() {
  const [currentFunction, setCurrentFunction] = useState('f(x) = x');

  // Base GeoGebra URL with parameters - hide toolbar and keyboard
  const geogebraUrl = `https://www.geogebra.org/graphing?command=${encodeURIComponent(currentFunction)}&showToolBar=false&showAlgebraInput=false&showMenuBar=false&showResetIcon=false&enableRightClick=false&enableLabelDrags=false&showZoomButtons=true&showFullscreenButton=true&borderColor=transparent&playButton=false`;

  const predefinedFunctions = [
    { name: 'Linear', func: 'f(x) = x', color: 'red' },
    { name: 'Quadratic', func: 'g(x) = x^2', color: 'green' },
    { name: 'Sine', func: 'h(x) = sin(x)', color: 'blue' },
    { name: 'Cosine', func: 'k(x) = cos(x)', color: 'purple' },
    { name: 'Cubic', func: 'm(x) = x^3', color: 'orange' },
    { name: 'Square Root', func: 'n(x) = sqrt(x)', color: 'indigo' },
    { name: 'Logarithm', func: 'p(x) = log(x)', color: 'teal' },
    { name: 'Exponential', func: 'q(x) = e^x', color: 'pink' }
  ];

  const handleFunctionChange = (func : any) => {
    setCurrentFunction(func);
  };

  const handleCustomFunction = (e : any) => {
    if (e.key === 'Enter') {
      setCurrentFunction(e.target.value);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Interactive Function Visualizer
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Mathematical Functions Graph
          </h2>
          
          {/* GeoGebra iframe */}
          <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
            <iframe
              src={geogebraUrl}
              width="50%"
              height="600"
              style={{ border: 'none' }}
              title="GeoGebra Graphing Calculator"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}