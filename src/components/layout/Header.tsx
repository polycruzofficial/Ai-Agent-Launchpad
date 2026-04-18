'use client';

import { useState } from 'react';
import { Search, Bell, Wallet, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useWallet } from '@/lib/context/WalletContext';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [hasNotifications] = useState(true);
  const { isAuthenticated, shortAddress, openModal } = useWallet();

  return (
    <header className="flex items-center gap-4 h-16 px-6 bg-surface border-b border-border shrink-0">
      {/* Page Title */}
      <h1 className="text-lg font-semibold text-foreground shrink-0 mr-2">{title}</h1>

      {/* Search Input */}
      <div
        className={cn(
          'flex items-center gap-2.5 flex-1 max-w-sm h-9 rounded-lg px-3',
          'bg-background-secondary border transition-all duration-150',
          searchFocused
            ? 'border-primary/50 ring-2 ring-primary/10'
            : 'border-border hover:border-border-hover'
        )}
      >
        <Search
          className={cn(
            'w-4 h-4 shrink-0 transition-colors duration-150',
            searchFocused ? 'text-primary' : 'text-foreground-muted'
          )}
        />
        <input
          type="text"
          placeholder="Search agents, templates..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-muted outline-none min-w-0"
        />
        {searchValue && (
          <button
            onClick={() => setSearchValue('')}
            className="shrink-0 text-foreground-muted hover:text-foreground transition-colors duration-150"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Notification Bell */}
        <button
          className="relative flex items-center justify-center w-9 h-9 rounded-lg text-foreground-secondary hover:bg-surface-hover hover:text-foreground border border-transparent hover:border-border transition-all duration-150"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          {hasNotifications && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary ring-2 ring-surface" />
          )}
        </button>

        {/* Network Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-success-light border border-success/20">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-medium text-success">Polygon</span>
        </div>

        {/* Connect / Wallet Button */}
        <button
          onClick={openModal}
          className={cn(
            'flex items-center gap-2 h-9 px-4 rounded-lg text-sm font-semibold transition-all duration-150 hover:opacity-90 active:scale-95',
            isAuthenticated
              ? 'bg-surface border border-border text-foreground hover:bg-surface-hover'
              : 'text-white shadow-lg'
          )}
          style={
            isAuthenticated
              ? undefined
              : {
                  background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
                  boxShadow: '0 0 16px rgba(124, 58, 237, 0.35)',
                }
          }
        >
          {isAuthenticated ? (
            <>
              <span className="w-2 h-2 rounded-full bg-success animate-pulse shrink-0" />
              <span className="hidden sm:inline font-mono text-xs">{shortAddress}</span>
            </>
          ) : (
            <>
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">Connect Wallet</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
