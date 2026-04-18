'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number; // percent, positive = up, negative = down, undefined = neutral
  icon: LucideIcon;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'accent';
  index?: number; // for staggered animation
}

const colorMap = {
  primary: {
    icon: 'text-primary',
    bg: 'bg-primary-light',
    border: 'border-primary/20',
    glow: 'rgba(124, 58, 237, 0.15)',
  },
  secondary: {
    icon: 'text-secondary',
    bg: 'bg-secondary-light',
    border: 'border-secondary/20',
    glow: 'rgba(6, 182, 212, 0.15)',
  },
  success: {
    icon: 'text-success',
    bg: 'bg-success-light',
    border: 'border-success/20',
    glow: 'rgba(16, 185, 129, 0.15)',
  },
  warning: {
    icon: 'text-warning',
    bg: 'bg-warning-light',
    border: 'border-warning/20',
    glow: 'rgba(245, 158, 11, 0.15)',
  },
  danger: {
    icon: 'text-danger',
    bg: 'bg-danger-light',
    border: 'border-danger/20',
    glow: 'rgba(239, 68, 68, 0.15)',
  },
  accent: {
    icon: 'text-accent',
    bg: 'bg-secondary-light',
    border: 'border-accent/20',
    glow: 'rgba(34, 211, 238, 0.15)',
  },
};

export function StatsCard({ title, value, change, icon: Icon, color = 'primary', index = 0 }: StatsCardProps) {
  const colors = colorMap[color];
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;
  const isNeutral = change === undefined || change === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={cn(
        'relative flex flex-col gap-3 p-5 rounded-2xl border bg-surface',
        'transition-all duration-300 group overflow-hidden',
        colors.border
      )}
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 20% 20%, ${colors.glow} 0%, transparent 60%)`,
        }}
      />

      {/* Top row: icon + change */}
      <div className="flex items-start justify-between relative">
        {/* Icon container */}
        <div className={cn('flex items-center justify-center w-10 h-10 rounded-xl', colors.bg)}>
          <Icon className={cn('w-5 h-5', colors.icon)} />
        </div>

        {/* Change badge */}
        {!isNeutral && (
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold',
              isPositive ? 'bg-success-light text-success' : 'bg-danger-light text-danger'
            )}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositive ? '+' : ''}
            {change?.toFixed(1)}%
          </div>
        )}
        {isNeutral && change === 0 && (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-surface-hover text-foreground-muted">
            <Minus className="w-3 h-3" />
            0%
          </div>
        )}
      </div>

      {/* Value */}
      <div className="relative">
        <p className="text-2xl font-bold text-foreground tracking-tight leading-none">{value}</p>
        <p className="text-sm text-foreground-muted mt-1.5 font-medium">{title}</p>
      </div>
    </motion.div>
  );
}
