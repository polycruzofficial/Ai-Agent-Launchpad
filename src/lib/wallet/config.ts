'use client';

import { cookieStorage, createStorage } from 'wagmi';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { mainnet, polygon, arbitrum, base, optimism } from '@reown/appkit/networks';
import type { AppKitNetwork } from '@reown/appkit/networks';
import { createAppKit } from '@reown/appkit/react';

// ─── Reown WalletConnect project ID ─────────────────────────────────────────
// Provided by user for Polycruz Agent Studio
export const projectId = '34fc8a5eafe142d51473e7e17e495d9c';

// ─── Supported networks (Polycruz is multichain) ────────────────────────────
export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [
  polygon,
  mainnet,
  arbitrum,
  base,
  optimism,
];

// ─── Wagmi adapter (single source of truth for wagmi config) ────────────────
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({ storage: cookieStorage }),
  ssr: true,
  projectId,
  networks,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

// ─── AppKit modal (client-only; guarded for SSR) ────────────────────────────
const metadata = {
  name: 'Polycruz Agent Studio',
  description: 'No-Code AI Agent Launchpad for Web3',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://polycruz.ai',
  icons: ['https://polycruz.ai/favicon.ico'],
};

type AppKitInstance = ReturnType<typeof createAppKit>;

let appKitModal: AppKitInstance | null = null;

export function getAppKitModal(): AppKitInstance | null {
  if (typeof window === 'undefined') return null;
  if (!appKitModal) {
    appKitModal = createAppKit({
      adapters: [wagmiAdapter],
      projectId,
      networks,
      metadata,
      features: {
        analytics: false,
        email: false,
        socials: false,
      },
      themeMode: 'dark',
      themeVariables: {
        '--w3m-accent': '#7c3aed',
        '--w3m-border-radius-master': '2px',
      },
    });
  }
  return appKitModal;
}
