'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Save,
  User,
  Target,
  Zap,
  Brain,
  Play,
  Eye,
  BarChart3,
  ShoppingCart,
  Tag,
  Send,
  Lock,
  Sprout,
  Bell,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import { AVATAR_KEYS, getAvatarIcon } from '@/lib/utils/icons';
import type { AgentDomain, TriggerType } from '@/lib/types/agent';

const DOMAIN_OPTIONS: { value: AgentDomain; label: string }[] = [
  { value: 'nft-curator', label: 'NFT Curator' },
  { value: 'defi-yield', label: 'DeFi Yield Optimizer' },
  { value: 'rwa-transfer', label: 'RWA Transfer Agent' },
  { value: 'loyalty', label: 'Loyalty Distributor' },
  { value: 'gaming-npc', label: 'Gaming NPC' },
  { value: 'social-influencer', label: 'Social Influencer' },
];

const TRIGGER_OPTIONS: { value: TriggerType; label: string; desc: string }[] = [
  { value: 'time', label: 'Time-based (Cron)', desc: 'Execute on a schedule' },
  { value: 'event', label: 'On-chain Event', desc: 'Listen for contract events' },
  { value: 'price', label: 'Price Oracle', desc: 'Trigger on price conditions' },
  { value: 'api', label: 'API Webhook', desc: 'Respond to HTTP callbacks' },
];

const ACTION_LIBRARY: { type: string; label: string; Icon: LucideIcon }[] = [
  { type: 'monitor', label: 'Monitor', Icon: Eye },
  { type: 'analyze', label: 'Analyze', Icon: BarChart3 },
  { type: 'buy', label: 'Buy / Swap', Icon: ShoppingCart },
  { type: 'sell', label: 'Sell / List', Icon: Tag },
  { type: 'transfer', label: 'Transfer', Icon: Send },
  { type: 'stake', label: 'Stake', Icon: Lock },
  { type: 'harvest', label: 'Harvest', Icon: Sprout },
  { type: 'notify', label: 'Notify', Icon: Bell },
];

const NODE_META: Record<string, { icon: React.ElementType; title: string; color: string; bg: string }> = {
  identity: { icon: User, title: 'Identity', color: 'text-primary', bg: 'bg-primary-light' },
  goal: { icon: Target, title: 'Goal', color: 'text-accent', bg: 'bg-secondary-light' },
  trigger: { icon: Zap, title: 'Trigger', color: 'text-warning', bg: 'bg-warning-light' },
  memory: { icon: Brain, title: 'Memory', color: 'text-success', bg: 'bg-success-light' },
  action: { icon: Play, title: 'Actions', color: 'text-danger', bg: 'bg-danger-light' },
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium text-foreground-secondary mb-1.5 uppercase tracking-wide">
      {children}
    </label>
  );
}

export function NodeConfigPanel() {
  const { nodes, selectedNodeId, configPanelOpen, updateNodeConfig, setConfigPanelOpen } =
    useBuilderStore();

  const node = nodes.find((n) => n.id === selectedNodeId);
  const [localConfig, setLocalConfig] = useState<Record<string, unknown>>({});

  useEffect(() => {
    if (node) setLocalConfig({ ...node.data.config });
  }, [node?.id, node]);

  if (!node) return null;

  const meta = NODE_META[node.data.type] ?? NODE_META.identity;
  const Icon = meta.icon;

  const setField = (key: string, value: unknown) =>
    setLocalConfig((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    updateNodeConfig(node.id, localConfig);
    setConfigPanelOpen(false);
  };

  return (
    <AnimatePresence>
      {configPanelOpen && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="absolute right-0 top-0 bottom-0 w-[400px] bg-background-secondary border-l border-border z-20 flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2.5">
              <div className={cn('flex items-center justify-center w-8 h-8 rounded-lg', meta.bg)}>
                <Icon className={cn('w-4 h-4', meta.color)} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Configure {meta.title}</h3>
                <p className="text-[11px] text-foreground-muted">Node ID: {node.id}</p>
              </div>
            </div>
            <button
              onClick={() => setConfigPanelOpen(false)}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-surface transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body - scrollable */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            {node.data.type === 'identity' && (
              <>
                <div>
                  <FieldLabel>Agent Name</FieldLabel>
                  <input
                    type="text"
                    value={(localConfig.name as string) ?? ''}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="e.g. AlphaVault"
                    className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>
                <div>
                  <FieldLabel>Avatar Icon</FieldLabel>
                  <div className="grid grid-cols-4 gap-1.5">
                    {AVATAR_KEYS.map((key) => {
                      const AIcon = getAvatarIcon(key);
                      const selected = localConfig.avatar === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setField('avatar', key)}
                          className={cn(
                            'flex flex-col items-center gap-1 p-2.5 rounded-lg border transition-all',
                            selected
                              ? 'bg-primary-light border-primary/40 text-primary'
                              : 'bg-surface border-border text-foreground-secondary hover:border-border-hover hover:text-foreground'
                          )}
                        >
                          <AIcon className="w-5 h-5" strokeWidth={1.75} />
                          <span className="text-[10px] font-medium">{key}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <FieldLabel>Description</FieldLabel>
                  <textarea
                    value={(localConfig.description as string) ?? ''}
                    onChange={(e) => setField('description', e.target.value)}
                    placeholder="What does this agent do?"
                    rows={3}
                    className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/60 transition-colors resize-none"
                  />
                </div>
                <div>
                  <FieldLabel>Domain</FieldLabel>
                  <select
                    value={(localConfig.domain as string) ?? 'nft-curator'}
                    onChange={(e) => setField('domain', e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors"
                  >
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {node.data.type === 'goal' && (
              <>
                <div>
                  <FieldLabel>Natural Language Goal</FieldLabel>
                  <textarea
                    value={(localConfig.naturalLanguage as string) ?? ''}
                    onChange={(e) => setField('naturalLanguage', e.target.value)}
                    placeholder="e.g. Maximize NFT floor price by monitoring rarity..."
                    rows={5}
                    className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/60 transition-colors resize-none"
                  />
                  <p className="text-[11px] text-foreground-muted mt-1.5">
                    Our AI will parse this into executable actions.
                  </p>
                </div>
                <div>
                  <FieldLabel>Priority</FieldLabel>
                  <div className="grid grid-cols-4 gap-1.5">
                    {['low', 'medium', 'high', 'critical'].map((p) => (
                      <button
                        key={p}
                        onClick={() => setField('priority', p)}
                        className={cn(
                          'h-9 rounded-lg text-xs font-medium capitalize transition-all',
                          localConfig.priority === p
                            ? 'bg-primary text-white border border-primary'
                            : 'bg-surface border border-border text-foreground-secondary hover:border-border-hover hover:text-foreground'
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {node.data.type === 'trigger' && (
              <>
                <div>
                  <FieldLabel>Trigger Type</FieldLabel>
                  <div className="space-y-2">
                    {TRIGGER_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setField('triggerType', opt.value)}
                        className={cn(
                          'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all border',
                          localConfig.triggerType === opt.value
                            ? 'bg-warning-light border-warning/40'
                            : 'bg-surface border-border hover:border-border-hover'
                        )}
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">{opt.label}</p>
                          <p className="text-[11px] text-foreground-muted mt-0.5">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                {localConfig.triggerType === 'time' && (
                  <div>
                    <FieldLabel>Cron Expression</FieldLabel>
                    <input
                      type="text"
                      value={(localConfig.cron as string) ?? ''}
                      onChange={(e) => setField('cron', e.target.value)}
                      placeholder="*/5 * * * *"
                      className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground font-mono placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                    />
                  </div>
                )}
                {localConfig.triggerType === 'event' && (
                  <>
                    <div>
                      <FieldLabel>Contract Address</FieldLabel>
                      <input
                        type="text"
                        value={(localConfig.contractAddress as string) ?? ''}
                        onChange={(e) => setField('contractAddress', e.target.value)}
                        placeholder="0x..."
                        className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground font-mono placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                      />
                    </div>
                    <div>
                      <FieldLabel>Event Name</FieldLabel>
                      <input
                        type="text"
                        value={(localConfig.eventName as string) ?? ''}
                        onChange={(e) => setField('eventName', e.target.value)}
                        placeholder="Transfer"
                        className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground font-mono placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                      />
                    </div>
                  </>
                )}
                {localConfig.triggerType === 'price' && (
                  <>
                    <div>
                      <FieldLabel>Asset</FieldLabel>
                      <input
                        type="text"
                        value={(localConfig.asset as string) ?? ''}
                        onChange={(e) => setField('asset', e.target.value)}
                        placeholder="ETH"
                        className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                      />
                    </div>
                    <div>
                      <FieldLabel>Threshold (USD)</FieldLabel>
                      <input
                        type="number"
                        value={(localConfig.threshold as number) ?? 0}
                        onChange={(e) => setField('threshold', parseFloat(e.target.value))}
                        placeholder="2500"
                        className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                      />
                    </div>
                  </>
                )}
                {localConfig.triggerType === 'api' && (
                  <div>
                    <FieldLabel>Webhook URL</FieldLabel>
                    <input
                      type="text"
                      value={(localConfig.webhookUrl as string) ?? ''}
                      onChange={(e) => setField('webhookUrl', e.target.value)}
                      placeholder="/api/webhook/agent-1"
                      className="w-full h-10 px-3 rounded-lg bg-surface border border-border text-sm text-foreground font-mono placeholder:text-foreground-muted focus:outline-none focus:border-primary/60"
                    />
                  </div>
                )}
              </>
            )}

            {node.data.type === 'memory' && (
              <>
                <p className="text-xs text-foreground-secondary mb-2">
                  Configure memory layers for your agent&apos;s context retention.
                </p>
                {[
                  { key: 'shortTerm', label: 'Short-term Memory', desc: 'Redis cache for recent context (TTL-based)' },
                  { key: 'longTerm', label: 'Long-term Memory', desc: 'Pinecone vector DB for persistent knowledge' },
                  { key: 'shared', label: 'Shared Memory Pool', desc: 'Cross-agent memory for team collaboration' },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setField(m.key, !localConfig[m.key])}
                    className={cn(
                      'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all border',
                      localConfig[m.key]
                        ? 'bg-success-light border-success/40'
                        : 'bg-surface border-border hover:border-border-hover'
                    )}
                  >
                    <div
                      className={cn(
                        'w-4 h-4 rounded border-2 mt-0.5 shrink-0 transition-colors',
                        localConfig[m.key] ? 'bg-success border-success' : 'border-border'
                      )}
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{m.label}</p>
                      <p className="text-[11px] text-foreground-muted mt-0.5">{m.desc}</p>
                    </div>
                  </button>
                ))}
              </>
            )}

            {node.data.type === 'action' && (
              <>
                <p className="text-xs text-foreground-secondary mb-2">
                  Select actions this agent can execute. Agents execute actions in response to triggers.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ACTION_LIBRARY.map((action) => {
                    const selected = (localConfig.actions as string[] | undefined)?.includes(action.type);
                    return (
                      <button
                        key={action.type}
                        onClick={() => {
                          const current = (localConfig.actions as string[] | undefined) ?? [];
                          const next = current.includes(action.type)
                            ? current.filter((a) => a !== action.type)
                            : [...current, action.type];
                          setField('actions', next);
                        }}
                        className={cn(
                          'flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all',
                          selected
                            ? 'bg-danger-light border-danger/40'
                            : 'bg-surface border-border hover:border-border-hover'
                        )}
                      >
                        <action.Icon
                          className={cn('w-5 h-5', selected ? 'text-danger' : 'text-foreground-secondary')}
                          strokeWidth={1.75}
                        />
                        <span className="text-xs font-medium text-foreground">{action.label}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-border flex items-center gap-2">
            <button
              onClick={() => setConfigPanelOpen(false)}
              className="flex-1 h-10 rounded-lg bg-surface border border-border text-sm font-medium text-foreground-secondary hover:bg-surface-hover hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
