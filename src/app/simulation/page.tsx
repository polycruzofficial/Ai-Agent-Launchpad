'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FlaskConical,
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Fuel,
  Shield,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAgentStore } from '@/lib/store/agentStore';
import { DOMAIN_LABEL_FULL, resolveAgentIcon } from '@/lib/utils/icons';
import type { SimulationResult, SimulatedAction } from '@/lib/types/agent';

type SimState = 'idle' | 'running' | 'done';

const MOCK_ACTIONS: Omit<SimulatedAction, 'outcome' | 'gasUsed'>[] = [
  { type: 'monitor', description: 'Scan Aave v3 lending pool on Ethereum mainnet', details: 'APY checked: 4.82%' },
  { type: 'analyze', description: 'Compare yield across 12 protocols', details: 'Best: Pendle 8.14% APY' },
  { type: 'simulate', description: 'Dry-run withdrawal from Compound', details: '0.5 ETH withdrawable' },
  { type: 'execute', description: 'Swap ETH → stETH via 1inch', details: '1:0.9987 rate' },
  { type: 'execute', description: 'Deposit into Pendle LP pool', details: 'Expected yield: 0.041 ETH/day' },
  { type: 'notify', description: 'Emit ReallocationComplete event', details: 'Revenue share updated' },
];

function generateSimulation(agentId: string): SimulationResult {
  const actions: SimulatedAction[] = MOCK_ACTIONS.map((a, i) => {
    const rand = Math.random();
    const outcome: SimulatedAction['outcome'] =
      rand > 0.88 ? 'warning' : rand > 0.96 ? 'reverted' : 'success';
    return {
      ...a,
      outcome,
      gasUsed: Math.round(35000 + Math.random() * 80000),
    };
  });

  const hasReverted = actions.some((a) => a.outcome === 'reverted');
  const hasWarning = actions.some((a) => a.outcome === 'warning');
  const totalGas = actions.reduce((sum, a) => sum + a.gasUsed, 0);

  return {
    id: `sim-${Date.now()}`,
    agentId,
    status: hasReverted ? 'failed' : 'success',
    actions,
    gasEstimate: totalGas,
    riskLevel: hasReverted ? 'high' : hasWarning ? 'medium' : 'low',
    timestamp: new Date().toISOString(),
  };
}

const RISK_CONFIG = {
  low: { label: 'Low Risk', color: 'text-success', bg: 'bg-success-light', border: 'border-success/30' },
  medium: { label: 'Medium Risk', color: 'text-warning', bg: 'bg-warning-light', border: 'border-warning/30' },
  high: { label: 'High Risk', color: 'text-danger', bg: 'bg-danger-light', border: 'border-danger/30' },
};

const OUTCOME_ICONS = {
  success: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success-light' },
  reverted: { icon: XCircle, color: 'text-danger', bg: 'bg-danger-light' },
  warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning-light' },
};

export default function SimulationPage() {
  const agents = useAgentStore((s) => s.agents);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id ?? '');
  const [state, setState] = useState<SimState>('idle');
  const [result, setResult] = useState<SimulationResult | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);

  const runSimulation = () => {
    if (!selectedAgentId) return;
    setState('running');
    setResult(null);
    setTimeout(() => {
      setResult(generateSimulation(selectedAgentId));
      setState('done');
    }, 2200);
  };

  return (
    <AppLayout title="Simulation Engine">
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary-light border border-secondary/20">
            <FlaskConical className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              Tenderly Simulation Engine
            </h2>
            <p className="text-sm text-foreground-secondary mt-1 max-w-xl">
              Dry-run your agent&apos;s actions on a forked chain before executing on mainnet. Preview
              outcomes, estimate gas, and catch issues before they cost you.
            </p>
          </div>
        </motion.div>

        {/* Agent Selector + Run */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl border border-border bg-surface"
        >
          <div className="flex flex-col md:flex-row md:items-end gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-foreground-secondary mb-2 uppercase tracking-wide">
                Select Agent
              </label>
              <select
                value={selectedAgentId}
                onChange={(e) => {
                  setSelectedAgentId(e.target.value);
                  setState('idle');
                  setResult(null);
                }}
                className="w-full h-11 px-3 rounded-lg bg-background-secondary border border-border text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors"
              >
                <option value="">Choose an agent...</option>
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.identity.name} — {DOMAIN_LABEL_FULL[agent.identity.domain] ?? agent.identity.domain}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={runSimulation}
              disabled={!selectedAgentId || state === 'running'}
              className={cn(
                'flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold transition-all',
                !selectedAgentId || state === 'running'
                  ? 'bg-surface-hover text-foreground-muted cursor-not-allowed border border-border'
                  : 'bg-primary hover:bg-primary-hover text-white'
              )}
              style={
                selectedAgentId && state !== 'running'
                  ? { boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)' }
                  : {}
              }
            >
              {state === 'running' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run Simulation
                </>
              )}
            </button>
          </div>

          {selectedAgent && (() => {
            const SelectedIcon = resolveAgentIcon(
              selectedAgent.identity.avatar,
              selectedAgent.identity.domain
            );
            return (
            <div className="mt-4 pt-4 border-t border-border flex items-center gap-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-light border border-primary/20 text-primary">
                <SelectedIcon className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {selectedAgent.identity.name}
                </p>
                <p className="text-xs text-foreground-muted truncate">
                  {selectedAgent.goal.naturalLanguage}
                </p>
              </div>
              <span
                className={cn(
                  'text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border',
                  selectedAgent.status === 'active'
                    ? 'bg-success-light text-success border-success/20'
                    : 'bg-warning-light text-warning border-warning/20'
                )}
              >
                {selectedAgent.status}
              </span>
            </div>
            );
          })()}
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {state === 'running' && (
            <motion.div
              key="running"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="p-10 rounded-2xl border border-border bg-surface flex flex-col items-center justify-center gap-4"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <FlaskConical className="w-6 h-6 text-primary absolute inset-0 m-auto" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground">Forking mainnet...</p>
                <p className="text-xs text-foreground-muted mt-1">
                  Executing agent actions in sandboxed environment
                </p>
              </div>
            </motion.div>
          )}

          {state === 'done' && result && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Summary Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Status */}
                <div
                  className={cn(
                    'p-5 rounded-2xl border',
                    result.status === 'success'
                      ? 'bg-success-light border-success/30'
                      : 'bg-danger-light border-danger/30'
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {result.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    ) : (
                      <XCircle className="w-5 h-5 text-danger" />
                    )}
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
                      Status
                    </span>
                  </div>
                  <p
                    className={cn(
                      'text-2xl font-bold',
                      result.status === 'success' ? 'text-success' : 'text-danger'
                    )}
                  >
                    {result.status === 'success' ? 'Passed' : 'Failed'}
                  </p>
                  <p className="text-xs text-foreground-muted mt-1">
                    {result.actions.length} actions simulated
                  </p>
                </div>

                {/* Gas Estimate */}
                <div className="p-5 rounded-2xl border border-border bg-surface">
                  <div className="flex items-center gap-2 mb-2">
                    <Fuel className="w-5 h-5 text-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
                      Gas Estimate
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-foreground tabular-nums">
                    {result.gasEstimate.toLocaleString()}
                  </p>
                  <p className="text-xs text-foreground-muted mt-1">
                    ~${((result.gasEstimate * 20e-9 * 2500) | 0).toFixed(2)} @ 20 gwei
                  </p>
                </div>

                {/* Risk Level */}
                <div
                  className={cn(
                    'p-5 rounded-2xl border',
                    RISK_CONFIG[result.riskLevel].bg,
                    RISK_CONFIG[result.riskLevel].border
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className={cn('w-5 h-5', RISK_CONFIG[result.riskLevel].color)} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
                      Risk Level
                    </span>
                  </div>
                  <p className={cn('text-2xl font-bold', RISK_CONFIG[result.riskLevel].color)}>
                    {RISK_CONFIG[result.riskLevel].label}
                  </p>
                  <p className="text-xs text-foreground-muted mt-1">
                    Based on outcome analysis
                  </p>
                </div>
              </div>

              {/* Actions Timeline */}
              <div className="p-5 rounded-2xl border border-border bg-surface">
                <h3 className="text-sm font-semibold text-foreground mb-4">
                  Execution Timeline
                </h3>
                <div className="space-y-3">
                  {result.actions.map((action, i) => {
                    const cfg = OUTCOME_ICONS[action.outcome];
                    const Icon = cfg.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.06 }}
                        className="flex items-start gap-3 p-3 rounded-lg border border-border bg-background-secondary"
                      >
                        <div
                          className={cn(
                            'flex items-center justify-center w-8 h-8 rounded-lg shrink-0',
                            cfg.bg
                          )}
                        >
                          <Icon className={cn('w-4 h-4', cfg.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono uppercase text-foreground-muted">
                              Step {i + 1}
                            </span>
                            <span className="text-xs font-medium text-foreground-secondary capitalize">
                              {action.type}
                            </span>
                            <ArrowRight className="w-3 h-3 text-foreground-muted" />
                            <span className="text-[10px] font-mono text-foreground-muted tabular-nums">
                              {action.gasUsed.toLocaleString()} gas
                            </span>
                          </div>
                          <p className="text-sm text-foreground mt-1">{action.description}</p>
                          <p className="text-xs text-foreground-muted mt-0.5">{action.details}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {state === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-16 rounded-2xl border border-dashed border-border bg-surface/50 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary-light border border-secondary/20 flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Ready to Simulate</h3>
              <p className="text-xs text-foreground-secondary mt-1 max-w-sm mx-auto">
                Select an agent and click &quot;Run Simulation&quot; to preview its actions on a forked
                chain before going live.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
}
