import React from 'react';
import { RefreshCcw, PartyPopper } from 'lucide-react';

// ==========================================
// CONFIGURATION AREA
// ==========================================
// To add your own image to the reveal page:
// 1. Upload your image to a host (like imgur.com)
// 2. Paste the direct URL inside the quotes below
// e.g. const PRANK_IMAGE_URL = "https://i.imgur.com/your-image.jpg";
const PRANK_IMAGE_URL = ""; 
// ==========================================

interface RevealScreenProps {
  onReset: () => void;
}

export const RevealScreen: React.FC<RevealScreenProps> = ({ onReset }) => {
  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center space-y-8 animate-[fadeIn_0.5s_ease-out]">
        
        {/* Header */}
        <div className="flex flex-col items-center space-y-2">
          <div className="flex items-center gap-3 text-pink-600">
             <PartyPopper size={48} />
             <h1 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
               PRANKED!
             </h1>
             <PartyPopper size={48} />
          </div>
          <p className="text-gray-500 text-xl font-medium">Don't worry, your files are completely safe.</p>
        </div>

        {/* Custom Image Area (Appears if PRANK_IMAGE_URL is set) */}
        {PRANK_IMAGE_URL && (
          <div className="w-full max-w-lg mx-auto mb-4 p-2 bg-white rounded-xl shadow-lg transform -rotate-1 hover:rotate-0 transition-transform duration-300 border-4 border-pink-200">
            <img 
              src={PRANK_IMAGE_URL} 
              alt="Prank Reveal" 
              className="w-full h-auto rounded-lg"
            />
          </div>
        )}

        {/* Video Area - Embed */}
        <div className="relative group rounded-xl overflow-hidden shadow-xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-300 bg-black w-full max-w-sm">
          <div 
            className="sp-embed-player" 
            data-id="cOVbQunrsx3" 
            data-aspect-ratio="0.462500" 
            data-padding-top="216.216216%" 
            style={{ position: 'relative', width: '100%', paddingTop: '216.216216%', height: 0 }}
          >
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }} 
              scrolling="no" 
              src="https://go.screenpal.com/player/cOVbQunrsx3?ff=1&controls=0&ahc=1&dcc=1&a=1&bg=transparent&share=1&download=1&embed=1&cl=1&autoplay=1&loop=1&muted=1" 
              allowFullScreen={true}
              allow="autoplay"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          <button
            onClick={onReset}
            className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105"
          >
            <RefreshCcw size={20} />
            Try Again
          </button>
        </div>

      </div>
    </div>
  );
};