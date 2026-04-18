import type { AgentDomain } from '../types/agent';

export interface AgentTemplate {
  id: string;
  name: string;
  domain: AgentDomain;
  description: string;
  color: string;
  goal: string;
  triggers: string[];
  actions: string[];
  estimatedSetup: string;
  popularity: number;
  features: string[];
}

export const agentTemplates: AgentTemplate[] = [
  {
    id: 'tpl-nft-curator',
    name: 'NFT Curator',
    domain: 'nft-curator',
    description:
      'Autonomously discovers, evaluates, and acquires high-potential NFTs based on rarity scores, collection trends, and floor price analysis.',
    color: '#8b5cf6',
    goal: 'Maximize NFT portfolio value by identifying undervalued assets',
    triggers: ['Floor price drops below threshold', 'New collection launch detected', 'Rarity score spike'],
    actions: [
      'Monitor OpenSea & Blur listings',
      'Analyze rarity and trait scores',
      'Execute buy orders',
      'List for profit at target price',
    ],
    estimatedSetup: '5 min',
    popularity: 94,
    features: [
      'Multi-marketplace monitoring',
      'Rarity score analysis',
      'Auto-bidding engine',
      'Profit-taking automation',
      'Collection trend tracking',
    ],
  },
  {
    id: 'tpl-defi-yield',
    name: 'DeFi Yield Optimizer',
    domain: 'defi-yield',
    description:
      'Automatically finds and reallocates funds to the highest-yielding DeFi protocols while managing risk exposure and gas costs.',
    color: '#06b6d4',
    goal: 'Maximize yield across DeFi protocols while minimizing risk',
    triggers: ['APY change exceeds 2%', 'New farming opportunity', 'Gas price drops below threshold'],
    actions: [
      'Scan yield aggregators',
      'Compare APY across protocols',
      'Rebalance positions',
      'Harvest and compound rewards',
    ],
    estimatedSetup: '8 min',
    popularity: 97,
    features: [
      'Cross-protocol yield scanning',
      'Impermanent loss tracking',
      'Gas-optimized rebalancing',
      'Auto-compounding',
      'Risk-adjusted returns',
    ],
  },
  {
    id: 'tpl-rwa-transfer',
    name: 'RWA Transfer Agent',
    domain: 'rwa-transfer',
    description:
      'Manages real-world asset tokenization transfers with compliance checks, KYC verification, and automated settlement.',
    color: '#f59e0b',
    goal: 'Facilitate compliant RWA transfers with automated verification',
    triggers: ['Transfer request received', 'Compliance check completed', 'Settlement window opens'],
    actions: [
      'Verify KYC/AML status',
      'Check transfer restrictions',
      'Execute compliant transfer',
      'Generate audit trail',
    ],
    estimatedSetup: '10 min',
    popularity: 78,
    features: [
      'KYC/AML verification',
      'Regulatory compliance checks',
      'Multi-jurisdiction support',
      'Automated settlement',
      'Audit trail generation',
    ],
  },
  {
    id: 'tpl-loyalty',
    name: 'Loyalty Distributor',
    domain: 'loyalty',
    description:
      'Distributes loyalty rewards, manages point systems, and creates gamified engagement campaigns using on-chain tokens.',
    color: '#ec4899',
    goal: 'Maximize user engagement through intelligent reward distribution',
    triggers: ['User milestone reached', 'Campaign schedule', 'Engagement threshold met'],
    actions: [
      'Calculate reward eligibility',
      'Distribute token rewards',
      'Update loyalty tiers',
      'Trigger engagement campaigns',
    ],
    estimatedSetup: '6 min',
    popularity: 85,
    features: [
      'Dynamic reward calculation',
      'Tiered loyalty system',
      'Batch distribution',
      'Engagement analytics',
      'Campaign automation',
    ],
  },
  {
    id: 'tpl-gaming-npc',
    name: 'Gaming NPC',
    domain: 'gaming-npc',
    description:
      'AI-powered NPC that trades in-game assets, manages virtual economies, and responds to player interactions autonomously.',
    color: '#10b981',
    goal: 'Create dynamic in-game economy through autonomous NPC behavior',
    triggers: ['Player interaction', 'Market price shift', 'Inventory threshold', 'Quest event'],
    actions: [
      'Process trade requests',
      'Adjust item prices dynamically',
      'Manage inventory levels',
      'Execute in-game transactions',
    ],
    estimatedSetup: '7 min',
    popularity: 82,
    features: [
      'Dynamic pricing engine',
      'Player interaction AI',
      'Inventory management',
      'Quest integration',
      'Economy balancing',
    ],
  },
  {
    id: 'tpl-social-influencer',
    name: 'Social Influencer',
    domain: 'social-influencer',
    description:
      'Autonomous social media agent that curates content, engages with communities, and promotes projects based on sentiment analysis.',
    color: '#6366f1',
    goal: 'Build and engage Web3 communities through intelligent social presence',
    triggers: ['Trending topic detected', 'Community sentiment shift', 'Scheduled posting window', 'Mention spike'],
    actions: [
      'Analyze trending topics',
      'Generate engagement content',
      'Respond to community',
      'Track sentiment metrics',
    ],
    estimatedSetup: '5 min',
    popularity: 91,
    features: [
      'Sentiment analysis',
      'Content curation',
      'Community engagement',
      'Trend detection',
      'Performance analytics',
    ],
  },
];
