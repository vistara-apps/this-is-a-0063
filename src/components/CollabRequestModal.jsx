import React, { useState } from 'react';
import { X, Send, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function CollabRequestModal({ snippet, onClose }) {
  const [message, setMessage] = useState('');
  const [offerAmount, setOfferAmount] = useState(0.001);
  const [isLoading, setIsLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSendRequest = async () => {
    if (!message.trim()) return;
    
    setIsLoading(true);
    try {
      await createSession();
      
      // Here you would typically:
      // 1. Create the collaboration request in your database
      // 2. Send a notification to the snippet owner
      // 3. Handle the payment escrow
      
      console.log('Collaboration request sent:', {
        snippetId: snippet.id,
        message,
        offerAmount,
        recipientAddress: snippet.ownerAddress
      });

      onClose();
    } catch (error) {
      console.error('Failed to send collaboration request:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg w-full max-w-md p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Request Collaboration</h2>
          <button onClick={onClose} className="p-2 hover:bg-surfaceGlass rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Snippet Preview */}
        <div className="bg-surfaceGlass rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-sm font-semibold text-white">
                {snippet.ownerUsername?.[0] || 'U'}
              </span>
            </div>
            <div>
              <h3 className="font-medium">{snippet.title || 'Untitled'}</h3>
              <p className="text-sm text-textMuted">@{snippet.ownerUsername || 'anonymous'}</p>
            </div>
          </div>
          
          {snippet.transcriptText && (
            <p className="text-sm text-textMuted line-clamp-3">
              {snippet.transcriptText}
            </p>
          )}
        </div>

        {/* Offer Amount */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Collaboration Offer</label>
          <div className="relative">
            <input
              type="number"
              value={offerAmount}
              onChange={(e) => setOfferAmount(parseFloat(e.target.value) || 0)}
              step="0.001"
              min="0.001"
              className="w-full pl-10 pr-4 py-2 bg-surfaceGlass border border-surface rounded-lg text-text focus:outline-none focus:border-primary"
            />
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-textMuted">
              ETH
            </span>
          </div>
          <p className="text-xs text-textMuted">
            Standard rate: $0.50-$2.00 (≈0.001-0.005 ETH)
          </p>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell them about your collaboration idea..."
            rows={4}
            className="w-full p-3 bg-surfaceGlass border border-surface rounded-lg text-text placeholder-textMuted resize-none focus:outline-none focus:border-primary"
          />
          <p className="text-xs text-textMuted">
            {message.length}/280 characters
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-surface rounded-lg text-textMuted hover:text-text hover:border-primary transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSendRequest}
            disabled={!message.trim() || isLoading || offerAmount < 0.001}
            className={`
              flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all
              ${!message.trim() || isLoading || offerAmount < 0.001
                ? 'bg-surface text-textMuted cursor-not-allowed'
                : 'bg-primary text-white hover:bg-opacity-80'
              }
            `}
          >
            <Send className="w-4 h-4" />
            <span>{isLoading ? 'Sending...' : 'Send Request'}</span>
          </button>
        </div>

        {/* Terms */}
        <p className="text-xs text-textMuted text-center">
          Payment will be held in escrow until the collaboration is accepted or declined.
        </p>
      </div>
    </div>
  );
}