
'use client';

import { useState } from 'react';

interface GeoGebraPageProps {
  initialFunction?: string;
}

export default function GeoGebraPage() {
  const [currentFunction, setCurrentFunction] = useState('f(x) = x');

  // Base GeoGebra URL with parameters - hide toolbar and keyboard
  const geogebraUrl = `https://www.geogebra.org/graphing?command=${encodeURIComponent(currentFunction)}&showToolBar=false&showAlgebraInput=false&showMenuBar=false&showResetIcon=false&enableRightClick=false&enableLabelDrags=false&showZoomButtons=true&showFullscreenButton=true&borderColor=transparent&playButton=false`;

  return (
    <div className="w-full h-full">
      <iframe
        src={geogebraUrl}
        className="w-full h-full min-h-[60vh] md:min-h-[80vh] border-none"
        style={{ border: 'none', minHeight: '60vh', height: '100%' }}
        title="GeoGebra Graphing Calculator"
        allowFullScreen
      />
    </div>
  );
}
