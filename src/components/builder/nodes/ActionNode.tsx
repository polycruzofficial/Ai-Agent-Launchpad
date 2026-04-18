'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNodeData } from '@/lib/types/builder';

export function ActionNode({ id, data, selected }: NodeProps) {
  const nodeData = data as BuilderNodeData;
  const selectNode = useBuilderStore((s) => s.selectNode);

  const actions = nodeData.config?.actions as unknown[] | undefined;
  const count = Array.isArray(actions) ? actions.length : 0;
  const configured = nodeData.isConfigured;

  return (
    <div
      onClick={() => selectNode(id)}
      className={cn(
        'relative w-[220px] rounded-xl bg-surface border border-border cursor-pointer',
        'transition-all duration-150 hover:border-border-hover',
        'border-l-4',
        selected && 'ring-2 ring-danger/40'
      )}
      style={{ borderLeftColor: '#ef4444' }}
    >
      {/* Target Handle — top only (terminal node) */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        className="!w-3 !h-3 !border-2 !border-background !rounded-full"
        style={{ background: '#ef4444' }}
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
          style={{ background: 'rgba(239, 68, 68, 0.15)' }}
        >
          <Play className="w-4 h-4" style={{ color: '#ef4444' }} />
        </div>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Actions
        </span>
        {configured && (
          <span
            className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: '#ef4444' }}
          />
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-3" />

      {/* Body */}
      <div className="px-3 py-2.5">
        {configured && count > 0 ? (
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold"
              style={{
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#ef4444',
              }}
            >
              {count}
            </span>
            <span className="text-sm text-foreground-secondary">
              {count === 1 ? 'action' : 'actions'} configured
            </span>
          </div>
        ) : (
          <p className="text-xs text-foreground-muted italic">Click to configure</p>
        )}
      </div>
    </div>
  );
}
