'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, TrendingUp, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { getDomainIcon } from '@/lib/utils/icons';
import type { AgentTemplate } from '@/lib/templates/agentTemplates';

interface TemplateCardProps {
  template: AgentTemplate;
}

export function TemplateCard({ template }: TemplateCardProps) {
  const domainLabels: Record<string, string> = {
    'nft-curator': 'NFT',
    'defi-yield': 'DeFi',
    'rwa-transfer': 'RWA',
    loyalty: 'Loyalty',
    'gaming-npc': 'Gaming',
    'social-influencer': 'Social',
  };

  const displayedFeatures = template.features.slice(0, 3);
  const DomainIcon = getDomainIcon(template.domain);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col h-full rounded-2xl border border-border bg-surface overflow-hidden cursor-pointer transition-all duration-300"
      style={
        {
          '--template-color': template.color,
        } as React.CSSProperties
      }
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          boxShadow: `0 0 40px ${template.color}30, 0 0 80px ${template.color}10`,
          border: `1px solid ${template.color}40`,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${template.color}, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start gap-4 p-5 pb-3">
        {/* Icon */}
        <div
          className="flex items-center justify-center w-14 h-14 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${template.color}18`, border: `1px solid ${template.color}30` }}
        >
          <DomainIcon className="w-6 h-6" style={{ color: template.color }} strokeWidth={1.75} />
        </div>

        {/* Name + domain */}
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-foreground leading-snug group-hover:text-white transition-colors duration-200">
              {template.name}
            </h3>
            {/* Domain badge */}
            <span
              className="shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full mt-0.5"
              style={{
                background: `${template.color}20`,
                color: template.color,
                border: `1px solid ${template.color}35`,
              }}
            >
              {domainLabels[template.domain] ?? template.domain}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="px-5 text-sm text-foreground-secondary leading-relaxed line-clamp-2">
        {template.description}
      </p>

      {/* Popularity bar */}
      <div className="px-5 mt-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <TrendingUp className="w-3 h-3" />
            Popularity
          </span>
          <span className="text-xs font-semibold" style={{ color: template.color }}>
            {template.popularity}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-background-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${template.color}80, ${template.color})` }}
            initial={{ width: 0 }}
            animate={{ width: `${template.popularity}%` }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Features list */}
      <div className="px-5 mt-4 flex-1">
        <ul className="space-y-1.5">
          {displayedFeatures.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-xs text-foreground-secondary">
              <Sparkles className="w-3 h-3 shrink-0" style={{ color: template.color }} />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 pt-4 pb-5 mt-4 border-t border-border">
        {/* Setup time */}
        <div className="flex items-center gap-1.5 text-xs text-foreground-muted">
          <Clock className="w-3.5 h-3.5" />
          <span>Setup: {template.estimatedSetup}</span>
        </div>

        {/* CTA */}
        <Link
          href="/builder"
          className={cn(
            'flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg',
            'transition-all duration-200 active:scale-95'
          )}
          style={{
            background: `${template.color}20`,
            color: template.color,
            border: `1px solid ${template.color}40`,
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = template.color;
            el.style.color = '#fff';
            el.style.boxShadow = `0 0 16px ${template.color}50`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = `${template.color}20`;
            el.style.color = template.color;
            el.style.boxShadow = 'none';
          }}
        >
          Use Template
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}
