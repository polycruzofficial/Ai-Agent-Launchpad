'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Target } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNodeData } from '@/lib/types/builder';

export function GoalNode({ id, data, selected }: NodeProps) {
  const nodeData = data as BuilderNodeData;
  const selectNode = useBuilderStore((s) => s.selectNode);

  const goal = nodeData.config?.naturalLanguage as string | undefined;
  const priority = nodeData.config?.priority as string | undefined;
  const configured = nodeData.isConfigured;

  const priorityColors: Record<string, string> = {
    high: 'text-danger bg-danger-light',
    medium: 'text-warning bg-warning-light',
    low: 'text-success bg-success-light',
  };

  return (
    <div
      onClick={() => selectNode(id)}
      className={cn(
        'relative w-[220px] rounded-xl bg-surface border border-border cursor-pointer',
        'transition-all duration-150 hover:border-border-hover',
        'border-l-4',
        selected && 'ring-2 ring-accent/40'
      )}
      style={{ borderLeftColor: '#22d3ee' }}
    >
      {/* Target Handle — top */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        className="!w-3 !h-3 !bg-accent !border-2 !border-background !rounded-full"
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
          style={{ background: 'rgba(34, 211, 238, 0.15)' }}
        >
          <Target className="w-4 h-4" style={{ color: '#22d3ee' }} />
        </div>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Goal
        </span>
        {configured && (
          <span
            className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: '#22d3ee' }}
          />
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-3" />

      {/* Body */}
      <div className="px-3 py-2.5">
        {configured && goal ? (
          <div className="space-y-1.5">
            <p className="text-sm text-foreground line-clamp-2 leading-snug">{goal}</p>
            {priority && (
              <span
                className={cn(
                  'inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider',
                  priorityColors[priority] ?? 'text-foreground-muted bg-surface-hover'
                )}
              >
                {priority}
              </span>
            )}
          </div>
        ) : (
          <p className="text-xs text-foreground-muted italic">Click to configure</p>
        )}
      </div>

      {/* Source Handle — bottom */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        className="!w-3 !h-3 !bg-accent !border-2 !border-background !rounded-full"
        style={{ '--xy-handle-background-color': '#22d3ee' } as React.CSSProperties}
      />
    </div>
  );
}
