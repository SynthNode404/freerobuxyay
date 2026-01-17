import React, { useState } from 'react';
import { AppView } from './types';
import { HackedScreen } from './components/HackedScreen';
import { RevealScreen } from './components/RevealScreen';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOCKED);

  const handleUnlock = () => {
    // We can add a fake "processing payment" delay here if we want,
    // but instant response is usually funnier for the "Wait, what?" moment.
    setCurrentView(AppView.REVEAL);
  };

  const handleReset = () => {
    setCurrentView(AppView.LOCKED);
  };

  return (
    <div className="antialiased text-slate-900">
      {currentView === AppView.LOCKED ? (
        <HackedScreen onUnlock={handleUnlock} />
      ) : (
        <RevealScreen onReset={handleReset} />
      )}
    </div>
  );
};

export default App;