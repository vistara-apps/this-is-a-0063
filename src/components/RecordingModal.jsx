import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square, Save, X, Wand2 } from 'lucide-react';
import { WaveformVisualization } from './WaveformVisualization';
import { useSnippetStore } from '../store/snippetStore';

export function RecordingModal({ onClose }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [selectedVault, setSelectedVault] = useState('');

  const { addSnippet, vaults } = useSnippetStore();
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev + ' ' + finalTranscript);
        }
      };
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
        
        // Stop speech recognition
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
        setIsTranscribing(false);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setDuration(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);

      // Start speech recognition
      if (recognitionRef.current) {
        setIsTranscribing(true);
        recognitionRef.current.start();
      }
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const saveSnippet = () => {
    if (recordedAudio && duration > 0) {
      const snippet = {
        audioURL: recordedAudio,
        transcriptText: transcript.trim(),
        duration,
        detectedMood: tags.includes('hype') ? 'hype' : tags.includes('dark') ? 'dark' : tags.includes('mellow') ? 'mellow' : 'neutral',
        userTags: tags,
        vaultID: selectedVault || vaults[0]?.id,
        isPublic: true,
        waveformData: Array.from({ length: 50 }, () => Math.random() * 100) // Mock waveform
      };

      addSnippet(snippet);
      onClose();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg w-full max-w-md p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Record Snippet</h2>
          <button onClick={onClose} className="p-2 hover:bg-surfaceGlass rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Recording Controls */}
        <div className="text-center space-y-4">
          <div className="text-3xl font-mono">{formatTime(duration)}</div>
          
          {recordedAudio && (
            <WaveformVisualization 
              waveformData={Array.from({ length: 50 }, () => Math.random() * 100)}
              isPlaying={false}
              duration={duration}
            />
          )}

          <div className="flex justify-center space-x-4">
            {!isRecording && !recordedAudio && (
              <button
                onClick={startRecording}
                className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white hover:bg-opacity-80 transition-all shadow-glow"
              >
                <Mic className="w-8 h-8" />
              </button>
            )}

            {isRecording && (
              <button
                onClick={stopRecording}
                className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white hover:bg-opacity-80 transition-all animate-pulse"
              >
                <Square className="w-8 h-8" />
              </button>
            )}

            {recordedAudio && (
              <button
                onClick={() => {
                  setRecordedAudio(null);
                  setTranscript('');
                  setDuration(0);
                  setTags([]);
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-surface border border-surface rounded-lg hover:border-primary transition-all"
              >
                <MicOff className="w-4 h-4" />
                <span>Re-record</span>
              </button>
            )}
          </div>
        </div>

        {/* Transcript */}
        {(transcript || isTranscribing) && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <h3 className="font-medium">Transcript</h3>
              {isTranscribing && (
                <div className="flex items-center space-x-1 text-xs text-primary">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span>Transcribing...</span>
                </div>
              )}
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Transcript will appear here..."
              className="w-full h-24 p-3 bg-surfaceGlass border border-surface rounded-lg text-text placeholder-textMuted resize-none focus:outline-none focus:border-primary"
            />
            <button className="flex items-center space-x-1 text-xs text-warning hover:underline">
              <Wand2 className="w-3 h-3" />
              <span>Enhance with AI ($0.25)</span>
            </button>
          </div>
        )}

        {/* Tags */}
        <div className="space-y-2">
          <h3 className="font-medium">Tags</h3>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map(tag => (
              <span
                key={tag}
                onClick={() => removeTag(tag)}
                className="inline-flex items-center px-2 py-1 bg-primary bg-opacity-20 text-primary rounded-full text-xs cursor-pointer hover:bg-opacity-30"
              >
                {tag} ×
              </span>
            ))}
          </div>
          <div className="flex space-x-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTag()}
              placeholder="Add tag..."
              className="flex-1 px-3 py-2 bg-surfaceGlass border border-surface rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary"
            />
            <button
              onClick={addTag}
              className="px-3 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80 transition-all"
            >
              Add
            </button>
          </div>
        </div>

        {/* Vault Selection */}
        <div className="space-y-2">
          <h3 className="font-medium">Save to Vault</h3>
          <select
            value={selectedVault}
            onChange={(e) => setSelectedVault(e.target.value)}
            className="w-full px-3 py-2 bg-surfaceGlass border border-surface rounded-lg text-text focus:outline-none focus:border-primary"
          >
            {vaults.map(vault => (
              <option key={vault.id} value={vault.id}>
                {vault.name}
              </option>
            ))}
          </select>
        </div>

        {/* Save Button */}
        <button
          onClick={saveSnippet}
          disabled={!recordedAudio}
          className={`
            w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all
            ${recordedAudio 
              ? 'bg-success text-white hover:bg-opacity-80' 
              : 'bg-surface text-textMuted cursor-not-allowed'
            }
          `}
        >
          <Save className="w-4 h-4" />
          <span>Save Snippet</span>
        </button>
      </div>
    </div>
  );
}