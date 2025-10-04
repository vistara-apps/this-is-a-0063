import React, { useState } from 'react';
import { Play, Pause, Heart, Users, Share, Wand2, Clock, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { WaveformVisualization } from './WaveformVisualization';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function SnippetCard({ 
  snippet, 
  variant = 'preview', 
  onCollabRequest, 
  onRhymeAssistant,
  onTip 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullTranscript, setShowFullTranscript] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control audio playback
  };

  const handleTip = async (amount) => {
    try {
      await createSession();
      onTip?.(snippet, amount);
    } catch (error) {
      console.error('Tip failed:', error);
    }
  };

  const handleCollabRequest = () => {
    onCollabRequest?.(snippet);
  };

  const moodColors = {
    hype: 'bg-accent',
    mellow: 'bg-primary',
    dark: 'bg-textMuted',
    neutral: 'bg-surface'
  };

  return (
    <div className={`
      bg-surface rounded-lg border border-surface p-4 hover:bg-opacity-80 transition-all
      ${variant === 'compact' ? 'flex items-center space-x-4' : 'space-y-4'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-sm font-semibold text-white">
              {snippet.ownerUsername?.[0] || 'U'}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm">{snippet.title || 'Untitled'}</h3>
            <p className="text-xs text-textMuted">@{snippet.ownerUsername || 'anonymous'}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`
            px-2 py-1 rounded-full text-xs font-medium text-white
            ${moodColors[snippet.detectedMood] || moodColors.neutral}
          `}>
            {snippet.detectedMood}
          </span>
          <div className="flex items-center space-x-1 text-xs text-textMuted">
            <Clock className="w-3 h-3" />
            <span>{Math.floor(snippet.duration / 60)}:{String(snippet.duration % 60).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      {/* Waveform and Playback */}
      {variant !== 'compact' && (
        <div className="space-y-3">
          <WaveformVisualization 
            waveformData={snippet.waveformData}
            isPlaying={isPlaying}
            duration={snippet.duration}
          />
          
          <div className="flex items-center justify-between">
            <button
              onClick={handlePlay}
              className="flex items-center space-x-2 px-4 py-2 bg-primary rounded-lg text-white hover:bg-opacity-80 transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="text-sm">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            
            <div className="text-xs text-textMuted">
              {formatDistanceToNow(new Date(snippet.createdAt), { addSuffix: true })}
            </div>
          </div>
        </div>
      )}

      {/* Transcript */}
      {snippet.transcriptText && variant !== 'compact' && (
        <div className="space-y-2">
          <p className="text-sm text-textMuted">
            {showFullTranscript 
              ? snippet.transcriptText 
              : `${snippet.transcriptText.slice(0, 120)}${snippet.transcriptText.length > 120 ? '...' : ''}`
            }
          </p>
          {snippet.transcriptText.length > 120 && (
            <button
              onClick={() => setShowFullTranscript(!showFullTranscript)}
              className="text-xs text-primary hover:underline"
            >
              {showFullTranscript ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      )}

      {/* Tags */}
      {snippet.userTags && snippet.userTags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {snippet.userTags.map((tag, index) => (
            <span 
              key={index}
              className="inline-flex items-center space-x-1 px-2 py-1 bg-surfaceGlass rounded-full text-xs text-textMuted"
            >
              <Tag className="w-3 h-3" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-surface">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleTip(0.001)}
            className="flex items-center space-x-1 text-xs text-textMuted hover:text-accent transition-colors"
          >
            <Heart className="w-4 h-4" />
            <span>Tip</span>
          </button>
          
          <button
            onClick={handleCollabRequest}
            className="flex items-center space-x-1 text-xs text-textMuted hover:text-primary transition-colors"
          >
            <Users className="w-4 h-4" />
            <span>Collab ($1)</span>
          </button>
          
          <button
            onClick={() => onRhymeAssistant?.(snippet)}
            className="flex items-center space-x-1 text-xs text-textMuted hover:text-warning transition-colors"
          >
            <Wand2 className="w-4 h-4" />
            <span>Rhyme</span>
          </button>
        </div>
        
        <button className="flex items-center space-x-1 text-xs text-textMuted hover:text-text transition-colors">
          <Share className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}