'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Bot,
  TrendingUp,
  Zap,
  DollarSign,
  Activity,
  ArrowUpRight,
  Wallet,
  X,
} from 'lucide-react';
import { useWallet } from '@/lib/context/WalletContext';
import { useAgentStore } from '@/lib/store/agentStore';
import { DOMAIN_LABEL_FULL, resolveAgentIcon } from '@/lib/utils/icons';
import type { Agent, AgentStatus } from '@/lib/types/agent';

// ═════════════════════════════════════════════════════════════════════════════
//  My Agents — Apple-style fleet manager.
// ═════════════════════════════════════════════════════════════════════════════

type FilterTab = AgentStatus | 'all';

const FILTER_TABS: { label: string; value: FilterTab }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Paused', value: 'paused' },
  { label: 'Draft', value: 'draft' },
  { label: 'Stopped', value: 'stopped' },
];

const DOMAIN_LABELS = DOMAIN_LABEL_FULL;

export default function AgentsPage() {
  const { agents } = useAgentStore();
  const { isAuthenticated, shortAddress, openModal } = useWallet();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: agents.length };
    agents.forEach((a) => {
      map[a.status] = (map[a.status] ?? 0) + 1;
    });
    return map;
  }, [agents]);

  const filtered = useMemo(() => {
    let list = agents;
    if (activeFilter !== 'all') list = list.filter((a) => a.status === activeFilter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.identity.name.toLowerCase().includes(q) ||
          a.identity.description.toLowerCase().includes(q) ||
          DOMAIN_LABELS[a.identity.domain]?.toLowerCase().includes(q)
      );
    }
    return [...list].sort(
      (a, b) => b.stats.performanceScore - a.stats.performanceScore
    );
  }, [agents, activeFilter, query]);

  const totalRevenue = agents.reduce((s, a) => s + a.stats.totalRevenue, 0);
  const totalTxs = agents.reduce((s, a) => s + a.stats.totalTransactions, 0);
  const successAgents = agents.filter((a) => a.stats.successRate > 0);
  const avgSuccess =
    successAgents.length > 0
      ? successAgents.reduce((s, a) => s + a.stats.successRate, 0) /
        successAgents.length
      : 0;

  return (
    <div className="min-h-screen bg-black text-white">
      <AgentsNav
        isAuthenticated={isAuthenticated}
        shortAddress={shortAddress}
        openModal={openModal}
      />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
            My agents
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-5">
            Your fleet.
            <br />
            <span className="text-white/40">One glance, total control.</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mb-8">
            {agents.length} agent{agents.length !== 1 ? 's' : ''} deployed.
            Monitor performance, pause workflows, or spin up a new one in minutes.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/builder"
              className="flex items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
            >
              <Plus className="w-4 h-4" />
              Create new agent
            </Link>
            <Link
              href="/templates"
              className="flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all"
            >
              Browse templates
            </Link>
          </div>
        </motion.div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          <SummaryCard
            label="Total agents"
            value={agents.length.toString()}
            icon={<Bot className="w-4 h-4" />}
          />
          <SummaryCard
            label="Transactions"
            value={totalTxs.toLocaleString()}
            icon={<Activity className="w-4 h-4" />}
          />
          <SummaryCard
            label="Revenue"
            value={`${totalRevenue.toFixed(2)} ETH`}
            icon={<DollarSign className="w-4 h-4" />}
          />
          <SummaryCard
            label="Success rate"
            value={avgSuccess > 0 ? `${avgSuccess.toFixed(1)}%` : '—'}
            icon={<TrendingUp className="w-4 h-4" />}
          />
        </motion.div>

        {/* Filter + search */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="flex flex-col md:flex-row gap-3 mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.value;
              const count = counts[tab.value] ?? 0;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-white text-black'
                      : 'border border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-black/10 text-black' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="md:ml-auto relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search agents..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-9 pl-10 pr-9 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/25 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`${activeFilter}-${query}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((agent, i) => (
                <AppleAgentCard key={agent.id} agent={agent} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-white/10 bg-white/[0.02] py-20 text-center"
            >
              <Bot className="w-12 h-12 text-white/30 mx-auto mb-5" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {activeFilter === 'all' && !query
                  ? 'No agents yet'
                  : 'No matches'}
              </h3>
              <p className="text-sm text-white/50 mb-6 max-w-sm mx-auto">
                {activeFilter === 'all' && !query
                  ? 'Launch your first AI agent on-chain. Start from a template or build from scratch.'
                  : 'Try a different search or clear the filters.'}
              </p>
              {activeFilter === 'all' && !query ? (
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Create your first agent
                </Link>
              ) : (
                <button
                  onClick={() => {
                    setQuery('');
                    setActiveFilter('all');
                  }}
                  className="inline-flex h-10 items-center px-5 rounded-full bg-white text-black text-sm font-semibold"
                >
                  Clear filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Agent card ─────────────────────────────────────────────────────────────

function AppleAgentCard({ agent, index }: { agent: Agent; index: number }) {
  const domainLabel = DOMAIN_LABELS[agent.identity.domain] ?? agent.identity.domain;
  const AgentIcon = resolveAgentIcon(agent.identity.avatar, agent.identity.domain);
  const score = agent.stats.performanceScore;
  const scoreColor =
    score >= 80 ? '#34d399' : score >= 60 ? '#fbbf24' : '#f87171';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <Link
        href={`/agents/${agent.id}`}
        className="group block rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7 hover:border-white/25 hover:bg-white/[0.06] transition-all h-full"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white">
              <AgentIcon className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-white tracking-tight truncate">
                {agent.identity.name}
              </h3>
              <p className="text-[11px] uppercase tracking-wider text-white/40 mt-0.5">
                {domainLabel}
              </p>
            </div>
          </div>
          <StatusPill status={agent.status} />
        </div>

        <p className="text-sm text-white/60 leading-relaxed mb-5 line-clamp-2">
          {agent.identity.description}
        </p>

        {/* Performance bar */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/40">
              <TrendingUp className="w-3 h-3" />
              Performance
            </span>
            <span className="text-xs font-semibold text-white">{score}</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(score, 100)}%` }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${scoreColor}70, ${scoreColor})`,
              }}
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/10">
          <StatMini
            label="Txns"
            value={agent.stats.totalTransactions.toLocaleString()}
          />
          <StatMini
            label="Revenue"
            value={
              agent.stats.totalRevenue > 0
                ? `${agent.stats.totalRevenue.toFixed(2)}`
                : '—'
            }
          />
          <StatMini
            label="Success"
            value={
              agent.stats.successRate > 0 ? `${agent.stats.successRate}%` : '—'
            }
          />
        </div>

        <div className="flex items-center justify-end mt-5 text-xs text-white/40 group-hover:text-white transition-colors">
          <span>View details</span>
          <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </Link>
    </motion.div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-colors">
      <div className="flex items-center justify-between mb-5">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          {label}
        </span>
        <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
          {icon}
        </span>
      </div>
      <p className="text-3xl font-semibold text-white tracking-tight">{value}</p>
    </div>
  );
}

function StatMini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
      <p className="text-sm font-semibold text-white mt-1">{value}</p>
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

// ─── Nav ────────────────────────────────────────────────────────────────────

function AgentsNav({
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
