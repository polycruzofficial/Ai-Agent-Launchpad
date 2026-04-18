'use client';

// Reown AppKit provides its own wallet modal via useAppKit().open().
// This file is kept as a no-op shim for backward-compatibility with any
// existing imports; AppKit handles all wallet UI.
export function WalletModal() {
  return null;
}
