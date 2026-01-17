import React, { useState, useEffect } from 'react';
import { Lock, ShieldAlert, Skull, AlertTriangle } from 'lucide-react';
import { Terminal } from './Terminal';

interface HackedScreenProps {
  onUnlock: () => void;
}

const TARGET_IPS = [
  "192.00.01", "192.00.11", "192.00.26", "192.00.29", "192.00.31", 
  "192.00.39", "192.00.42", "192.00.49", "192.00.51", "192.00.57", 
  "192.00.63", "192.00.88", "192.00.92", "192.00.93", "192.00.99", 
  "192.00.100", "192.00.103", "192.00.136", "192.00.155", "192.00.190", 
  "192.00.191", "192.00.220", "192.00.235"
];

export const HackedScreen: React.FC<HackedScreenProps> = ({ onUnlock }) => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  // Select a random IP once when the component mounts
  const [targetIp] = useState(() => TARGET_IPS[Math.floor(Math.random() * TARGET_IPS.length)]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    // Handle negative numbers just in case
    if (seconds < 0) return "00:00:00";
    
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-red-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,#ff0000_1px,#ff0000_2px)] bg-[length:100%_4px]"></div>
      </div>

      <div className="w-full max-w-3xl z-10 bg-black border-4 border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.5)] p-1 rounded-sm">
        
        {/* Header Bar */}
        <div className="bg-red-600 text-black font-bold p-2 flex justify-between items-center font-mono uppercase tracking-wider animate-pulse">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6" />
            <span>System Compromised</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Error Code: 0xCRITICAL</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 md:p-8 flex flex-col gap-8 text-center">
          
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Lock className="w-24 h-24 text-red-600 animate-bounce" />
              <div className="absolute inset-0 animate-ping opacity-20">
                <Lock className="w-24 h-24 text-red-500" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter glitch">
              YOUR DEVICE IS HACKED
            </h1>
            
            <p className="text-red-400 font-mono text-lg md:text-xl max-w-xl">
              All your files, photos, and personal data have been encrypted with a military-grade algorithm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
            {/* Timer Box */}
            <div className="border border-red-800 bg-red-950/30 p-4">
              <h3 className="text-red-500 font-mono text-sm uppercase mb-2 flex items-center gap-2">
                <AlertTriangle size={16} /> Time Remaining
              </h3>
              <div className="text-4xl md:text-5xl font-mono text-white font-bold tracking-widest text-center">
                {formatTime(timeLeft)}
              </div>
              <p className="text-xs text-red-400 mt-2 text-center">Your roblox account will be permanently deleted when timer hits zero.</p>
            </div>

            {/* Payment Box */}
            <div className="border border-red-800 bg-red-950/30 p-4 flex flex-col justify-between">
               <h3 className="text-red-500 font-mono text-sm uppercase mb-2 flex items-center gap-2">
                <Skull size={16} /> Ransom Required
              </h3>
              <div className="text-center space-y-2">
                 <p className="text-white text-2xl font-bold">$500.00 AUD</p>
                 <p className="text-xs text-gray-400">Bitcoin Transfer Only</p>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <Terminal />

          {/* Action Button */}
          <button 
            onClick={onUnlock}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded text-xl uppercase tracking-widest transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-pulse"
          >
            PAY RANSOM NOW
          </button>

          <p className="text-red-500 font-mono text-xs md:text-sm font-bold uppercase tracking-widest animate-pulse">
            ⚠️ Warning: Clicking this will grant us full admin access to your device ⚠️
          </p>
          
          <p className="text-xs text-gray-500 font-mono mt-2">
            ID: 8329-192-KJD-992 | IP: {targetIp}
          </p>
        </div>
      </div>
    </div>
  );
};