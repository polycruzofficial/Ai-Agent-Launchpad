'use client';

import { motion } from 'framer-motion';
import { Store, ShoppingCart, Key, Crown, Star, Bell, Sparkles } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { cn } from '@/lib/utils/cn';

const features = [
  {
    icon: ShoppingCart,
    title: 'Buy & Sell Agents',
    description:
      'Trade fully-trained autonomous agents as ERC-721 NFTs. Full ownership transfer, on-chain provenance.',
    color: 'text-primary',
    bg: 'bg-primary-light',
    border: 'border-primary/20',
  },
  {
    icon: Key,
    title: 'Rent Agents',
    description:
      'License agents with flexible pricing. Pay per execution, per day, or subscribe for unlimited access.',
    color: 'text-accent',
    bg: 'bg-secondary-light',
    border: 'border-accent/20',
  },
  {
    icon: Crown,
    title: 'Creator Royalties',
    description:
      'Earn royalties on every secondary sale and execution. Smart contracts distribute automatically.',
    color: 'text-warning',
    bg: 'bg-warning-light',
    border: 'border-warning/20',
  },
  {
    icon: Star,
    title: 'Reputation System',
    description:
      'On-chain reputation scores based on performance, uptime, and community trust. Verifiable history.',
    color: 'text-success',
    bg: 'bg-success-light',
    border: 'border-success/20',
  },
];

export default function MarketplacePage() {
  return (
    <AppLayout title="Marketplace">
      <div className="p-6 max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-border bg-surface overflow-hidden"
        >
          {/* Decorative gradient background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at 30% 20%, rgba(124, 58, 237, 0.25) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(34, 211, 238, 0.15) 0%, transparent 50%)',
            }}
          />

          <div className="relative px-8 md:px-12 py-16 md:py-20 text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary/30 text-xs font-semibold text-primary mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              COMING SOON · PHASE 2
            </motion.div>

            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center w-24 h-24 rounded-3xl mx-auto mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(34, 211, 238, 0.15))',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                boxShadow: '0 0 40px rgba(124, 58, 237, 0.25)',
              }}
            >
              <Store className="w-12 h-12 text-primary" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
            >
              Agent{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Marketplace
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base md:text-lg text-foreground-secondary max-w-xl mx-auto mb-8"
            >
              Buy, sell, and rent AI agents with CRUZ tokens. The world&apos;s first decentralized
              marketplace for autonomous Web3 agents.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <button
                className="flex items-center gap-2 h-11 px-6 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  boxShadow: '0 0 24px rgba(124, 58, 237, 0.35)',
                }}
              >
                <Bell className="w-4 h-4" />
                Notify Me on Launch
              </button>
              <button className="flex items-center gap-2 h-11 px-6 rounded-xl bg-surface border border-border text-sm font-medium text-foreground-secondary hover:bg-surface-hover hover:text-foreground hover:border-border-hover transition-all">
                Read Roadmap
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Feature Preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground-muted mb-4 text-center">
            What&apos;s Coming
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                  className={cn(
                    'relative p-5 rounded-2xl border bg-surface transition-all duration-200 hover:border-border-hover'
                  )}
                >
                  <div className={cn('inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3', feature.bg, 'border', feature.border)}>
                    <Icon className={cn('w-5 h-5', feature.color)} />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-foreground-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CRUZ Token Info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 p-6 rounded-2xl border border-border bg-background-secondary flex items-center gap-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-light border border-primary/30 shrink-0">
            <span className="text-xl font-bold text-primary">$</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">Powered by CRUZ Token</p>
            <p className="text-xs text-foreground-muted mt-0.5">
              All marketplace transactions settle in CRUZ. Creators earn royalties, buyers earn
              rewards, everyone shares in the network.
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs text-foreground-muted">Phase 2</p>
            <p className="text-sm font-semibold text-primary">Q3 2026</p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
