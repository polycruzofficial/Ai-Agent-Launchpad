import {
  Palette,
  LineChart,
  Building2,
  Gift,
  Gamepad2,
  Megaphone,
  Sparkles,
  Bot,
  Brain,
  Rocket,
  Gem,
  Star,
  Zap,
  Target,
  type LucideIcon,
} from 'lucide-react';
import type { AgentDomain } from '@/lib/types/agent';

// ═════════════════════════════════════════════════════════════════════════════
//  Centralised icon system — pro, modern lucide-react icons only.
//  No emoji, no AI-generated pictograms. Every surface pulls from here.
// ═════════════════════════════════════════════════════════════════════════════

export const DOMAIN_ICON: Record<AgentDomain, LucideIcon> = {
  'nft-curator': Palette,
  'defi-yield': LineChart,
  'rwa-transfer': Building2,
  loyalty: Gift,
  'gaming-npc': Gamepad2,
  'social-influencer': Megaphone,
};

export const DOMAIN_LABEL: Record<AgentDomain, string> = {
  'nft-curator': 'NFT',
  'defi-yield': 'DeFi',
  'rwa-transfer': 'RWA',
  loyalty: 'Loyalty',
  'gaming-npc': 'Gaming',
  'social-influencer': 'Social',
};

export const DOMAIN_LABEL_FULL: Record<AgentDomain, string> = {
  'nft-curator': 'NFT Curator',
  'defi-yield': 'DeFi Yield',
  'rwa-transfer': 'RWA Transfer',
  loyalty: 'Loyalty',
  'gaming-npc': 'Gaming NPC',
  'social-influencer': 'Social',
};

export function getDomainIcon(domain: AgentDomain): LucideIcon {
  return DOMAIN_ICON[domain] ?? Sparkles;
}

// ─── Avatar icons (user-pickable) ────────────────────────────────────────────

export const AVATAR_ICON: Record<string, LucideIcon> = {
  Sparkles,
  Bot,
  Brain,
  Zap,
  Rocket,
  Gem,
  Star,
  Target,
};

export const AVATAR_KEYS = Object.keys(AVATAR_ICON) as (keyof typeof AVATAR_ICON)[];

export function getAvatarIcon(key: string | undefined): LucideIcon {
  if (!key) return Sparkles;
  return AVATAR_ICON[key] ?? Sparkles;
}

/**
 * Resolves an avatar reference into a renderable icon.
 * Accepts legacy emoji strings (returns fallback), new icon-name strings,
 * or undefined (returns domain-appropriate icon).
 */
export function resolveAgentIcon(
  avatar: string | undefined,
  domain: AgentDomain
): LucideIcon {
  if (avatar && AVATAR_ICON[avatar]) return AVATAR_ICON[avatar];
  return getDomainIcon(domain);
}
