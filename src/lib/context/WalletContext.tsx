'use client';

import { useAccount, useDisconnect, useChainId } from 'wagmi';
import { getAppKitModal } from '@/lib/wallet/config';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function shorten(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

// ─── Public hook (same shape as the old custom context) ────────────────────

export function useWallet() {
  const { address, isConnected, status } = useAccount();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();

  const openModal = () => {
    const modal = getAppKitModal();
    modal?.open();
  };

  const openAccount = () => {
    const modal = getAppKitModal();
    modal?.open({ view: 'Account' });
  };

  return {
    address: address ?? null,
    chainId: chainId ?? null,
    isConnected,
    isAuthenticated: isConnected && !!address,
    step: status,
    activeWalletId: null as string | null,
    error: null as string | null,
    shortAddress: address ? shorten(address) : null,
    openModal,
    closeModal: openAccount,
    isModalOpen: false,
    disconnect: () => disconnect(),
    connectAndSign: async () => openModal(),
  };
}
