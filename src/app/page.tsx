'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Sparkles,
  Wallet,
  Zap,
  Shield,
  Globe2,
  Rocket,
  LineChart,
  Layers,
  Check,
} from 'lucide-react';
import { useWallet } from '@/lib/context/WalletContext';
import { agentTemplates } from '@/lib/templates/agentTemplates';
import { getDomainIcon, DOMAIN_LABEL } from '@/lib/utils/icons';

// ═════════════════════════════════════════════════════════════════════════════
//  Apple-style landing page — pure black/white, generous whitespace,
//  large typography, subtle gradient accents.
// ═════════════════════════════════════════════════════════════════════════════

export default function LandingPage() {
  const { isAuthenticated, shortAddress, openModal } = useWallet();

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <LandingNav
        isAuthenticated={isAuthenticated}
        shortAddress={shortAddress}
        openModal={openModal}
      />
      <Hero openModal={openModal} isAuthenticated={isAuthenticated} />
      <MarqueeChains />
      <FeaturedTemplates />
      <ProductShowcase />
      <ValueProps />
      <WhyPolycruz />
      <FinalCTA openModal={openModal} />
      <Footer />
    </div>
  );
}

// ─── Navigation ─────────────────────────────────────────────────────────────

function LandingNav({
  isAuthenticated,
  shortAddress,
  openModal,
}: {
  isAuthenticated: boolean;
  shortAddress: string | null;
  openModal: () => void;
}) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/60 border-b border-white/5"
    >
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
          <Link href="/templates" className="hover:text-white transition-colors">
            Marketplace
          </Link>
          <Link href="/builder" className="hover:text-white transition-colors">
            Studio
          </Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="#how" className="hover:text-white transition-colors">
            How it works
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
    </motion.nav>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

function Hero({
  openModal,
  isAuthenticated,
}: {
  openModal: () => void;
  isAuthenticated: boolean;
}) {
  return (
    <section className="relative pt-40 pb-32">
      {/* Radial gradient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 800px 400px at 50% 20%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(ellipse 600px 300px at 50% 60%, rgba(6,182,212,0.1), transparent 60%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-medium text-white/70 mb-8"
        >
          <Sparkles className="w-3 h-3" />
          <span>Polycruz Agent Studio · Live now</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] mb-6"
        >
          Launch AI agents.
          <br />
          <span className="text-white/40">On any chain.</span>
          <br />
          <span
            style={{
              background:
                'linear-gradient(120deg, #ffffff 0%, #a78bfa 50%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Without code.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The first no-code platform to design, mint, monetise, and trade
          autonomous Web3 AI agents. Pick a template or build from scratch —
          deploy in minutes, not months.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/builder"
            className="group flex items-center gap-2 h-12 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
          >
            Launch your agent
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/templates"
            className="flex items-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all"
          >
            Browse marketplace
          </Link>
          {!isAuthenticated && (
            <button
              onClick={openModal}
              className="flex items-center gap-2 h-12 px-6 rounded-full text-white/70 text-sm font-medium hover:text-white transition-all"
            >
              <Wallet className="w-4 h-4" />
              Connect wallet
            </button>
          )}
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 grid grid-cols-3 max-w-3xl mx-auto divide-x divide-white/10 border-y border-white/10 py-8"
        >
          <HeroStat value="6" label="Domain templates" />
          <HeroStat value="5" label="Chains supported" />
          <HeroStat value="< 5 min" label="Time to deploy" />
        </motion.div>
      </div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-4">
      <p className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
        {value}
      </p>
      <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 mt-2">
        {label}
      </p>
    </div>
  );
}

// ─── Chain Marquee ──────────────────────────────────────────────────────────

function MarqueeChains() {
  const chains = ['Polygon', 'Ethereum', 'Arbitrum', 'Base', 'Optimism', 'Linea', 'zkSync'];
  return (
    <section className="py-12 border-y border-white/5 bg-white/[0.02]">
      <p className="text-center text-[11px] uppercase tracking-[0.2em] text-white/40 mb-6">
        Deploy across every chain
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {chains.map((chain) => (
          <span
            key={chain}
            className="text-white/50 text-lg md:text-xl font-medium tracking-tight"
          >
            {chain}
          </span>
        ))}
      </div>
    </section>
  );
}

// ─── Featured Templates ─────────────────────────────────────────────────────

function FeaturedTemplates() {
  return (
    <section className="py-32" id="how">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">
            Ready templates
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Start with a template.
            <br />
            <span className="text-white/40">Make it yours.</span>
          </h2>
          <p className="mt-6 text-white/60 max-w-xl mx-auto text-base md:text-lg">
            Six battle-tested blueprints covering every major Web3 vertical.
            One click to clone, customise, and mint on-chain.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {agentTemplates.map((tpl, i) => {
            const TplIcon = getDomainIcon(tpl.domain);
            return (
            <motion.div
              key={tpl.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/templates`}
                className="group block h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7 hover:border-white/25 hover:bg-white/[0.06] transition-all"
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-2xl"
                    style={{
                      background: `${tpl.color}18`,
                      border: `1px solid ${tpl.color}40`,
                    }}
                  >
                    <TplIcon className="w-6 h-6" style={{ color: tpl.color }} strokeWidth={1.75} />
                  </div>
                  <span
                    className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border"
                    style={{
                      color: tpl.color,
                      background: `${tpl.color}14`,
                      borderColor: `${tpl.color}30`,
                    }}
                  >
                    {DOMAIN_LABEL[tpl.domain] ?? tpl.domain}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2 tracking-tight">
                  {tpl.name}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-5 line-clamp-3">
                  {tpl.description}
                </p>

                <div className="space-y-1.5 mb-5">
                  {tpl.features.slice(0, 3).map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-xs text-white/50"
                    >
                      <Check className="w-3 h-3 text-white/60" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Popularity
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {tpl.popularity}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-white/40">
                      Setup
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {tpl.estimatedSetup}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-semibold text-white group-hover:gap-2 transition-all">
                    Use
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Product Showcase (Big split) ───────────────────────────────────────────

function ProductShowcase() {
  return (
    <section className="py-32 bg-white text-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/50 mb-4">
            Two workspaces. One platform.
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight text-black">
            Invest. Create. Trade.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ShowcaseCard
            badge="For investors"
            title="Agent Marketplace"
            description="Browse the hottest autonomous agents. Rent by the day, buy outright, or stake into agent vaults. Every action settled on-chain."
            href="/templates"
            cta="Explore marketplace"
            icon={<LineChart className="w-7 h-7" />}
            features={['Real-time perf stats', 'Rent / buy / stake', 'Verified reputations', 'CRUZ royalty splits']}
          />
          <ShowcaseCard
            badge="For builders"
            title="Agent Studio"
            description="Drag-and-drop canvas to design your agent's brain. Identity, goals, triggers, memory, actions. Deploy to any chain with one click."
            href="/builder"
            cta="Open the studio"
            icon={<Layers className="w-7 h-7" />}
            features={['No-code visual builder', 'Multi-chain deploy', '6 ready templates', 'Simulation mode']}
          />
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({
  badge,
  title,
  description,
  href,
  cta,
  icon,
  features,
}: {
  badge: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: React.ReactNode;
  features: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative rounded-[28px] bg-black text-white p-10 overflow-hidden border border-black"
    >
      {/* Gradient corner glow */}
      <div
        className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)',
        }}
      />

      <div className="relative">
        <div className="flex items-center justify-between mb-8">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            {badge}
          </span>
          <div className="w-12 h-12 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-center text-white">
            {icon}
          </div>
        </div>

        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          {title}
        </h3>
        <p className="text-white/60 text-base leading-relaxed mb-8">
          {description}
        </p>

        <ul className="space-y-2 mb-10">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-white/70">
              <Check className="w-4 h-4 text-white/80" />
              {f}
            </li>
          ))}
        </ul>

        <Link
          href={href}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
        >
          {cta}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Value Props Grid ───────────────────────────────────────────────────────

function ValueProps() {
  const items = [
    {
      icon: <Bot className="w-5 h-5" />,
      title: 'Autonomous by design',
      description:
        'Agents think, decide, and execute 24/7 without human input. Your rules, your wallet, your profit.',
    },
    {
      icon: <Globe2 className="w-5 h-5" />,
      title: 'Multi-chain from day one',
      description:
        'Ethereum, Polygon, Arbitrum, Base, Optimism — one build, every chain. No bridges, no friction.',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'On-chain identity',
      description:
        'Every agent minted as an ERC-8004 token-native NFT. Reputation, history, and trust verified forever.',
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      title: 'Deploy in minutes',
      description:
        'Skip months of Solidity and Python. Visual builder, natural language goals, one-click deploy.',
    },
  ];

  return (
    <section className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-4">
            Why Polycruz
          </p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Built for the
            <br />
            <span className="text-white/40">agent economy.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-white tracking-tight mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-white/55 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Polycruz Moat ──────────────────────────────────────────────────────

function WhyPolycruz() {
  return (
    <section className="py-32 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-6"
        >
          The moat
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-16"
        >
          The only no-code <span className="text-white/40">× multi-chain</span>
          <br /> agent launchpad that exists.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MoatCard value="3 yr" label="Multi-chain infrastructure already battle-tested" />
          <MoatCard value="6" label="Domain templates covering every major Web3 vertical" />
          <MoatCard value="0" label="True no-code agent competitors in the market today" />
        </div>
      </div>
    </section>
  );
}

function MoatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-left">
      <p
        className="text-6xl font-semibold tracking-tight mb-4"
        style={{
          background: 'linear-gradient(135deg, #ffffff, #a78bfa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {value}
      </p>
      <p className="text-sm text-white/60 leading-relaxed">{label}</p>
    </div>
  );
}

// ─── Final CTA ──────────────────────────────────────────────────────────────

function FinalCTA({ openModal }: { openModal: () => void }) {
  return (
    <section className="py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[32px] overflow-hidden border border-white/10"
          style={{
            background:
              'radial-gradient(ellipse at top left, rgba(124,58,237,0.3), transparent 60%), radial-gradient(ellipse at bottom right, rgba(6,182,212,0.2), transparent 60%), #050510',
          }}
        >
          <div className="relative px-8 md:px-16 py-20 text-center">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight mb-6">
              Your first agent.
              <br />
              <span className="text-white/50">In under five minutes.</span>
            </h2>
            <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto mb-10">
              Connect your wallet, pick a template, customise, and deploy.
              No Solidity, no Python, no servers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={openModal}
                className="flex items-center gap-2 h-12 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all"
              >
                <Wallet className="w-4 h-4" />
                Connect wallet
              </button>
              <Link
                href="/builder"
                className="flex items-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all"
              >
                Open the studio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-6 h-6 rounded-md bg-white text-black">
            <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
          </div>
          <span className="text-[12px] font-semibold tracking-[0.25em] text-white">
            POLYCRUZ
          </span>
        </div>

        <div className="flex items-center gap-6 text-[12px] text-white/50">
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/builder" className="hover:text-white transition-colors">
            Studio
          </Link>
          <Link href="/templates" className="hover:text-white transition-colors">
            Marketplace
          </Link>
        </div>

        <p className="text-[11px] text-white/40">
          © 2026 Polycruz · No-code AI agents for Web3
        </p>
      </div>
    </footer>
  );
}
