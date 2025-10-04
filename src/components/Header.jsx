import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Music, Vault, ShoppingBag, DollarSign } from 'lucide-react';

export function Header({ activeTab, setActiveTab, onEarningsClick }) {
  const tabs = [
    { id: 'feed', label: 'Feed', icon: Music },
    { id: 'vaults', label: 'Vaults', icon: Vault },
    { id: 'templates', label: 'Templates', icon: ShoppingBag },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">LyricVault</span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-glow'
                        : 'text-textMuted hover:text-text hover:bg-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onEarningsClick}
              className="flex items-center space-x-2 px-3 py-2 text-sm rounded-lg bg-success text-white hover:bg-opacity-80 transition-all"
            >
              <DollarSign className="w-4 h-4" />
              <span className="hidden sm:inline">Earnings</span>
            </button>
            
            <ConnectButton />
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-surface">
          <nav className="flex space-x-1 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-3 py-2 rounded-lg flex items-center justify-center space-x-2 transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-white shadow-glow'
                      : 'text-textMuted hover:text-text hover:bg-surface'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}