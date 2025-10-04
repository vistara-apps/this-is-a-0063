import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export const useSnippetStore = create((set, get) => ({
  user: null,
  snippets: [],
  vaults: [],
  templates: [],
  collabRequests: [],
  tips: [],

  initializeUser: (walletAddress) => {
    set({
      user: {
        walletAddress,
        username: `user_${walletAddress.slice(-4)}`,
        tier: 'free',
        totalSnippets: 0,
        totalEarnings: 0,
        createdAt: new Date().toISOString()
      }
    });
  },

  addSnippet: (snippetData) => {
    const snippet = {
      id: uuidv4(),
      ownerAddress: get().user?.walletAddress,
      ownerUsername: get().user?.username,
      title: snippetData.title || `Snippet ${get().snippets.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tipCount: 0,
      collabRequestCount: 0,
      ...snippetData
    };

    set(state => ({
      snippets: [snippet, ...state.snippets],
      user: state.user ? {
        ...state.user,
        totalSnippets: state.user.totalSnippets + 1
      } : state.user
    }));
  },

  addVault: (vaultData) => {
    const vault = {
      id: uuidv4(),
      ownerAddress: get().user?.walletAddress,
      collaborators: [],
      snippetCount: 0,
      isPublic: false,
      createdAt: new Date().toISOString(),
      ...vaultData
    };

    set(state => ({
      vaults: [vault, ...state.vaults]
    }));
  },

  addCollabRequest: (requestData) => {
    const request = {
      id: uuidv4(),
      senderAddress: get().user?.walletAddress,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...requestData
    };

    set(state => ({
      collabRequests: [request, ...state.collabRequests]
    }));
  },

  addTip: (tipData) => {
    const tip = {
      id: uuidv4(),
      senderAddress: get().user?.walletAddress,
      createdAt: new Date().toISOString(),
      ...tipData
    };

    set(state => ({
      tips: [tip, ...state.tips]
    }));
  },

  loadDemoData: () => {
    const demoVaults = [
      {
        id: 'vault-1',
        name: 'My Ideas',
        description: 'Random thoughts and concepts',
        templateType: 'custom',
        ownerAddress: 'demo',
        isPublic: false,
        snippetCount: 3
      },
      {
        id: 'vault-2',
        name: 'Summer Album',
        description: 'Working on my summer release',
        templateType: 'album',
        ownerAddress: 'demo',
        isPublic: true,
        snippetCount: 5
      },
      {
        id: 'vault-3',
        name: 'Battle Prep',
        description: 'Getting ready for the cypher',
        templateType: 'battle',
        ownerAddress: 'demo',
        isPublic: false,
        snippetCount: 2
      }
    ];

    const demoSnippets = [
      {
        id: 'snippet-1',
        title: 'Midnight Bars',
        transcriptText: 'Late night vibes when the city never sleeps, counting all my blessings while the world just weeps, started from the bottom now we climbing to the peak',
        duration: 45,
        detectedMood: 'dark',
        userTags: ['verse', 'introspective'],
        isPublic: true,
        vaultID: 'vault-1',
        ownerAddress: 'demo',
        ownerUsername: 'demo_user',
        waveformData: Array.from({ length: 50 }, () => Math.random() * 100),
        createdAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
      },
      {
        id: 'snippet-2',
        title: 'Summer Vibes',
        transcriptText: 'Golden hour hitting different when you feeling blessed, palm trees swaying got me never feeling stressed, good vibes only that\'s the way we manifest',
        duration: 38,
        detectedMood: 'hype',
        userTags: ['hook', 'summer', 'positive'],
        isPublic: true,
        vaultID: 'vault-2',
        ownerAddress: 'demo',
        ownerUsername: 'demo_user',
        waveformData: Array.from({ length: 50 }, () => Math.random() * 100),
        createdAt: new Date(Date.now() - 172800000).toISOString() // 2 days ago
      },
      {
        id: 'snippet-3',
        title: 'Flow State',
        transcriptText: 'Rhythm in my DNA, wordplay in my soul, every single bar that I spit got control, metaphors and punchlines that\'s just how I roll',
        duration: 52,
        detectedMood: 'hype',
        userTags: ['flow', 'wordplay', 'skills'],
        isPublic: true,
        vaultID: 'vault-3',
        ownerAddress: 'demo2',
        ownerUsername: 'lyric_master',
        waveformData: Array.from({ length: 50 }, () => Math.random() * 100),
        createdAt: new Date(Date.now() - 259200000).toISOString() // 3 days ago
      },
      {
        id: 'snippet-4',
        title: 'Deep Thoughts',
        transcriptText: 'Sometimes I wonder if the world will ever change, people fighting over things that seem so strange, maybe love and music can rearrange the pain',
        duration: 41,
        detectedMood: 'mellow',
        userTags: ['conscious', 'deep', 'message'],
        isPublic: true,
        vaultID: 'vault-1',
        ownerAddress: 'demo3',
        ownerUsername: 'conscious_mc',
        waveformData: Array.from({ length: 50 }, () => Math.random() * 100),
        createdAt: new Date(Date.now() - 345600000).toISOString() // 4 days ago
      }
    ];

    set({
      vaults: demoVaults,
      snippets: demoSnippets
    });
  }
}));