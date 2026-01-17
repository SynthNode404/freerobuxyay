import React, { useEffect, useState, useRef } from 'react';
import { TerminalLine } from '../types';

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const messages = [
      { text: "INITIATING SYSTEM LOCK...", type: 'warning' },
      { text: "ACCESSING KERNEL...", type: 'info' },
      { text: "BYPASSING FIREWALL...", type: 'error' },
      { text: "ENCRYPTING HARD DRIVE /dev/sda1...", type: 'error' },
      { text: "UPLOADING PRIVATE DATA...", type: 'warning' },
      { text: "KEY GENERATION FAILED", type: 'error' },
      { text: "IP ADDRESS TRACED: 192.168.1.X", type: 'info' },
      { text: "SENDING GEOLOCATION...", type: 'warning' },
      { text: "CONTACTING REMOTE SERVER...", type: 'info' },
      { text: "LOCKDOWN COMPLETE.", type: 'success' },
      { text: "WAITING FOR PAYMENT...", type: 'warning' },
    ];

    let currentIndex = 0;
    
    const interval = setInterval(() => {
      if (currentIndex < messages.length) {
        // Capture message BEFORE the state update closure to ensure we use the correct index
        const currentMessage = messages[currentIndex];
        
        setLines(prev => [
          ...prev, 
          { 
            id: Date.now() + Math.random(), // Add random to ensure unique keys
            text: currentMessage.text, 
            type: currentMessage.type as any 
          }
        ]);
        currentIndex++;
      } else {
        // Add random scary messages after the initial sequence
        const randomMsg = [
          "ENCRYPTING...",
          "PACKET LOSS DETECTED",
          "UNAUTHORIZED ACCESS ATTEMPT",
          "SYSTEM COMPROMISED",
          "RETRYING CONNECTION..."
        ];
        
        // Calculate values outside the updater
        const randomText = randomMsg[Math.floor(Math.random() * randomMsg.length)];
        const randomType = Math.random() > 0.5 ? 'error' : 'warning';
        
        setLines(prev => [
          ...prev.slice(-10), // Keep only last 10 lines
          { 
            id: Date.now() + Math.random(), 
            text: randomText, 
            type: randomType as any 
          }
        ]);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  return (
    <div className="bg-black/90 border border-green-900/50 p-4 h-48 overflow-hidden font-mono text-xs md:text-sm rounded shadow-inner shadow-black">
      {lines.map((line) => (
        <div key={line.id} className="mb-1">
          <span className="text-green-800 mr-2">root@sys:~#</span>
          <span className={`
            ${line.type === 'error' ? 'text-red-500 font-bold' : ''}
            ${line.type === 'warning' ? 'text-yellow-500' : ''}
            ${line.type === 'success' ? 'text-green-500' : ''}
            ${line.type === 'info' ? 'text-blue-400' : ''}
          `}>
            {line.text}
          </span>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};