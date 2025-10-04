import React from 'react';
import { X, TrendingUp, DollarSign, Users, Trophy } from 'lucide-react';

export function EarningsModal({ onClose }) {
  // Mock earnings data
  const earnings = {
    totalEarnings: 0.023,
    totalTips: 0.015,
    totalCollabs: 0.008,
    thisMonth: 0.012,
    tipCount: 15,
    collabCount: 3,
    topSnippet: 'Midnight Bars'
  };

  const recentTransactions = [
    { id: 1, type: 'tip', amount: 0.001, from: '@beatmaker_pro', snippet: 'Summer Vibes', date: '2 hours ago' },
    { id: 2, type: 'collab', amount: 0.002, from: '@lyricist_x', snippet: 'Dark Thoughts', date: '1 day ago' },
    { id: 3, type: 'tip', amount: 0.0005, from: '@rap_fan_99', snippet: 'Midnight Bars', date: '2 days ago' },
    { id: 4, type: 'tip', amount: 0.0015, from: '@producer_mike', snippet: 'Flow State', date: '3 days ago' },
  ];

  const formatEth = (amount) => `${amount.toFixed(4)} ETH`;
  const formatUsd = (amount) => `$${(amount * 2500).toFixed(2)}`; // Mock ETH price

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg w-full max-w-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-success" />
            <h2 className="text-xl font-bold">Earnings Dashboard</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surfaceGlass rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Earnings Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surfaceGlass rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm text-textMuted">Total Earnings</span>
            </div>
            <div className="text-xl font-bold">{formatEth(earnings.totalEarnings)}</div>
            <div className="text-sm text-textMuted">{formatUsd(earnings.totalEarnings)}</div>
          </div>

          <div className="bg-surfaceGlass rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-sm text-textMuted">This Month</span>
            </div>
            <div className="text-xl font-bold">{formatEth(earnings.thisMonth)}</div>
            <div className="text-sm text-success">+52% from last month</div>
          </div>

          <div className="bg-surfaceGlass rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="w-4 h-4 text-accent" />
              <span className="text-sm text-textMuted">Tips Received</span>
            </div>
            <div className="text-xl font-bold">{earnings.tipCount}</div>
            <div className="text-sm text-textMuted">{formatEth(earnings.totalTips)}</div>
          </div>

          <div className="bg-surfaceGlass rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Trophy className="w-4 h-4 text-warning" />
              <span className="text-sm text-textMuted">Collaborations</span>
            </div>
            <div className="text-xl font-bold">{earnings.collabCount}</div>
            <div className="text-sm text-textMuted">{formatEth(earnings.totalCollabs)}</div>
          </div>
        </div>

        {/* Top Performing Snippet */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-2">🏆 Top Performing Snippet</h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{earnings.topSnippet}</div>
              <div className="text-sm text-white text-opacity-90">
                8 tips • 2 collaboration requests
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold">{formatEth(0.008)}</div>
              <div className="text-sm text-white text-opacity-90">earned</div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <h3 className="font-semibold">Recent Transactions</h3>
          <div className="space-y-2">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="bg-surfaceGlass rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center
                      ${transaction.type === 'tip' ? 'bg-accent bg-opacity-20' : 'bg-primary bg-opacity-20'}
                    `}>
                      {transaction.type === 'tip' ? (
                        <DollarSign className="w-4 h-4 text-accent" />
                      ) : (
                        <Users className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium">
                        {transaction.type === 'tip' ? 'Tip' : 'Collaboration'} from {transaction.from}
                      </div>
                      <div className="text-sm text-textMuted">
                        For "{transaction.snippet}" • {transaction.date}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">+{formatEth(transaction.amount)}</div>
                    <div className="text-sm text-textMuted">{formatUsd(transaction.amount)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Withdraw Button */}
        <div className="bg-surfaceGlass rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Available to Withdraw</h4>
              <p className="text-sm text-textMuted">
                Minimum withdrawal: 0.01 ETH
              </p>
            </div>
            <button
              disabled={earnings.totalEarnings < 0.01}
              className={`
                px-4 py-2 rounded-lg font-medium transition-all
                ${earnings.totalEarnings >= 0.01
                  ? 'bg-success text-white hover:bg-opacity-80'
                  : 'bg-surface text-textMuted cursor-not-allowed'
                }
              `}
            >
              Withdraw {formatEth(earnings.totalEarnings)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}