'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { User } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNodeData } from '@/lib/types/builder';

export function IdentityNode({ id, data, selected }: NodeProps) {
  const nodeData = data as BuilderNodeData;
  const selectNode = useBuilderStore((s) => s.selectNode);

  const name = nodeData.config?.name as string | undefined;
  const domain = nodeData.config?.domain as string | undefined;
  const configured = nodeData.isConfigured;

  return (
    <div
      onClick={() => selectNode(id)}
      className={cn(
        'relative w-[220px] rounded-xl bg-surface border border-border cursor-pointer',
        'transition-all duration-150 hover:border-border-hover',
        'border-l-4',
        selected && 'ring-2 ring-primary/40'
      )}
      style={{ borderLeftColor: '#7c3aed' }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-light shrink-0">
          <User className="w-4 h-4 text-primary" />
        </div>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Identity
        </span>
        {configured && (
          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-3" />

      {/* Body */}
      <div className="px-3 py-2.5">
        {configured && (name || domain) ? (
          <div className="space-y-1">
            {name && (
              <p className="text-sm font-medium text-foreground truncate">{name}</p>
            )}
            {domain && (
              <p className="text-xs text-foreground-muted truncate capitalize">
                {domain.replace(/-/g, ' ')}
              </p>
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
        className="!w-3 !h-3 !bg-primary !border-2 !border-background !rounded-full"
      />
    </div>
  );
}
