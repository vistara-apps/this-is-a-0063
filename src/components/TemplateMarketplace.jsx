import React from 'react';
import { ShoppingBag, Star, Download, Crown } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const templates = [
  {
    id: 1,
    name: 'Album Planning',
    description: '12 track slots with mood/BPM targets and progress tracking',
    price: 0.01,
    rating: 4.8,
    downloads: 1250,
    type: 'album',
    preview: '/templates/album-preview.jpg',
    features: ['12 Track Slots', 'Mood Detection', 'BPM Tracking', 'Progress Dashboard']
  },
  {
    id: 2,
    name: 'Battle Prep',
    description: 'Round-based structure with timer and flow analysis',
    price: 0.005,
    rating: 4.6,
    downloads: 890,
    type: 'battle',
    features: ['Round Timer', 'Flow Analysis', 'Rhyme Schemes', 'Performance Tracking']
  },
  {
    id: 3,
    name: 'Songwriter\'s Journal',
    description: 'Verse/chorus/bridge sections with lyrical tools',
    price: 0.008,
    rating: 4.9,
    downloads: 2100,
    type: 'journal',
    features: ['Song Structure', 'Rhyme Assistant', 'Chord Progressions', 'Demo Recording']
  },
  {
    id: 4,
    name: 'Freestyle Flow',
    description: 'Continuous recording with real-time beat matching',
    price: 0.003,
    rating: 4.4,
    downloads: 650,
    type: 'freestyle',
    features: ['Beat Matching', 'Flow Meter', 'Word Bank', 'Session History']
  }
];

export function TemplateMarketplace() {
  const { createSession } = usePaymentContext();

  const handlePurchase = async (template) => {
    try {
      await createSession();
      // Handle template purchase
      console.log('Purchased template:', template.name);
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold mb-2">Template Marketplace</h1>
        <p className="text-textMuted">Pre-built workflows to supercharge your creativity</p>
      </div>

      {/* Featured Template */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <div className="flex items-center space-x-2 mb-3">
          <Crown className="w-5 h-5" />
          <span className="text-sm font-semibold">FEATURED</span>
        </div>
        <h2 className="text-xl font-bold mb-2">Album Planning Pro</h2>
        <p className="mb-4 text-white text-opacity-90">
          Complete album workflow with AI-powered track suggestions and collaboration tools
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-lg font-bold">0.015 ETH</span>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-current" />
              <span>4.9</span>
            </div>
          </div>
          <button 
            onClick={() => handlePurchase({ name: 'Album Planning Pro', price: 0.015 })}
            className="px-6 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
          >
            Get Template
          </button>
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {templates.map(template => (
          <div key={template.id} className="bg-surface rounded-lg p-6 border border-surface hover:border-primary transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">{template.name}</h3>
                <p className="text-textMuted text-sm">{template.description}</p>
              </div>
              <span className="px-2 py-1 bg-primary bg-opacity-20 text-primary rounded-full text-xs">
                {template.type}
              </span>
            </div>

            {/* Features */}
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2">Features:</h4>
              <div className="grid grid-cols-2 gap-1">
                {template.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-1 text-xs text-textMuted">
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-sm">
                  <Star className="w-4 h-4 text-warning fill-current" />
                  <span>{template.rating}</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-textMuted">
                  <Download className="w-4 h-4" />
                  <span>{template.downloads.toLocaleString()}</span>
                </div>
              </div>
              <span className="text-lg font-semibold">{template.price} ETH</span>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={() => handlePurchase(template)}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-primary rounded-lg text-white hover:bg-opacity-80 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Purchase</span>
              </button>
              <button className="px-4 py-2 border border-surface rounded-lg text-textMuted hover:text-text hover:border-primary transition-all">
                Preview
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Template CTA */}
      <div className="bg-surface rounded-lg p-6 text-center border border-surface">
        <h3 className="font-semibold mb-2">Need a Custom Template?</h3>
        <p className="text-textMuted mb-4">
          Work with our team to create a personalized workflow for your unique style
        </p>
        <button className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all">
          Request Custom Template
        </button>
      </div>
    </div>
  );
}