import React, { useState } from 'react';
import { X, Wand2, Zap, RefreshCw } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function RhymeAssistantModal({ snippet, onClose }) {
  const [selectedWord, setSelectedWord] = useState('');
  const [rhymeSuggestions, setRhymeSuggestions] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasActiveSession, setHasActiveSession] = useState(false);
  const { createSession } = usePaymentContext();

  const words = snippet.transcriptText?.split(/\s+/).filter(word => 
    word.length > 2 && /^[a-zA-Z]+$/.test(word)
  ) || [];

  const startSession = async () => {
    setIsLoading(true);
    try {
      await createSession();
      setHasActiveSession(true);
      
      // Mock AI analysis
      setTimeout(() => {
        setAnalysis({
          rhymeScheme: 'AABB',
          syllableCount: [8, 7, 8, 8],
          flowRating: 7.5,
          suggestions: {
            structure: 'Consider varying your syllable count for better flow',
            rhymes: 'Strong end rhymes detected',
            rhythm: 'Good rhythmic consistency'
          }
        });
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to start rhyme session:', error);
      setIsLoading(false);
    }
  };

  const generateRhymes = (word) => {
    setSelectedWord(word);
    
    // Mock rhyme generation
    const mockRhymes = {
      'flow': ['glow', 'show', 'grow', 'throw', 'blow', 'know'],
      'beat': ['heat', 'street', 'complete', 'defeat', 'repeat', 'meet'],
      'rhyme': ['time', 'climb', 'prime', 'crime', 'mime', 'dime'],
      'bars': ['stars', 'cars', 'mars', 'scars', 'guitars', 'cigars'],
      'mic': ['kick', 'quick', 'sick', 'pick', 'thick', 'stick']
    };
    
    const rhymes = mockRhymes[word.toLowerCase()] || [
      `${word}ing`, `${word}ed`, `${word}er`, `${word}s`, 'perfect', 'rhythm'
    ];
    
    setRhymeSuggestions(rhymes);
  };

  const insertRhyme = (rhyme) => {
    // In a real app, this would insert the rhyme into the transcript
    console.log('Inserting rhyme:', rhyme);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg w-full max-w-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wand2 className="w-6 h-6 text-warning" />
            <h2 className="text-xl font-bold">Rhyme & Flow Assistant</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surfaceGlass rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Session Status */}
        {!hasActiveSession ? (
          <div className="bg-warning bg-opacity-10 border border-warning rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-warning">Start AI Analysis Session</h3>
                <p className="text-sm text-textMuted mt-1">
                  Get rhyme suggestions, flow analysis, and syllable counting for $0.25
                </p>
              </div>
              <button
                onClick={startSession}
                disabled={isLoading}
                className="flex items-center space-x-2 px-4 py-2 bg-warning text-black rounded-lg hover:bg-opacity-80 transition-all"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Zap className="w-4 h-4" />
                )}
                <span>{isLoading ? 'Starting...' : 'Start Session'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-success bg-opacity-10 border border-success rounded-lg p-3">
            <div className="flex items-center space-x-2 text-success">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">AI Session Active (4:23 remaining)</span>
            </div>
          </div>
        )}

        {/* Transcript with Clickable Words */}
        {hasActiveSession && (
          <div className="space-y-4">
            <h3 className="font-medium">Click any word for rhyme suggestions:</h3>
            <div className="bg-surfaceGlass rounded-lg p-4 leading-relaxed">
              {words.map((word, index) => (
                <span key={index}>
                  <button
                    onClick={() => generateRhymes(word)}
                    className={`
                      hover:bg-primary hover:text-white px-1 rounded transition-all
                      ${selectedWord === word ? 'bg-primary text-white' : ''}
                    `}
                  >
                    {word}
                  </button>
                  {index < words.length - 1 && ' '}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* AI Analysis */}
        {analysis && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surfaceGlass rounded-lg p-4">
              <h4 className="font-medium mb-2">Flow Analysis</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-textMuted">Rhyme Scheme:</span>
                  <span className="text-sm font-medium">{analysis.rhymeScheme}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-textMuted">Flow Rating:</span>
                  <span className="text-sm font-medium">{analysis.flowRating}/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-textMuted">Avg Syllables:</span>
                  <span className="text-sm font-medium">
                    {Math.round(analysis.syllableCount.reduce((a, b) => a + b, 0) / analysis.syllableCount.length)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surfaceGlass rounded-lg p-4">
              <h4 className="font-medium mb-2">Suggestions</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-textMuted">Structure: </span>
                  <span>{analysis.suggestions.structure}</span>
                </div>
                <div>
                  <span className="text-textMuted">Rhymes: </span>
                  <span>{analysis.suggestions.rhymes}</span>
                </div>
                <div>
                  <span className="text-textMuted">Rhythm: </span>
                  <span>{analysis.suggestions.rhythm}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rhyme Suggestions */}
        {selectedWord && rhymeSuggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium">Rhymes for "{selectedWord}":</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {rhymeSuggestions.map((rhyme, index) => (
                <button
                  key={index}
                  onClick={() => insertRhyme(rhyme)}
                  className="p-2 bg-surfaceGlass border border-surface rounded-lg text-sm hover:border-primary hover:bg-primary hover:text-white transition-all"
                >
                  {rhyme}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Syllable Counter */}
        {hasActiveSession && analysis && (
          <div className="space-y-3">
            <h4 className="font-medium">Syllable Count by Line:</h4>
            <div className="grid grid-cols-4 gap-2">
              {analysis.syllableCount.map((count, index) => (
                <div key={index} className="text-center p-2 bg-surfaceGlass rounded-lg">
                  <div className="text-lg font-bold">{count}</div>
                  <div className="text-xs text-textMuted">Line {index + 1}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}