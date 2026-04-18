'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  Pause,
  Square,
  Edit3,
  FlaskConical,
  Activity,
  DollarSign,
  CheckCircle2,
  Clock,
  Target,
  Zap,
  Shield,
  BarChart3,
  AlertTriangle,
  Copy,
  ExternalLink,
  Timer,
  Webhook,
  TrendingUp,
  Calendar,
  Wallet,
} from 'lucide-react';
import { useWallet } from '@/lib/context/WalletContext';
import { useAgentStore } from '@/lib/store/agentStore';
import { DOMAIN_LABEL_FULL, resolveAgentIcon } from '@/lib/utils/icons';
import type { AgentTrigger } from '@/lib/types/agent';

// ═════════════════════════════════════════════════════════════════════════════
//  Agent Detail — Apple-style control room for a single agent.
// ═════════════════════════════════════════════════════════════════════════════

const DOMAIN_LABELS = DOMAIN_LABEL_FULL;

const TRIGGER_ICONS: Record<string, React.ElementType> = {
  time: Timer,
  event: Zap,
  price: TrendingUp,
  api: Webhook,
};

const MOCK_ACTIVITY = [
  { id: '1', time: '2 min ago', action: 'Rebalanced portfolio', detail: 'Moved 0.5 ETH from Aave to Curve (APY +2.3%)', type: 'success' as const },
  { id: '2', time: '7 min ago', action: 'Scanned protocols', detail: 'Checked 12 protocols — no rebalance needed', type: 'info' as const },
  { id: '3', time: '12 min ago', action: 'Harvested rewards', detail: 'Collected 0.012 ETH in yield rewards', type: 'success' as const },
  { id: '4', time: '17 min ago', action: 'Scanned protocols', detail: 'Checked 12 protocols — APY change detected', type: 'info' as const },
  { id: '5', time: '22 min ago', action: 'Transaction reverted', detail: 'Slippage too high on Uniswap swap — retrying', type: 'warning' as const },
  { id: '6', time: '27 min ago', action: 'Rebalanced portfolio', detail: 'Moved 0.3 ETH from Compound to Aave (APY +1.1%)', type: 'success' as const },
  { id: '7', time: '1 hr ago', action: 'Approval requested', detail: 'Awaiting user approval for 1.0 ETH transaction', type: 'warning' as const },
  { id: '8', time: '2 hrs ago', action: 'Agent started', detail: 'Agent resumed after scheduled maintenance window', type: 'info' as const },
];

export default function AgentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const { getAgent, pauseAgent, resumeAgent, stopAgent } = useAgentStore();
  const { isAuthenticated, shortAddress, openModal } = useWallet();
  const agent = getAgent(id);
  const [confirmStop, setConfirmStop] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!agent) {
    return (
      <div className="min-h-screen bg-black text-white">
        <AgentNav
          isAuthenticated={isAuthenticated}
          shortAddress={shortAddress}
          openModal={openModal}
        />
        <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              Agent not found
            </h2>
            <p className="text-sm text-white/50 mb-6">
              No agent exists with id &ldquo;{id}&rdquo;.
            </p>
            <Link
              href="/agents"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to my agents
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isActive = agent.status === 'active';
  const isPaused = agent.status === 'paused';
  const isStopped = agent.status === 'stopped';

  const handleCopyAddress = () => {
    if (!agent.contractAddress) return;
    navigator.clipboard.writeText(agent.contractAddress).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handlePauseResume = () => {
    if (isActive) pauseAgent(agent.id);
    else if (isPaused) resumeAgent(agent.id);
  };

  const handleEmergencyStop = () => {
    if (confirmStop) {
      stopAgent(agent.id);
      setConfirmStop(false);
    } else {
      setConfirmStop(true);
      setTimeout(() => setConfirmStop(false), 4000);
    }
  };

  const createdDate = new Date(agent.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const AgentIcon = resolveAgentIcon(agent.identity.avatar, agent.identity.domain);

  return (
    <div className="min-h-screen bg-black text-white">
      <AgentNav
        isAuthenticated={isAuthenticated}
        shortAddress={shortAddress}
        openModal={openModal}
      />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push('/agents')}
          className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-3 h-3" />
          Back to my agents
        </motion.button>

        {/* Identity hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 mb-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex items-start gap-5 flex-1 min-w-0">
              <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-white/5 border border-white/10 text-white shrink-0">
                <AgentIcon className="w-9 h-9" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                    {DOMAIN_LABELS[agent.identity.domain] ?? agent.identity.domain}
                  </p>
                  <StatusPill status={agent.status} />
                </div>
                <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] mb-3">
                  {agent.identity.name}
                </h1>
                <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-2xl mb-5">
                  {agent.identity.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Created {createdDate}
                  </span>
                  {agent.tokenId && (
                    <span className="flex items-center gap-1.5">
                      <span className="text-white/40">Token</span>
                      <span className="text-white font-mono">{agent.tokenId}</span>
                    </span>
                  )}
                </div>

                {agent.contractAddress && (
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-xs font-mono text-white/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                      {agent.contractAddress}
                    </span>
                    <button
                      onClick={handleCopyAddress}
                      className="text-white/40 hover:text-white transition-colors"
                      title="Copy address"
                    >
                      {copied ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href={`https://polygonscan.com/address/${agent.contractAddress}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/40 hover:text-white transition-colors"
                      title="View on explorer"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2 shrink-0">
              {(isActive || isPaused) && (
                <button
                  onClick={handlePauseResume}
                  className="flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all"
                >
                  {isActive ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  {isActive ? 'Pause' : 'Resume'}
                </button>
              )}
              <Link
                href={`/builder?agent=${agent.id}`}
                className="flex items-center gap-2 h-10 px-5 rounded-full border border-white/15 bg-white/5 text-white text-xs font-medium hover:bg-white/10 transition-all"
              >
                <Edit3 className="w-4 h-4" />
                Edit
              </Link>
              <Link
                href="/simulation"
                className="flex items-center gap-2 h-10 px-5 rounded-full border border-white/15 bg-white/5 text-white text-xs font-medium hover:bg-white/10 transition-all"
              >
                <FlaskConical className="w-4 h-4" />
                Simulate
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            label="Transactions"
            value={agent.stats.totalTransactions.toLocaleString()}
            icon={<Activity className="w-4 h-4" />}
            delay={0.1}
          />
          <StatCard
            label="Revenue"
            value={
              agent.stats.totalRevenue > 0
                ? `${agent.stats.totalRevenue.toFixed(2)} ETH`
                : '—'
            }
            sub={
              agent.stats.totalRevenue > 0
                ? `≈ $${(agent.stats.totalRevenue * 2400).toLocaleString()}`
                : undefined
            }
            icon={<DollarSign className="w-4 h-4" />}
            delay={0.15}
          />
          <StatCard
            label="Success rate"
            value={
              agent.stats.successRate > 0 ? `${agent.stats.successRate}%` : '—'
            }
            icon={<CheckCircle2 className="w-4 h-4" />}
            delay={0.2}
          />
          <StatCard
            label="Uptime"
            value={agent.stats.uptime > 0 ? `${agent.stats.uptime}%` : '—'}
            icon={<BarChart3 className="w-4 h-4" />}
            delay={0.25}
          />
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Left */}
          <div className="lg:col-span-2 space-y-5">
            {/* Goal */}
            <Panel icon={<Target className="w-4 h-4" />} title="Agent goal" delay={0.3}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 mb-5">
                <p className="text-sm text-white/80 leading-relaxed italic">
                  &ldquo;{agent.goal.naturalLanguage}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] uppercase tracking-wider text-white/40">
                  Priority
                </span>
                <span
                  className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full border ${priorityBadge(
                    agent.goal.priority
                  )}`}
                >
                  {agent.goal.priority}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-wider text-white/40 mb-3">
                Parsed actions
              </p>
              <div className="space-y-2">
                {agent.goal.parsedActions.map((action, i) => (
                  <div
                    key={action.id}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs font-semibold shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {action.label}
                      </p>
                      <p className="text-xs text-white/50 truncate">
                        {action.description}
                      </p>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono">
                      {action.type}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>

            {/* Triggers */}
            <Panel icon={<Zap className="w-4 h-4" />} title="Triggers" delay={0.35}>
              <div className="space-y-2">
                {agent.triggers.map((trigger) => (
                  <TriggerRow key={trigger.id} trigger={trigger} />
                ))}
              </div>
            </Panel>

            {/* Activity log */}
            <Panel icon={<Clock className="w-4 h-4" />} title="Activity" delay={0.4}>
              <div>
                {MOCK_ACTIVITY.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    className="flex gap-3 py-3 border-b border-white/5 last:border-0"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                        item.type === 'success'
                          ? 'bg-green-400'
                          : item.type === 'warning'
                          ? 'bg-yellow-400'
                          : 'bg-white/40'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <p className="text-sm font-medium text-white truncate">
                          {item.action}
                        </p>
                        <span className="text-[10px] text-white/40 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>
                      <p className="text-xs text-white/50">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Panel>
          </div>

          {/* Right */}
          <div className="space-y-5">
            <Panel icon={<Shield className="w-4 h-4" />} title="Permissions" delay={0.32}>
              <Row
                label="Max per tx"
                value={`${agent.permissions.maxSpendPerTx} ETH`}
              />
              <Row
                label="Daily limit"
                value={`${agent.permissions.dailyLimit} ETH`}
              />
              <Row
                label="Approval required"
                value={agent.permissions.requireApproval ? 'Yes' : 'No'}
                valueClass={
                  agent.permissions.requireApproval
                    ? 'text-yellow-400'
                    : 'text-green-400'
                }
              />
              {agent.permissions.requireApproval && (
                <Row
                  label="Approval threshold"
                  value={`${agent.permissions.approvalThreshold} ETH`}
                />
              )}
              <div className="pt-3">
                <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2">
                  Chains
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {agent.permissions.chainWhitelist.length > 0 ? (
                    agent.permissions.chainWhitelist.map((c) => (
                      <span
                        key={c}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 capitalize"
                      >
                        {c}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-white/40">
                      No chain restrictions
                    </span>
                  )}
                </div>
              </div>
            </Panel>

            <Panel icon={<DollarSign className="w-4 h-4" />} title="Revenue" delay={0.36}>
              <Row label="Fee" value={`${agent.revenue.feePercent}%`} />
              {agent.revenue.performanceFee > 0 && (
                <Row
                  label="Performance fee"
                  value={`${agent.revenue.performanceFee}%`}
                />
              )}
              {agent.revenue.subscriptionEnabled && (
                <Row
                  label="Subscription"
                  value={`$${agent.revenue.subscriptionPrice}/mo`}
                />
              )}
              <div className="pt-3">
                <p className="text-[10px] uppercase tracking-wider text-white/40 mb-3">
                  Revenue split
                </p>
                <div className="space-y-2.5">
                  {[
                    {
                      label: 'You',
                      value: agent.revenue.revenueSplit.user,
                      color: '#ffffff',
                    },
                    {
                      label: 'CRUZ',
                      value: agent.revenue.revenueSplit.cruz,
                      color: '#a78bfa',
                    },
                    {
                      label: 'Marketplace',
                      value: agent.revenue.revenueSplit.marketplace,
                      color: '#22d3ee',
                    },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="flex items-center gap-2">
                      <span className="text-xs text-white/60 w-20 shrink-0">
                        {label}
                      </span>
                      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${value}%`, background: color }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-white w-8 text-right shrink-0">
                        {value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>

            {/* Emergency */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="rounded-3xl border border-red-500/20 bg-red-500/[0.04] p-6"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  Emergency controls
                </h3>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-5">
                Halt agent activity instantly. Emergency stop is irreversible
                without redeployment.
              </p>
              <div className="space-y-2">
                {!isStopped && (isActive || isPaused) && (
                  <button
                    onClick={handlePauseResume}
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-full border border-white/15 bg-white/5 text-white text-xs font-semibold hover:bg-white/10 transition-all"
                  >
                    <Pause className="w-4 h-4" />
                    {isActive ? 'Pause agent' : 'Resume agent'}
                  </button>
                )}
                {!isStopped && (
                  <button
                    onClick={handleEmergencyStop}
                    className={`w-full flex items-center justify-center gap-2 h-10 rounded-full text-xs font-semibold transition-all ${
                      confirmStop
                        ? 'bg-red-500 text-white animate-pulse'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Square className="w-4 h-4" />
                    {confirmStop ? 'Confirm emergency stop' : 'Emergency stop'}
                  </button>
                )}
                {isStopped && (
                  <div className="w-full flex items-center justify-center gap-2 h-10 rounded-full bg-white/5 border border-white/10 text-xs text-white/50">
                    <Square className="w-4 h-4" />
                    Agent is stopped
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function Panel({
  icon,
  title,
  delay,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="rounded-3xl border border-white/10 bg-white/[0.02] p-6"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-white tracking-tight">
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}

function StatCard({
  label,
  value,
  sub,
  icon,
  delay,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-colors"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          {label}
        </span>
        <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
          {icon}
        </span>
      </div>
      <p className="text-3xl font-semibold text-white tracking-tight">{value}</p>
      {sub && <p className="text-xs text-white/50 mt-1">{sub}</p>}
    </motion.div>
  );
}

function Row({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
      <span className="text-xs text-white/50">{label}</span>
      <span className={`text-xs font-semibold ${valueClass ?? 'text-white'}`}>
        {value}
      </span>
    </div>
  );
}

function TriggerRow({ trigger }: { trigger: AgentTrigger }) {
  const Icon = TRIGGER_ICONS[trigger.type] ?? Zap;
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3">
      <div
        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
          trigger.enabled
            ? 'bg-white/5 border-white/10 text-white'
            : 'bg-white/[0.02] border-white/5 text-white/40'
        }`}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{trigger.label}</p>
        <p className="text-[10px] uppercase tracking-wider text-white/40 capitalize">
          {trigger.type} trigger
        </p>
      </div>
      <span
        className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full border ${
          trigger.enabled
            ? 'bg-green-400/10 text-green-400 border-green-400/20'
            : 'bg-white/5 text-white/50 border-white/10'
        }`}
      >
        {trigger.enabled ? 'Active' : 'Disabled'}
      </span>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: 'bg-green-400/10 text-green-400 border-green-400/20',
    paused: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20',
    stopped: 'bg-red-400/10 text-red-400 border-red-400/20',
    draft: 'bg-white/5 text-white/60 border-white/10',
    simulating: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    minting: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
    error: 'bg-red-400/10 text-red-400 border-red-400/20',
  };
  return (
    <span
      className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border ${
        map[status] ?? map.draft
      }`}
    >
      {status}
    </span>
  );
}

function priorityBadge(priority: string) {
  switch (priority) {
    case 'critical':
      return 'bg-red-400/10 text-red-400 border-red-400/20';
    case 'high':
      return 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20';
    case 'medium':
      return 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20';
    default:
      return 'bg-white/5 text-white/60 border-white/10';
  }
}

// ─── Nav ────────────────────────────────────────────────────────────────────

function AgentNav({
  isAuthenticated,
  shortAddress,
  openModal,
}: {
  isAuthenticated: boolean;
  shortAddress: string | null;
  openModal: () => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-white text-black">
            <Zap className="w-4 h-4" strokeWidth={2.5} />
          </div>
          <span className="text-[13px] font-semibold tracking-[0.25em] text-white">
            POLYCRUZ
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-[13px] text-white/70">
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/builder" className="hover:text-white transition-colors">
            Studio
          </Link>
          <Link href="/templates" className="hover:text-white transition-colors">
            Marketplace
          </Link>
          <Link href="/agents" className="text-white">
            My agents
          </Link>
        </div>

        <button
          onClick={openModal}
          className="flex items-center gap-2 h-8 px-4 rounded-full bg-white text-black text-[12px] font-semibold hover:bg-white/90 transition-all"
        >
          {isAuthenticated ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="font-mono">{shortAddress}</span>
            </>
          ) : (
            <>
              <Wallet className="w-3.5 h-3.5" />
              Connect
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
