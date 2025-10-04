import React, { useState } from 'react';
import { Plus, Folder, Lock, Users, Search } from 'lucide-react';
import { SnippetCard } from './SnippetCard';

export function VaultGrid({ vaults, snippets, onCollabRequest, onRhymeAssistant }) {
  const [selectedVault, setSelectedVault] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVaults = vaults.filter(vault =>
    vault.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vault.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const vaultSnippets = selectedVault 
    ? snippets.filter(snippet => snippet.vaultID === selectedVault.id)
    : [];

  if (selectedVault) {
    return (
      <div className="space-y-6">
        {/* Vault Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedVault(null)}
            className="text-primary hover:underline"
          >
            ← Back to Vaults
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {selectedVault.collaborators?.length > 0 && (
                <div className="flex items-center space-x-1 text-sm text-textMuted">
                  <Users className="w-4 h-4" />
                  <span>{selectedVault.collaborators.length} collaborators</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">{selectedVault.name}</h1>
              {selectedVault.description && (
                <p className="text-textMuted">{selectedVault.description}</p>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-primary bg-opacity-20 text-primary rounded-full text-xs">
                {selectedVault.templateType}
              </span>
              <span className="text-sm text-textMuted">
                {vaultSnippets.length} snippets
              </span>
            </div>
          </div>
        </div>

        {/* Snippets in Vault */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {vaultSnippets.map(snippet => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              variant="full"
              onCollabRequest={onCollabRequest}
              onRhymeAssistant={onRhymeAssistant}
            />
          ))}
        </div>

        {vaultSnippets.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface flex items-center justify-center">
              <Folder className="w-8 h-8 text-textMuted" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No snippets yet</h3>
            <p className="text-textMuted">Start recording to add snippets to this vault</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Vaults</h1>
          <p className="text-textMuted">Organize your musical ideas</p>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary rounded-lg text-white hover:bg-opacity-80 transition-all">
          <Plus className="w-4 h-4" />
          <span>New Vault</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
        <input
          type="text"
          placeholder="Search vaults..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary"
        />
      </div>

      {/* Vault Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVaults.map(vault => {
          const vaultSnippetCount = snippets.filter(s => s.vaultID === vault.id).length;
          
          return (
            <div
              key={vault.id}
              onClick={() => setSelectedVault(vault)}
              className="bg-surface rounded-lg p-6 hover:bg-opacity-80 transition-all cursor-pointer border border-surface hover:border-primary"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Folder className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{vault.name}</h3>
                    <p className="text-sm text-textMuted">{vault.templateType}</p>
                  </div>
                </div>
                
                {!vault.isPublic && (
                  <Lock className="w-4 h-4 text-textMuted" />
                )}
              </div>
              
              {vault.description && (
                <p className="text-sm text-textMuted mb-4 line-clamp-2">
                  {vault.description}
                </p>
              )}
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-textMuted">
                  {vaultSnippetCount} snippet{vaultSnippetCount !== 1 ? 's' : ''}
                </span>
                
                {vault.collaborators?.length > 0 && (
                  <div className="flex items-center space-x-1 text-textMuted">
                    <Users className="w-4 h-4" />
                    <span>{vault.collaborators.length}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredVaults.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface flex items-center justify-center">
            <Folder className="w-8 h-8 text-textMuted" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No vaults found</h3>
          <p className="text-textMuted">Create your first vault to start organizing snippets</p>
        </div>
      )}
    </div>
  );
}