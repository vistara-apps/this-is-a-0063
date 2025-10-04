import React from 'react';
import { Mic } from 'lucide-react';

export function FloatingRecordButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-glow hover:scale-110 transition-all animate-pulse-glow z-50"
      aria-label="Start recording"
    >
      <Mic className="w-8 h-8 text-white" />
    </button>
  );
}