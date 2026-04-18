'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Activity, Clock, ChevronRight, Zap } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { resolveAgentIcon } from '@/lib/utils/icons';
import type { Agent, AgentStatus } from '@/lib/types/agent';

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

const statusConfig: Record<
  AgentStatus,
  { label: string; dotClass: string; badgeClass: string; pulse?: boolean }
> = {
  active: {
    label: 'Active',
    dotClass: 'bg-success',
    badgeClass: 'bg-success-light text-success border-success/20',
    pulse: true,
  },
  paused: {
    label: 'Paused',
    dotClass: 'bg-warning',
    badgeClass: 'bg-warning-light text-warning border-warning/20',
  },
  draft: {
    label: 'Draft',
    dotClass: 'bg-foreground-muted',
    badgeClass: 'bg-background-secondary text-foreground-muted border-border',
  },
  stopped: {
    label: 'Stopped',
    dotClass: 'bg-danger',
    badgeClass: 'bg-danger-light text-danger border-danger/20',
  },
  error: {
    label: 'Error',
    dotClass: 'bg-danger',
    badgeClass: 'bg-danger-light text-danger border-danger/20',
    pulse: true,
  },
  simulating: {
    label: 'Simulating',
    dotClass: 'bg-secondary',
    badgeClass: 'bg-secondary-light text-secondary border-secondary/20',
    pulse: true,
  },
  minting: {
    label: 'Minting',
    dotClass: 'bg-primary',
    badgeClass: 'bg-primary-light text-primary border-primary/20',
    pulse: true,
  },
};

const domainColors: Record<string, string> = {
  'nft-curator': '#8b5cf6',
  'defi-yield': '#06b6d4',
  'rwa-transfer': '#f59e0b',
  loyalty: '#ec4899',
  'gaming-npc': '#10b981',
  'social-influencer': '#6366f1',
};

const domainLabels: Record<string, string> = {
  'nft-curator': 'NFT Curator',
  'defi-yield': 'DeFi Yield',
  'rwa-transfer': 'RWA Transfer',
  loyalty: 'Loyalty',
  'gaming-npc': 'Gaming NPC',
  'social-influencer': 'Social',
};

function formatLastActive(iso: string): string {
  if (!iso) return 'Never';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

function PerformanceBar({ score }: { score: number }) {
  const color = score >= 85 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-background-secondary overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </div>
      <span className="text-xs font-semibold tabular-nums" style={{ color }}>
        {score}
      </span>
    </div>
  );
}

export function AgentCard({ agent, index = 0 }: AgentCardProps) {
  const router = useRouter();
  const status = statusConfig[agent.status] ?? statusConfig.draft;
  const domainColor = domainColors[agent.identity.domain] ?? '#7c3aed';
  const domainLabel = domainLabels[agent.identity.domain] ?? agent.identity.domain;
  const AgentIcon = resolveAgentIcon(agent.identity.avatar, agent.identity.domain);

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ x: 3 }}
      onClick={() => router.push(`/agents/${agent.id}`)}
      className={cn(
        'group flex items-center gap-4 p-4 rounded-xl border border-border bg-surface',
        'hover:bg-surface-hover hover:border-border-hover',
        'cursor-pointer transition-all duration-200'
      )}
    >
      {/* Avatar */}
      <div
        className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{ background: `${domainColor}18`, border: `1px solid ${domainColor}30` }}
      >
        <AgentIcon className="w-5 h-5" style={{ color: domainColor }} strokeWidth={1.75} />
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-foreground truncate">{agent.identity.name}</span>
          {/* Status badge */}
          <span
            className={cn(
              'inline-flex items-center gap-1 shrink-0 text-xs font-medium px-2 py-0.5 rounded-full border',
              status.badgeClass
            )}
          >
            <span
              className={cn('w-1.5 h-1.5 rounded-full', status.dotClass, status.pulse && 'animate-pulse')}
            />
            {status.label}
          </span>
        </div>

        {/* Domain */}
        <span
          className="text-xs font-medium"
          style={{ color: domainColor }}
        >
          {domainLabel}
        </span>

        {/* Performance bar */}
        <div className="mt-2">
          <PerformanceBar score={agent.stats.performanceScore} />
        </div>
      </div>

      {/* Right side: last active + chevron */}
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <div className="flex items-center gap-1 text-xs text-foreground-muted">
          <Clock className="w-3 h-3" />
          <span>{formatLastActive(agent.stats.lastActive)}</span>
        </div>

        <div className="flex items-center gap-1 text-xs text-foreground-muted">
          <Activity className="w-3 h-3" />
          <span>{agent.stats.successRate > 0 ? `${agent.stats.successRate}%` : '—'}</span>
        </div>

        <ChevronRight className="w-4 h-4 text-foreground-muted group-hover:text-foreground-secondary transition-colors mt-auto" />
      </div>
    </motion.div>
  );
}

// Compact version used when showing revenue metric in the card
export function AgentCardCompact({ agent, index = 0 }: AgentCardProps) {
  const router = useRouter();
  const status = statusConfig[agent.status] ?? statusConfig.draft;
  const domainColor = domainColors[agent.identity.domain] ?? '#7c3aed';
  const AgentIcon = resolveAgentIcon(agent.identity.avatar, agent.identity.domain);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      onClick={() => router.push(`/agents/${agent.id}`)}
      className={cn(
        'group flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border bg-background-secondary',
        'hover:bg-surface hover:border-border-hover cursor-pointer transition-all duration-150'
      )}
    >
      <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg" style={{ background: `${domainColor}18`, border: `1px solid ${domainColor}30` }}>
        <AgentIcon className="w-3.5 h-3.5" style={{ color: domainColor }} strokeWidth={1.75} />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{agent.identity.name}</p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={cn('w-1.5 h-1.5 rounded-full', status.dotClass, status.pulse && 'animate-pulse')}
          />
          <span className="text-xs text-foreground-muted">{status.label}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Zap className="w-3.5 h-3.5" style={{ color: domainColor }} />
        <span className="text-xs font-semibold" style={{ color: domainColor }}>
          {agent.stats.performanceScore || '—'}
        </span>
      </div>
    </motion.div>
  );
}
