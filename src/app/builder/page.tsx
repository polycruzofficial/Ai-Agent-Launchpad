'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  Loader2,
  Rocket,
  Shield,
  Sparkles,
  Target,
  Wallet,
  Zap,
} from 'lucide-react';
import { useAccount } from 'wagmi';
import { useWallet } from '@/lib/context/WalletContext';
import { useAgentStore } from '@/lib/store/agentStore';
import { agentTemplates, type AgentTemplate } from '@/lib/templates/agentTemplates';
import {
  AVATAR_KEYS,
  DOMAIN_LABEL,
  getAvatarIcon,
  getDomainIcon,
} from '@/lib/utils/icons';
import type { Agent, AgentDomain } from '@/lib/types/agent';

// ═════════════════════════════════════════════════════════════════════════════
//  Builder — multi-step Apple-style agent creation wizard.
//  Users pick a template (or blank), fill identity/goal/triggers/permissions/
//  revenue, then mint. Saved into the Zustand agentStore.
// ═════════════════════════════════════════════════════════════════════════════

type Step = 'template' | 'identity' | 'goal' | 'triggers' | 'permissions' | 'revenue' | 'review';

interface BuilderState {
  templateId: string | null;
  name: string;
  avatar: string;
  description: string;
  domain: AgentDomain;
  goal: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  triggerType: 'time' | 'event' | 'price' | 'api';
  triggerConfig: string;
  maxSpendPerTx: number;
  dailyLimit: number;
  chainWhitelist: string[];
  feePercent: number;
  performanceFee: number;
}

const STEPS: { id: Step; label: string; icon: React.ReactNode }[] = [
  { id: 'template', label: 'Template', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'identity', label: 'Identity', icon: <Brain className="w-4 h-4" /> },
  { id: 'goal', label: 'Goal', icon: <Target className="w-4 h-4" /> },
  { id: 'triggers', label: 'Triggers', icon: <Zap className="w-4 h-4" /> },
  { id: 'permissions', label: 'Permissions', icon: <Shield className="w-4 h-4" /> },
  { id: 'revenue', label: 'Revenue', icon: <Coins className="w-4 h-4" /> },
  { id: 'review', label: 'Review', icon: <Rocket className="w-4 h-4" /> },
];

const INITIAL: BuilderState = {
  templateId: null,
  name: '',
  avatar: 'Sparkles',
  description: '',
  domain: 'defi-yield',
  goal: '',
  priority: 'medium',
  triggerType: 'time',
  triggerConfig: '*/5 * * * *',
  maxSpendPerTx: 0.1,
  dailyLimit: 1,
  chainWhitelist: ['polygon'],
  feePercent: 2,
  performanceFee: 10,
};

export default function BuilderPage() {
  return (
    <Suspense fallback={<BuilderLoading />}>
      <BuilderInner />
    </Suspense>
  );
}

function BuilderLoading() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <Loader2 className="w-6 h-6 animate-spin text-white/50" />
    </div>
  );
}

function BuilderInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { isAuthenticated, shortAddress, openModal } = useWallet();
  const { address } = useAccount();
  const addAgent = useAgentStore((s) => s.addAgent);

  const [currentStep, setCurrentStep] = useState<Step>('template');
  const [state, setState] = useState<BuilderState>(INITIAL);
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState<string | null>(null);

  // Pre-select template from URL (from Marketplace "Use template" link)
  useEffect(() => {
    const templateId = params.get('template');
    if (templateId) {
      const tpl = agentTemplates.find((t) => t.id === templateId);
      if (tpl) {
        applyTemplate(tpl);
        setCurrentStep('identity');
      }
    }
  }, [params]);

  function applyTemplate(tpl: AgentTemplate) {
    setState((prev) => ({
      ...prev,
      templateId: tpl.id,
      name: tpl.name,
      avatar: 'Sparkles',
      description: tpl.description,
      domain: tpl.domain,
      goal: tpl.goal,
    }));
  }

  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
  const canGoNext = useMemo(() => {
    switch (currentStep) {
      case 'template':
        return true; // template optional
      case 'identity':
        return state.name.trim().length > 0 && state.description.trim().length > 0;
      case 'goal':
        return state.goal.trim().length > 10;
      default:
        return true;
    }
  }, [currentStep, state]);

  function next() {
    if (currentIndex < STEPS.length - 1) setCurrentStep(STEPS[currentIndex + 1].id);
  }
  function back() {
    if (currentIndex > 0) setCurrentStep(STEPS[currentIndex - 1].id);
  }

  async function handleDeploy() {
    if (!isAuthenticated) {
      openModal();
      return;
    }
    setDeploying(true);

    // Simulate mint pipeline: 1) simulate → 2) mint → 3) activate
    await new Promise((r) => setTimeout(r, 900));

    const id = `agent-${Date.now()}`;
    const agent: Agent = {
      id,
      identity: {
        name: state.name,
        avatar: state.avatar,
        description: state.description,
        domain: state.domain,
        walletAddress: address ?? undefined,
      },
      goal: {
        naturalLanguage: state.goal,
        parsedActions: [
          {
            id: 'a1',
            type: 'scan',
            label: 'Scan',
            description: 'Monitor conditions',
            params: {},
          },
          {
            id: 'a2',
            type: 'execute',
            label: 'Execute',
            description: 'Act on trigger',
            params: {},
          },
        ],
        priority: state.priority,
      },
      triggers: [
        {
          id: 't1',
          type: state.triggerType,
          label:
            state.triggerType === 'time'
              ? `Cron: ${state.triggerConfig}`
              : state.triggerType,
          config:
            state.triggerType === 'time'
              ? { cron: state.triggerConfig }
              : { webhookUrl: state.triggerConfig },
          enabled: true,
        },
      ],
      memory: {
        shortTerm: { enabled: true, ttl: 3600 },
        longTerm: { enabled: true, namespace: id },
        shared: { enabled: false, poolId: '' },
      },
      permissions: {
        maxSpendPerTx: state.maxSpendPerTx,
        dailyLimit: state.dailyLimit,
        contractAllowlist: [],
        chainWhitelist: state.chainWhitelist,
        requireApproval: false,
        approvalThreshold: 1,
      },
      revenue: {
        feePercent: state.feePercent,
        subscriptionEnabled: false,
        subscriptionPrice: 0,
        performanceFee: state.performanceFee,
        revenueSplit: { user: 70, cruz: 20, marketplace: 10 },
      },
      actions: [],
      status: 'active',
      tokenId: `0x${Math.floor(Math.random() * 0xffff).toString(16)}`,
      contractAddress: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: {
        totalTransactions: 0,
        totalRevenue: 0,
        successRate: 0,
        uptime: 100,
        lastActive: new Date().toISOString(),
        performanceScore: 80,
      },
    };

    addAgent(agent);
    await new Promise((r) => setTimeout(r, 600));
    setDeploying(false);
    setDeployed(id);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <BuilderNav
        isAuthenticated={isAuthenticated}
        shortAddress={shortAddress}
        openModal={openModal}
      />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        {deployed ? (
          <SuccessView agentId={deployed} onReset={() => router.push(`/agents/${deployed}`)} />
        ) : (
          <>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors mb-4"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to marketplace
              </Link>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
                Agent Studio
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
                Build your agent.
              </h1>
            </motion.div>

            {/* Stepper */}
            <StepIndicator currentIndex={currentIndex} steps={STEPS} />

            {/* Step content */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {currentStep === 'template' && (
                    <TemplateStep
                      selected={state.templateId}
                      onSelect={(tpl) => {
                        if (tpl) applyTemplate(tpl);
                        else setState({ ...INITIAL });
                      }}
                    />
                  )}
                  {currentStep === 'identity' && (
                    <IdentityStep state={state} setState={setState} />
                  )}
                  {currentStep === 'goal' && <GoalStep state={state} setState={setState} />}
                  {currentStep === 'triggers' && (
                    <TriggerStep state={state} setState={setState} />
                  )}
                  {currentStep === 'permissions' && (
                    <PermissionStep state={state} setState={setState} />
                  )}
                  {currentStep === 'revenue' && (
                    <RevenueStep state={state} setState={setState} />
                  )}
                  {currentStep === 'review' && (
                    <ReviewStep
                      state={state}
                      deploying={deploying}
                      isAuthenticated={isAuthenticated}
                      onDeploy={handleDeploy}
                      onConnect={openModal}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Nav buttons */}
            {currentStep !== 'review' && (
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={back}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-2 h-11 px-5 rounded-full border border-white/10 bg-white/[0.03] text-sm font-medium text-white/70 hover:text-white hover:bg-white/[0.08] transition-all disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={next}
                  disabled={!canGoNext}
                  className="flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all disabled:opacity-40 disabled:pointer-events-none"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Step Indicator ─────────────────────────────────────────────────────────

function StepIndicator({
  currentIndex,
  steps,
}: {
  currentIndex: number;
  steps: typeof STEPS;
}) {
  return (
    <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
      {steps.map((step, i) => {
        const isActive = i === currentIndex;
        const isDone = i < currentIndex;
        return (
          <div key={step.id} className="flex items-center gap-2 shrink-0">
            <div
              className={`flex items-center gap-2 h-9 px-4 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? 'bg-white text-black'
                  : isDone
                    ? 'bg-white/10 text-white'
                    : 'bg-white/[0.03] text-white/40 border border-white/10'
              }`}
            >
              {isDone ? <Check className="w-3.5 h-3.5" /> : step.icon}
              {step.label}
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-6 h-[1px] ${
                  isDone ? 'bg-white/30' : 'bg-white/10'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step: Template ─────────────────────────────────────────────────────────

function TemplateStep({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (tpl: AgentTemplate | null) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Start from a template
      </h2>
      <p className="text-sm text-white/60 mb-8">
        Pick a blueprint to pre-fill everything, or start with a blank canvas.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {agentTemplates.map((tpl) => {
          const TplIcon = getDomainIcon(tpl.domain);
          return (
          <button
            key={tpl.id}
            onClick={() => onSelect(tpl)}
            className={`text-left rounded-2xl p-5 border transition-all ${
              selected === tpl.id
                ? 'bg-white/10 border-white/30'
                : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex items-center justify-center w-11 h-11 rounded-xl"
                style={{
                  background: `${tpl.color}18`,
                  border: `1px solid ${tpl.color}40`,
                }}
              >
                <TplIcon
                  className="w-5 h-5"
                  style={{ color: tpl.color }}
                  strokeWidth={1.75}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">{tpl.name}</h3>
                  {selected === tpl.id && (
                    <Check className="w-4 h-4 text-white shrink-0" />
                  )}
                </div>
                <p className="text-xs text-white/55 mt-1 line-clamp-2">
                  {tpl.description}
                </p>
              </div>
            </div>
          </button>
          );
        })}
      </div>

      <button
        onClick={() => onSelect(null)}
        className={`w-full text-left rounded-2xl p-5 border transition-all ${
          selected === null
            ? 'bg-white/10 border-white/30'
            : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-white/80">
            <Sparkles className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white">Blank canvas</h3>
            <p className="text-xs text-white/55 mt-1">
              Build your agent from scratch with total control.
            </p>
          </div>
          {selected === null && <Check className="w-4 h-4 text-white" />}
        </div>
      </button>
    </div>
  );
}

// ─── Step: Identity ─────────────────────────────────────────────────────────

const DOMAIN_OPTIONS: AgentDomain[] = [
  'defi-yield',
  'nft-curator',
  'rwa-transfer',
  'loyalty',
  'gaming-npc',
  'social-influencer',
];

function IdentityStep({
  state,
  setState,
}: {
  state: BuilderState;
  setState: React.Dispatch<React.SetStateAction<BuilderState>>;
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Give it an identity
      </h2>
      <p className="text-sm text-white/60 mb-8">
        This is how your agent appears on-chain and in the marketplace.
      </p>

      <div className="space-y-6">
        <Field label="Avatar">
          <div className="flex flex-wrap gap-2">
            {AVATAR_KEYS.map((key) => {
              const AvatarIcon = getAvatarIcon(key);
              const active = state.avatar === key;
              return (
                <button
                  key={key}
                  onClick={() => setState((s) => ({ ...s, avatar: key }))}
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all ${
                    active
                      ? 'bg-white/10 border-white/30 text-white'
                      : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/[0.06] hover:text-white'
                  }`}
                  title={key}
                >
                  <AvatarIcon className="w-5 h-5" strokeWidth={1.75} />
                </button>
              );
            })}
          </div>
        </Field>

        <Field label="Agent name">
          <input
            type="text"
            value={state.name}
            onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
            placeholder="e.g. AlphaVault"
            className="w-full h-12 px-5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-colors"
          />
        </Field>

        <Field label="Description">
          <textarea
            value={state.description}
            onChange={(e) =>
              setState((s) => ({ ...s, description: e.target.value }))
            }
            placeholder="A short pitch — what does this agent do?"
            rows={3}
            className="w-full p-5 rounded-2xl border border-white/10 bg-white/[0.03] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-colors resize-none"
          />
        </Field>

        <Field label="Domain">
          <div className="grid grid-cols-3 gap-2">
            {DOMAIN_OPTIONS.map((value) => {
              const DomainIcon = getDomainIcon(value);
              const active = state.domain === value;
              return (
                <button
                  key={value}
                  onClick={() => setState((s) => ({ ...s, domain: value }))}
                  className={`flex items-center gap-2 h-11 px-4 rounded-xl border text-sm transition-all ${
                    active
                      ? 'bg-white/10 border-white/30 text-white'
                      : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/[0.06]'
                  }`}
                >
                  <DomainIcon className="w-4 h-4" strokeWidth={1.75} />
                  {DOMAIN_LABEL[value]}
                </button>
              );
            })}
          </div>
        </Field>
      </div>
    </div>
  );
}

// ─── Step: Goal ─────────────────────────────────────────────────────────────

function GoalStep({
  state,
  setState,
}: {
  state: BuilderState;
  setState: React.Dispatch<React.SetStateAction<BuilderState>>;
}) {
  const priorities: BuilderState['priority'][] = ['low', 'medium', 'high', 'critical'];
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Describe the goal
      </h2>
      <p className="text-sm text-white/60 mb-8">
        In natural language — our LLM parses this into executable actions.
      </p>

      <div className="space-y-6">
        <Field label="Natural language goal">
          <textarea
            value={state.goal}
            onChange={(e) => setState((s) => ({ ...s, goal: e.target.value }))}
            placeholder="e.g. Maximise NFT floor price by auto-listing when below 7-day average"
            rows={5}
            className="w-full p-5 rounded-2xl border border-white/10 bg-white/[0.03] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-colors resize-none"
          />
          <p className="text-xs text-white/40 mt-2">
            {state.goal.length} characters · minimum 10
          </p>
        </Field>

        <Field label="Priority">
          <div className="grid grid-cols-4 gap-2">
            {priorities.map((p) => (
              <button
                key={p}
                onClick={() => setState((s) => ({ ...s, priority: p }))}
                className={`h-11 rounded-full text-xs font-medium capitalize transition-all border ${
                  state.priority === p
                    ? 'bg-white text-black border-white'
                    : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/[0.06]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>
      </div>
    </div>
  );
}

// ─── Step: Triggers ─────────────────────────────────────────────────────────

function TriggerStep({
  state,
  setState,
}: {
  state: BuilderState;
  setState: React.Dispatch<React.SetStateAction<BuilderState>>;
}) {
  const types: { value: BuilderState['triggerType']; label: string; desc: string }[] = [
    { value: 'time', label: 'Time-based', desc: 'Run on a cron schedule' },
    { value: 'event', label: 'Event-based', desc: 'React to on-chain events' },
    { value: 'price', label: 'Price-based', desc: 'Trigger on price thresholds' },
    { value: 'api', label: 'API webhook', desc: 'External webhook callback' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        When should it act?
      </h2>
      <p className="text-sm text-white/60 mb-8">
        Choose how your agent is triggered into action.
      </p>

      <div className="space-y-6">
        <Field label="Trigger type">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {types.map((t) => (
              <button
                key={t.value}
                onClick={() => setState((s) => ({ ...s, triggerType: t.value }))}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  state.triggerType === t.value
                    ? 'bg-white/10 border-white/30'
                    : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">{t.label}</p>
                  {state.triggerType === t.value && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
                <p className="text-xs text-white/50 mt-1">{t.desc}</p>
              </button>
            ))}
          </div>
        </Field>

        <Field
          label={
            state.triggerType === 'time'
              ? 'Cron expression'
              : state.triggerType === 'event'
                ? 'Contract event'
                : state.triggerType === 'price'
                  ? 'Price condition'
                  : 'Webhook URL'
          }
        >
          <input
            type="text"
            value={state.triggerConfig}
            onChange={(e) =>
              setState((s) => ({ ...s, triggerConfig: e.target.value }))
            }
            placeholder={
              state.triggerType === 'time'
                ? '*/5 * * * *'
                : state.triggerType === 'event'
                  ? 'OrderFulfilled'
                  : state.triggerType === 'price'
                    ? 'ETH > 3000'
                    : 'https://...'
            }
            className="w-full h-12 px-5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white font-mono placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-colors"
          />
        </Field>
      </div>
    </div>
  );
}

// ─── Step: Permissions ──────────────────────────────────────────────────────

const CHAINS = [
  { id: 'polygon', label: 'Polygon' },
  { id: 'ethereum', label: 'Ethereum' },
  { id: 'arbitrum', label: 'Arbitrum' },
  { id: 'base', label: 'Base' },
  { id: 'optimism', label: 'Optimism' },
];

function PermissionStep({
  state,
  setState,
}: {
  state: BuilderState;
  setState: React.Dispatch<React.SetStateAction<BuilderState>>;
}) {
  function toggleChain(id: string) {
    setState((s) => ({
      ...s,
      chainWhitelist: s.chainWhitelist.includes(id)
        ? s.chainWhitelist.filter((c) => c !== id)
        : [...s.chainWhitelist, id],
    }));
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Set guardrails
      </h2>
      <p className="text-sm text-white/60 mb-8">
        Hard limits your agent cannot exceed. Enforced on-chain.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label={`Max spend per tx · ${state.maxSpendPerTx} ETH`}>
          <input
            type="range"
            min="0.01"
            max="5"
            step="0.01"
            value={state.maxSpendPerTx}
            onChange={(e) =>
              setState((s) => ({ ...s, maxSpendPerTx: parseFloat(e.target.value) }))
            }
            className="w-full accent-white"
          />
        </Field>

        <Field label={`Daily transaction limit · ${state.dailyLimit}`}>
          <input
            type="range"
            min="1"
            max="100"
            step="1"
            value={state.dailyLimit}
            onChange={(e) =>
              setState((s) => ({ ...s, dailyLimit: parseInt(e.target.value, 10) }))
            }
            className="w-full accent-white"
          />
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Allowed chains">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {CHAINS.map((c) => {
              const selected = state.chainWhitelist.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggleChain(c.id)}
                  className={`h-10 rounded-full text-xs font-medium border transition-all ${
                    selected
                      ? 'bg-white text-black border-white'
                      : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/[0.06]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </Field>
      </div>
    </div>
  );
}

// ─── Step: Revenue ──────────────────────────────────────────────────────────

function RevenueStep({
  state,
  setState,
}: {
  state: BuilderState;
  setState: React.Dispatch<React.SetStateAction<BuilderState>>;
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Monetise your agent
      </h2>
      <p className="text-sm text-white/60 mb-8">
        Earn revenue when others rent, stake, or trade your agent.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label={`Base fee · ${state.feePercent}%`}>
          <input
            type="range"
            min="0"
            max="20"
            step="0.5"
            value={state.feePercent}
            onChange={(e) =>
              setState((s) => ({ ...s, feePercent: parseFloat(e.target.value) }))
            }
            className="w-full accent-white"
          />
          <p className="text-xs text-white/40 mt-2">
            Taken on every successful action your agent executes.
          </p>
        </Field>

        <Field label={`Performance fee · ${state.performanceFee}%`}>
          <input
            type="range"
            min="0"
            max="50"
            step="1"
            value={state.performanceFee}
            onChange={(e) =>
              setState((s) => ({ ...s, performanceFee: parseFloat(e.target.value) }))
            }
            className="w-full accent-white"
          />
          <p className="text-xs text-white/40 mt-2">
            Carry on profits above the high-water mark.
          </p>
        </Field>
      </div>

      <div className="mt-6 p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
          Revenue split
        </p>
        <div className="grid grid-cols-3 gap-4">
          <SplitPill label="You" value="70%" />
          <SplitPill label="CRUZ treasury" value="20%" />
          <SplitPill label="Marketplace" value="10%" />
        </div>
      </div>
    </div>
  );
}

function SplitPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
      <p className="text-xs text-white/50">{label}</p>
      <p className="text-xl font-semibold text-white mt-1">{value}</p>
    </div>
  );
}

// ─── Step: Review + Deploy ──────────────────────────────────────────────────

function ReviewStep({
  state,
  deploying,
  isAuthenticated,
  onDeploy,
  onConnect,
}: {
  state: BuilderState;
  deploying: boolean;
  isAuthenticated: boolean;
  onDeploy: () => void;
  onConnect: () => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        Review & deploy
      </h2>
      <p className="text-sm text-white/60 mb-8">
        Double-check everything. Deploy mints your agent as an ERC-721 NFT and
        funds its wallet.
      </p>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 mb-6">
        <ReviewHeader state={state} />
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ReviewRow label="Goal" value={state.goal || '—'} />
          <ReviewRow label="Priority" value={state.priority} />
          <ReviewRow label="Trigger" value={`${state.triggerType} · ${state.triggerConfig}`} />
          <ReviewRow label="Chains" value={state.chainWhitelist.join(', ')} />
          <ReviewRow label="Max spend / tx" value={`${state.maxSpendPerTx} ETH`} />
          <ReviewRow label="Daily limit" value={`${state.dailyLimit} txs`} />
          <ReviewRow label="Base fee" value={`${state.feePercent}%`} />
          <ReviewRow label="Performance fee" value={`${state.performanceFee}%`} />
        </dl>
      </div>

      {!isAuthenticated ? (
        <button
          onClick={onConnect}
          className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
        >
          <Wallet className="w-4 h-4" />
          Connect wallet to deploy
        </button>
      ) : (
        <button
          onClick={onDeploy}
          disabled={deploying}
          className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all disabled:opacity-60 disabled:pointer-events-none"
        >
          {deploying ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Minting agent on-chain...
            </>
          ) : (
            <>
              <Rocket className="w-4 h-4" />
              Deploy agent
            </>
          )}
        </button>
      )}
    </div>
  );
}

function ReviewHeader({ state }: { state: BuilderState }) {
  const AvatarIcon = getAvatarIcon(state.avatar);
  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
        <AvatarIcon className="w-6 h-6" strokeWidth={1.75} />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-white tracking-tight">
          {state.name || 'Unnamed agent'}
        </h3>
        <p className="text-xs text-white/50 uppercase tracking-wider mt-1">
          {DOMAIN_LABEL[state.domain]}
        </p>
      </div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
        {label}
      </dt>
      <dd className="text-sm text-white/90 capitalize break-words">{value}</dd>
    </div>
  );
}

// ─── Success ────────────────────────────────────────────────────────────────

function SuccessView({ agentId, onReset }: { agentId: string; onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/10 bg-white/[0.02] p-16 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-white text-black mx-auto mb-6 flex items-center justify-center">
        <Check className="w-10 h-10" strokeWidth={3} />
      </div>
      <h2 className="text-4xl font-semibold tracking-tight mb-3">
        Agent live on-chain.
      </h2>
      <p className="text-white/60 mb-8">
        Your agent was minted successfully and is now executing autonomously.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={onReset}
          className="flex items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
        >
          View agent
          <ArrowRight className="w-4 h-4" />
        </button>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all"
        >
          Back to dashboard
        </Link>
      </div>
      <p className="text-xs text-white/30 mt-8 font-mono">Agent ID · {agentId}</p>
    </motion.div>
  );
}

// ─── Shared ─────────────────────────────────────────────────────────────────

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
        {label}
      </label>
      {children}
    </div>
  );
}

function BuilderNav({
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
          <Link href="/builder" className="text-white">
            Studio
          </Link>
          <Link href="/templates" className="hover:text-white transition-colors">
            Marketplace
          </Link>
          <Link href="/agents" className="hover:text-white transition-colors">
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
