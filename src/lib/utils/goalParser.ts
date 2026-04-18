import type { AgentAction } from '../types/agent';

interface ParsedGoal {
  actions: AgentAction[];
  summary: string;
  estimatedSteps: number;
}

const ACTION_PATTERNS: Record<string, { keywords: string[]; type: string; description: string }> = {
  monitor: {
    keywords: ['monitor', 'watch', 'track', 'observe', 'scan', 'detect'],
    type: 'monitor',
    description: 'Continuously monitor on-chain or off-chain data sources',
  },
  analyze: {
    keywords: ['analyze', 'compare', 'evaluate', 'assess', 'score', 'rank', 'check'],
    type: 'analyze',
    description: 'Analyze data and compute metrics or scores',
  },
  execute: {
    keywords: ['buy', 'sell', 'swap', 'transfer', 'send', 'mint', 'stake', 'unstake', 'bridge'],
    type: 'execute',
    description: 'Execute an on-chain transaction',
  },
  optimize: {
    keywords: ['maximize', 'minimize', 'optimize', 'rebalance', 'compound', 'harvest'],
    type: 'optimize',
    description: 'Optimize parameters or positions for best outcomes',
  },
  distribute: {
    keywords: ['distribute', 'airdrop', 'reward', 'allocate', 'split'],
    type: 'distribute',
    description: 'Distribute tokens or rewards to recipients',
  },
  notify: {
    keywords: ['alert', 'notify', 'report', 'log', 'announce'],
    type: 'notify',
    description: 'Send notifications or generate reports',
  },
};

export function parseGoal(naturalLanguage: string): ParsedGoal {
  const lower = naturalLanguage.toLowerCase();
  const matchedActions: AgentAction[] = [];
  let idCounter = 1;

  for (const [key, pattern] of Object.entries(ACTION_PATTERNS)) {
    const matched = pattern.keywords.some((kw) => lower.includes(kw));
    if (matched) {
      matchedActions.push({
        id: `parsed-${idCounter++}`,
        type: pattern.type,
        label: key.charAt(0).toUpperCase() + key.slice(1),
        description: pattern.description,
        params: {},
      });
    }
  }

  // If no patterns matched, add a generic action
  if (matchedActions.length === 0) {
    matchedActions.push({
      id: 'parsed-1',
      type: 'custom',
      label: 'Custom Action',
      description: 'Execute custom logic based on the goal',
      params: { goal: naturalLanguage },
    });
  }

  return {
    actions: matchedActions,
    summary: `Parsed ${matchedActions.length} action(s) from goal`,
    estimatedSteps: matchedActions.length,
  };
}
