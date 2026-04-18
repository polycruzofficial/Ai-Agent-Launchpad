'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Bot,
  DollarSign,
  Gauge,
  LineChart,
  Palette,
  Gamepad2,
  Megaphone,
  Plus,
  Sparkles,
  Zap,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useAccount, useBalance } from 'wagmi';
import { formatUnits } from 'viem';
import { useWallet } from '@/lib/context/WalletContext';
import { useAgentStore } from '@/lib/store/agentStore';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { DOMAIN_LABEL_FULL, resolveAgentIcon } from '@/lib/utils/icons';

// ═════════════════════════════════════════════════════════════════════════════
//  Apple-style dashboard — pure black, glass cards, large type.
//  Matches the landing page aesthetic.
// ═════════════════════════════════════════════════════════════════════════════

export default function DashboardPage() {
  const agents = useAgentStore((s) => s.agents);
  const { isAuthenticated, shortAddress, openModal } = useWallet();
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });

  const totalAgents = agents.length;
  const activeAgents = agents.filter((a) => a.status === 'active').length;
  const totalRevenue = agents.reduce((sum, a) => sum + a.stats.totalRevenue, 0);
  const avgPerformance =
    agents.length > 0
      ? agents.reduce((sum, a) => sum + a.stats.performanceScore, 0) / agents.length
      : 0;

  const topAgents = [...agents]
    .sort((a, b) => b.stats.performanceScore - a.stats.performanceScore)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-black text-white">
      <DashboardNav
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
          className="mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
            Welcome back
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">
            Your agent fleet,
            <br />
            <span className="text-white/40">running on autopilot.</span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 mt-8">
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
            {isAuthenticated && balance && (
              <div className="ml-auto flex items-center gap-2 h-11 px-5 rounded-full border border-white/10 bg-white/[0.03] text-white/70 text-sm">
                <Wallet className="w-4 h-4 text-white/50" />
                <span className="font-mono text-xs">
                  {Number(formatUnits(balance.value, balance.decimals)).toFixed(4)}{' '}
                  {balance.symbol}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <AppleStatCard
            label="Total agents"
            value={totalAgents.toString()}
            delta="+12.5%"
            icon={<Bot className="w-4 h-4" />}
            delay={0}
          />
          <AppleStatCard
            label="Active now"
            value={activeAgents.toString()}
            delta="+8.2%"
            icon={<Activity className="w-4 h-4" />}
            delay={0.05}
          />
          <AppleStatCard
            label="Revenue earned"
            value={`${totalRevenue.toFixed(2)} ETH`}
            delta="+24.8%"
            icon={<DollarSign className="w-4 h-4" />}
            delay={0.1}
          />
          <AppleStatCard
            label="Avg performance"
            value={`${avgPerformance.toFixed(0)}`}
            delta="+3.4%"
            icon={<Gauge className="w-4 h-4" />}
            delay={0.15}
          />
        </div>

        {/* Chart + activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/[0.02] p-7"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
                  Network activity
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Transactions & revenue
                </h3>
                <p className="text-xs text-white/50 mt-1">Last 7 days</p>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px]">
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  Transactions
                </span>
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Revenue
                </span>
              </div>
            </div>
            <div className="h-64">
              <PerformanceChart />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-7"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
                  Live
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Activity feed
                </h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
            <div className="space-y-4">
              {(
                [
                  { agent: 'AlphaVault', action: 'Rebalanced yield position', time: '2m', Icon: LineChart },
                  { agent: 'NFT Scout', action: 'Acquired Azuki #3421', time: '14m', Icon: Palette },
                  { agent: 'GameMaster', action: 'Processed 24 trades', time: '32m', Icon: Gamepad2 },
                  { agent: 'AlphaVault', action: 'Harvested 0.4 ETH', time: '1h', Icon: LineChart },
                  { agent: 'Social Bot', action: 'Posted to 3 channels', time: '2h', Icon: Megaphone },
                ] as { agent: string; action: string; time: string; Icon: LucideIcon }[]
              ).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span className="shrink-0 w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
                    <item.Icon className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white font-medium truncate">
                      <span className="text-white/90">{item.agent}</span>
                      <span className="text-white/50"> · {item.action}</span>
                    </p>
                    <p className="text-[10px] text-white/40 mt-0.5">{item.time} ago</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Top agents */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10"
        >
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">
                My agents
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-white">
                Top performers
              </h3>
            </div>
            <Link
              href="/agents"
              className="flex items-center gap-1 text-xs font-semibold text-white hover:gap-2 transition-all"
            >
              View all
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {topAgents.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] py-20 text-center">
              <Bot className="w-10 h-10 text-white/30 mx-auto mb-4" />
              <p className="text-sm text-white/60">No agents deployed yet</p>
              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-white hover:gap-2 transition-all"
              >
                Deploy your first agent
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topAgents.map((agent, i) => {
                const AgentIcon = resolveAgentIcon(
                  agent.identity.avatar,
                  agent.identity.domain
                );
                return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.05 }}
                >
                  <Link
                    href={`/agents/${agent.id}`}
                    className="group block rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.05] hover:border-white/25 transition-all"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                          <AgentIcon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-white tracking-tight">
                            {agent.identity.name}
                          </h4>
                          <p className="text-[11px] text-white/50 uppercase tracking-wider">
                            {DOMAIN_LABEL_FULL[agent.identity.domain] ??
                              agent.identity.domain}
                          </p>
                        </div>
                      </div>
                      <StatusPill status={agent.status} />
                    </div>

                    <p className="text-xs text-white/60 leading-relaxed mb-5 line-clamp-2">
                      {agent.identity.description}
                    </p>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                      <StatMini
                        label="Revenue"
                        value={`${agent.stats.totalRevenue.toFixed(2)} ETH`}
                      />
                      <StatMini
                        label="Txs"
                        value={agent.stats.totalTransactions.toLocaleString()}
                      />
                      <StatMini
                        label="Score"
                        value={agent.stats.performanceScore.toString()}
                      />
                    </div>
                  </Link>
                </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <QuickLink
            href="/builder"
            title="Agent Studio"
            description="Design your next autonomous agent on a visual canvas."
            icon={<Sparkles className="w-5 h-5" />}
          />
          <QuickLink
            href="/templates"
            title="Template marketplace"
            description="Browse 6 battle-tested blueprints ready to deploy."
            icon={<Zap className="w-5 h-5" />}
          />
          <QuickLink
            href="/simulation"
            title="Simulation"
            description="Dry-run your agent against historical on-chain data."
            icon={<TrendingUp className="w-5 h-5" />}
          />
        </motion.div>
      </div>
    </div>
  );
}

// ─── Nav ────────────────────────────────────────────────────────────────────

function DashboardNav({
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
          <Link href="/dashboard" className="text-white">
            Dashboard
          </Link>
          <Link href="/builder" className="hover:text-white transition-colors">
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

// ─── Sub-components ─────────────────────────────────────────────────────────

function AppleStatCard({
  label,
  value,
  delta,
  icon,
  delay,
}: {
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
  delay: number;
}) {
  const isPositive = delta.startsWith('+');
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-colors"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          {label}
        </span>
        <span className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
          {icon}
        </span>
      </div>
      <p className="text-3xl font-semibold text-white tracking-tight mb-2">
        {value}
      </p>
      <p
        className={`text-xs font-medium ${
          isPositive ? 'text-green-400' : 'text-red-400'
        }`}
      >
        {delta} <span className="text-white/40">vs last week</span>
      </p>
    </motion.div>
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

function QuickLink({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.05] hover:border-white/25 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
          {icon}
        </div>
        <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
      <h3 className="text-base font-semibold text-white tracking-tight mb-1">
        {title}
      </h3>
      <p className="text-xs text-white/55 leading-relaxed">{description}</p>
    </Link>
  );
}
