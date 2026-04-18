'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Blocks,
  FileCode2,
  Bot,
  Store,
  FlaskConical,
  ChevronLeft,
  ChevronRight,
  Wallet,
  Zap,
  Home,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useWallet } from '@/lib/context/WalletContext';

const navItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Agent Builder',
    href: '/builder',
    icon: Blocks,
  },
  {
    label: 'Templates',
    href: '/templates',
    icon: FileCode2,
  },
  {
    label: 'My Agents',
    href: '/agents',
    icon: Bot,
  },
  {
    label: 'Marketplace',
    href: '/marketplace',
    icon: Store,
  },
  {
    label: 'Simulation',
    href: '/simulation',
    icon: FlaskConical,
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, shortAddress, openModal, disconnect } = useWallet();

  return (
    <aside
      className={cn(
        'relative flex flex-col h-full bg-surface border-r border-border transition-all duration-300 ease-in-out shrink-0',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo / Brand */}
      <div
        className={cn(
          'flex items-center h-16 border-b border-border px-4 shrink-0',
          collapsed ? 'justify-center' : 'gap-3'
        )}
      >
        {/* Icon mark */}
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-light shrink-0">
          <Zap className="w-4 h-4 text-primary" />
        </div>

        {/* Wordmark */}
        {!collapsed && (
          <span
            className="text-base font-extrabold tracking-widest"
            style={{
              background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            POLYCRUZ
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 group',
                collapsed ? 'justify-center' : '',
                isActive
                  ? 'bg-primary-light text-primary'
                  : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon
                className={cn(
                  'shrink-0 transition-colors duration-150',
                  collapsed ? 'w-5 h-5' : 'w-4 h-4',
                  isActive
                    ? 'text-primary'
                    : 'text-foreground-muted group-hover:text-foreground-secondary'
                )}
              />
              {!collapsed && <span>{label}</span>}

              {/* Active indicator bar */}
              {isActive && !collapsed && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Back to site */}
      <div className={cn('border-t border-border p-2 shrink-0', collapsed ? 'px-2' : '')}>
        <Link
          href="/"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-foreground-muted hover:text-foreground hover:bg-surface-hover transition-all',
            collapsed && 'justify-center'
          )}
          title={collapsed ? 'Back to site' : undefined}
        >
          <Home className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Back to site</span>}
        </Link>
      </div>

      {/* Wallet Section */}
      <div className={cn('border-t border-border p-3 shrink-0', collapsed ? 'px-2' : '')}>
        {collapsed ? (
          <button
            onClick={isAuthenticated ? disconnect : openModal}
            className="flex items-center justify-center w-full h-10 rounded-lg bg-primary-light text-primary hover:bg-primary hover:text-white transition-all duration-150"
            title={isAuthenticated ? `Connected: ${shortAddress}` : 'Connect Wallet'}
          >
            <Wallet className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={isAuthenticated ? disconnect : openModal}
            className="flex items-center gap-2.5 w-full rounded-lg px-3 py-2.5 bg-primary-light border border-primary/20 text-primary text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-all duration-150 group"
          >
            <Wallet className="w-4 h-4 shrink-0" />
            <span className="flex-1 text-left">
              {isAuthenticated ? shortAddress : 'Connect Wallet'}
            </span>
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed((prev) => !prev)}
        className={cn(
          'absolute -right-3 top-1/2 -translate-y-1/2 z-10',
          'flex items-center justify-center w-6 h-6 rounded-full',
          'bg-surface border border-border text-foreground-muted',
          'hover:bg-surface-hover hover:text-foreground hover:border-border-hover',
          'transition-all duration-150 shadow-md'
        )}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>
    </aside>
  );
}
