import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FloatingRecordButton } from './components/FloatingRecordButton';
import { SnippetFeed } from './components/SnippetFeed';
import { VaultGrid } from './components/VaultGrid';
import { TemplateMarketplace } from './components/TemplateMarketplace';
import { EarningsModal } from './components/EarningsModal';
import { RecordingModal } from './components/RecordingModal';
import { CollabRequestModal } from './components/CollabRequestModal';
import { RhymeAssistantModal } from './components/RhymeAssistantModal';
import { useSnippetStore } from './store/snippetStore';
import { useWalletClient } from 'wagmi';

function App() {
  const [activeTab, setActiveTab] = useState('feed');
  const [showRecording, setShowRecording] = useState(false);
  const [showEarnings, setShowEarnings] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState(null);
  const [showCollabRequest, setShowCollabRequest] = useState(false);
  const [showRhymeAssistant, setShowRhymeAssistant] = useState(false);
  
  const { data: walletClient } = useWalletClient();
  const { initializeUser, snippets, vaults, loadDemoData } = useSnippetStore();

  useEffect(() => {
    if (walletClient?.account?.address) {
      initializeUser(walletClient.account.address);
    }
  }, [walletClient, initializeUser]);

  useEffect(() => {
    // Load demo data for development
    loadDemoData();
  }, [loadDemoData]);

  const handleCollabRequest = (snippet) => {
    setSelectedSnippet(snippet);
    setShowCollabRequest(true);
  };

  const handleRhymeAssistant = (snippet) => {
    setSelectedSnippet(snippet);
    setShowRhymeAssistant(true);
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onEarningsClick={() => setShowEarnings(true)}
      />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {activeTab === 'feed' && (
          <SnippetFeed 
            snippets={snippets.filter(s => s.isPublic)}
            onCollabRequest={handleCollabRequest}
            onRhymeAssistant={handleRhymeAssistant}
          />
        )}
        
        {activeTab === 'vaults' && (
          <VaultGrid 
            vaults={vaults}
            snippets={snippets}
            onCollabRequest={handleCollabRequest}
            onRhymeAssistant={handleRhymeAssistant}
          />
        )}
        
        {activeTab === 'templates' && (
          <TemplateMarketplace />
        )}
      </main>

      <FloatingRecordButton onClick={() => setShowRecording(true)} />

      {showRecording && (
        <RecordingModal onClose={() => setShowRecording(false)} />
      )}

      {showEarnings && (
        <EarningsModal onClose={() => setShowEarnings(false)} />
      )}

      {showCollabRequest && selectedSnippet && (
        <CollabRequestModal 
          snippet={selectedSnippet}
          onClose={() => {
            setShowCollabRequest(false);
            setSelectedSnippet(null);
          }}
        />
      )}

      {showRhymeAssistant && selectedSnippet && (
        <RhymeAssistantModal 
          snippet={selectedSnippet}
          onClose={() => {
            setShowRhymeAssistant(false);
            setSelectedSnippet(null);
          }}
        />
      )}
    </div>
  );
}

export default App;