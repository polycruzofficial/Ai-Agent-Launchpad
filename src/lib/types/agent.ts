export type AgentDomain =
  | 'nft-curator'
  | 'defi-yield'
  | 'rwa-transfer'
  | 'loyalty'
  | 'gaming-npc'
  | 'social-influencer';

export type AgentStatus = 'draft' | 'simulating' | 'minting' | 'active' | 'paused' | 'stopped' | 'error';

export type TriggerType = 'time' | 'event' | 'price' | 'api';

export type MemoryType = 'short-term' | 'long-term' | 'shared';

export interface AgentIdentity {
  name: string;
  avatar: string;
  description: string;
  domain: AgentDomain;
  walletAddress?: string;
  kyaMetadata?: Record<string, string>;
}

export interface AgentTrigger {
  id: string;
  type: TriggerType;
  label: string;
  config: {
    // Time trigger
    cron?: string;
    // Event trigger
    contractAddress?: string;
    eventName?: string;
    chain?: string;
    // Price trigger
    asset?: string;
    condition?: 'above' | 'below' | 'crosses';
    threshold?: number;
    // API trigger
    webhookUrl?: string;
    method?: string;
  };
  enabled: boolean;
}

export interface AgentMemory {
  shortTerm: { enabled: boolean; ttl: number };
  longTerm: { enabled: boolean; namespace: string };
  shared: { enabled: boolean; poolId: string };
}

export interface AgentPermissions {
  maxSpendPerTx: number;
  dailyLimit: number;
  contractAllowlist: string[];
  chainWhitelist: string[];
  requireApproval: boolean;
  approvalThreshold: number;
}

export interface AgentRevenue {
  feePercent: number;
  subscriptionEnabled: boolean;
  subscriptionPrice: number;
  performanceFee: number;
  revenueSplit: {
    user: number;
    cruz: number;
    marketplace: number;
  };
}

export interface AgentAction {
  id: string;
  type: string;
  label: string;
  description: string;
  params: Record<string, unknown>;
}

export interface AgentGoal {
  naturalLanguage: string;
  parsedActions: AgentAction[];
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface Agent {
  id: string;
  identity: AgentIdentity;
  goal: AgentGoal;
  triggers: AgentTrigger[];
  memory: AgentMemory;
  permissions: AgentPermissions;
  revenue: AgentRevenue;
  actions: AgentAction[];
  status: AgentStatus;
  tokenId?: string;
  contractAddress?: string;
  createdAt: string;
  updatedAt: string;
  stats: AgentStats;
}

export interface AgentStats {
  totalTransactions: number;
  totalRevenue: number;
  successRate: number;
  uptime: number;
  lastActive: string;
  performanceScore: number;
}

export interface SimulationResult {
  id: string;
  agentId: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  actions: SimulatedAction[];
  gasEstimate: number;
  riskLevel: 'low' | 'medium' | 'high';
  timestamp: string;
}

export interface SimulatedAction {
  type: string;
  description: string;
  outcome: 'success' | 'reverted' | 'warning';
  gasUsed: number;
  details: string;
}
