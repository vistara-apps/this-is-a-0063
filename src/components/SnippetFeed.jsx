import React, { useState } from 'react';
import { Search, TrendingUp, Clock, Filter } from 'lucide-react';
import { SnippetCard } from './SnippetCard';

export function SnippetFeed({ snippets, onCollabRequest, onRhymeAssistant }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterMood, setFilterMood] = useState('all');

  const filteredSnippets = snippets
    .filter(snippet => {
      const matchesSearch = snippet.transcriptText?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           snippet.userTags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesMood = filterMood === 'all' || snippet.detectedMood === filterMood;
      return matchesSearch && matchesMood;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'trending') return (b.tipCount || 0) - (a.tipCount || 0);
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Daily Prompt */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <h2 className="text-xl font-bold mb-2">Today's Challenge</h2>
        <p className="text-lg mb-4">"Write a 16-bar verse about overcoming adversity"</p>
        <button className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all">
          Record Your Entry
        </button>
      </div>

      {/* Filters and Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type="text"
              placeholder="Search snippets, tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary"
            />
          </div>
          
          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-surface border border-surface rounded-lg text-text focus:outline-none focus:border-primary"
            >
              <option value="recent">Recent</option>
              <option value="trending">Trending</option>
            </select>
            
            <select
              value={filterMood}
              onChange={(e) => setFilterMood(e.target.value)}
              className="px-3 py-2 bg-surface border border-surface rounded-lg text-text focus:outline-none focus:border-primary"
            >
              <option value="all">All Moods</option>
              <option value="hype">Hype</option>
              <option value="mellow">Mellow</option>
              <option value="dark">Dark</option>
              <option value="neutral">Neutral</option>
            </select>
          </div>
        </div>
      </div>

      {/* Snippet Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSnippets.map(snippet => (
          <SnippetCard
            key={snippet.id}
            snippet={snippet}
            variant="preview"
            onCollabRequest={onCollabRequest}
            onRhymeAssistant={onRhymeAssistant}
          />
        ))}
      </div>

      {filteredSnippets.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface flex items-center justify-center">
            <Filter className="w-8 h-8 text-textMuted" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No snippets found</h3>
          <p className="text-textMuted">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}