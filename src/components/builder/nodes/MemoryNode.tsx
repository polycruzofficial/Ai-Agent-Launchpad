'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Brain } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNodeData } from '@/lib/types/builder';

export function MemoryNode({ id, data, selected }: NodeProps) {
  const nodeData = data as BuilderNodeData;
  const selectNode = useBuilderStore((s) => s.selectNode);

  const shortTerm = nodeData.config?.shortTerm as boolean | undefined;
  const longTerm = nodeData.config?.longTerm as boolean | undefined;
  const shared = nodeData.config?.shared as boolean | undefined;
  const configured = nodeData.isConfigured;

  const enabledTypes: string[] = [];
  if (shortTerm) enabledTypes.push('Short-term');
  if (longTerm) enabledTypes.push('Long-term');
  if (shared) enabledTypes.push('Shared');

  return (
    <div
      onClick={() => selectNode(id)}
      className={cn(
        'relative w-[220px] rounded-xl bg-surface border border-border cursor-pointer',
        'transition-all duration-150 hover:border-border-hover',
        'border-l-4',
        selected && 'ring-2 ring-success/40'
      )}
      style={{ borderLeftColor: '#10b981' }}
    >
      {/* Target Handle — top */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        className="!w-3 !h-3 !border-2 !border-background !rounded-full"
        style={{ background: '#10b981' }}
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
          style={{ background: 'rgba(16, 185, 129, 0.15)' }}
        >
          <Brain className="w-4 h-4" style={{ color: '#10b981' }} />
        </div>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Memory
        </span>
        {configured && (
          <span
            className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: '#10b981' }}
          />
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-3" />

      {/* Body */}
      <div className="px-3 py-2.5">
        {configured && enabledTypes.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {enabledTypes.map((t) => (
              <span
                key={t}
                className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold"
                style={{
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: '#10b981',
                }}
              >
                {t}
              </span>
            ))}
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
        className="!w-3 !h-3 !border-2 !border-background !rounded-full"
        style={{ background: '#10b981' }}
      />
    </div>
  );
}
