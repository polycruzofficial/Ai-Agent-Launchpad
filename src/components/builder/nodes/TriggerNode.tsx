'use client';

import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNodeData } from '@/lib/types/builder';

const TRIGGER_LABELS: Record<string, string> = {
  time: 'Time / Cron',
  event: 'On-Chain Event',
  webhook: 'Webhook',
  manual: 'Manual',
  price: 'Price Alert',
};

export function TriggerNode({ id, data, selected }: NodeProps) {
  const nodeData = data as BuilderNodeData;
  const selectNode = useBuilderStore((s) => s.selectNode);

  const triggerType = nodeData.config?.triggerType as string | undefined;
  const configured = nodeData.isConfigured;

  return (
    <div
      onClick={() => selectNode(id)}
      className={cn(
        'relative w-[220px] rounded-xl bg-surface border border-border cursor-pointer',
        'transition-all duration-150 hover:border-border-hover',
        'border-l-4',
        selected && 'ring-2 ring-warning/40'
      )}
      style={{ borderLeftColor: '#f59e0b' }}
    >
      {/* Target Handle — top */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        className="!w-3 !h-3 !border-2 !border-background !rounded-full"
        style={{ background: '#f59e0b' }}
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
          style={{ background: 'rgba(245, 158, 11, 0.15)' }}
        >
          <Zap className="w-4 h-4" style={{ color: '#f59e0b' }} />
        </div>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Trigger
        </span>
        {configured && (
          <span
            className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: '#f59e0b' }}
          />
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-3" />

      {/* Body */}
      <div className="px-3 py-2.5">
        {configured && triggerType ? (
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold"
              style={{
                background: 'rgba(245, 158, 11, 0.15)',
                color: '#f59e0b',
              }}
            >
              {TRIGGER_LABELS[triggerType] ?? triggerType}
            </span>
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
        style={{ background: '#f59e0b' }}
      />
    </div>
  );
}
