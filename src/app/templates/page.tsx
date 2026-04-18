'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  Search,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { useWallet } from '@/lib/context/WalletContext';
import { agentTemplates, type AgentTemplate } from '@/lib/templates/agentTemplates';
import { getDomainIcon, DOMAIN_LABEL } from '@/lib/utils/icons';
import type { AgentDomain } from '@/lib/types/agent';

// ═════════════════════════════════════════════════════════════════════════════
//  Template Marketplace — Apple-style
//  The investor-facing surface: browse pre-built agents and deploy instantly.
// ═════════════════════════════════════════════════════════════════════════════

type DomainFilter = AgentDomain | 'all';

const domainTabs: { value: DomainFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'defi-yield', label: 'DeFi' },
  { value: 'nft-curator', label: 'NFT' },
  { value: 'gaming-npc', label: 'Gaming' },
  { value: 'social-influencer', label: 'Social' },
  { value: 'loyalty', label: 'Loyalty' },
  { value: 'rwa-transfer', label: 'RWA' },
];

export default function TemplatesPage() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>('all');
  const [query, setQuery] = useState('');
  const { isAuthenticated, shortAddress, openModal } = useWallet();

  const filtered = useMemo(() => {
    return agentTemplates.filter((t) => {
      if (activeFilter !== 'all' && t.domain !== activeFilter) return false;
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, query]);

  return (
    <div className="min-h-screen bg-black text-white">
      <MarketplaceNav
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
            Marketplace
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-5">
            Pre-built agents.
            <br />
            <span className="text-white/40">Ready to deploy.</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl">
            Six battle-tested blueprints across every Web3 vertical. Clone,
            customise, and mint your first autonomous agent in under five
            minutes.
          </p>
        </motion.div>

        {/* Filter + search bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col md:flex-row gap-3 mb-10"
        >
          {/* Domain pills */}
          <div className="flex flex-wrap gap-2">
            {domainTabs.map((tab) => {
              const count =
                tab.value === 'all'
                  ? agentTemplates.length
                  : agentTemplates.filter((t) => t.domain === tab.value).length;
              const active = activeFilter === tab.value;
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

          {/* Search */}
          <div className="md:ml-auto relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search templates..."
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

        {/* Templates grid */}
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
              {filtered.map((tpl, i) => (
                <AppleTemplateCard
                  key={tpl.id}
                  template={tpl}
                  index={i}
                  isAuthenticated={isAuthenticated}
                  openWallet={openModal}
                />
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
              <Search className="w-10 h-10 text-white/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-1">
                No templates match
              </h3>
              <p className="text-sm text-white/50 mb-5">
                Try a different search or clear the filters.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setActiveFilter('all');
                }}
                className="inline-flex h-10 items-center px-5 rounded-full bg-white text-black text-sm font-semibold"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Card ───────────────────────────────────────────────────────────────────

function AppleTemplateCard({
  template,
  index,
  isAuthenticated,
  openWallet,
}: {
  template: AgentTemplate;
  index: number;
  isAuthenticated: boolean;
  openWallet: () => void;
}) {
  const DomainIcon = getDomainIcon(template.domain);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7 hover:border-white/25 hover:bg-white/[0.06] transition-all flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div
          className="flex items-center justify-center w-14 h-14 rounded-2xl"
          style={{
            background: `${template.color}18`,
            border: `1px solid ${template.color}40`,
          }}
        >
          <DomainIcon
            className="w-6 h-6"
            style={{ color: template.color }}
            strokeWidth={1.75}
          />
        </div>
        <span
          className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border"
          style={{
            color: template.color,
            background: `${template.color}14`,
            borderColor: `${template.color}30`,
          }}
        >
          {DOMAIN_LABEL[template.domain]}
        </span>
      </div>

      <h3 className="text-xl font-semibold text-white tracking-tight mb-2">
        {template.name}
      </h3>
      <p className="text-sm text-white/60 leading-relaxed mb-5 line-clamp-3">
        {template.description}
      </p>

      {/* Popularity bar */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/40">
            <TrendingUp className="w-3 h-3" />
            Popularity
          </span>
          <span className="text-xs font-semibold text-white">
            {template.popularity}%
          </span>
        </div>
        <div className="h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${template.popularity}%` }}
            transition={{ duration: 0.8, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${template.color}70, ${template.color})`,
            }}
          />
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-2 mb-6 flex-1">
        {template.features.slice(0, 3).map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-xs text-white/60"
          >
            <Check className="w-3 h-3 text-white/70 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex items-center justify-between pt-5 border-t border-white/10">
        <div className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-wider">
          <Clock className="w-3 h-3" />
          Setup {template.estimatedSetup}
        </div>
        <Link
          href={`/builder?template=${template.id}`}
          onClick={(e) => {
            if (!isAuthenticated) {
              e.preventDefault();
              openWallet();
            }
          }}
          className="group/btn flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all"
        >
          Use template
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Nav ────────────────────────────────────────────────────────────────────

function MarketplaceNav({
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
          <Link href="/templates" className="text-white">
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
