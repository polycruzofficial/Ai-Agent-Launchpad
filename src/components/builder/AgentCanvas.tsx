'use client';

import { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type NodeTypes,
  type NodeMouseHandler,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { RotateCcw, Download, Plus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useBuilderStore } from '@/lib/store/builderStore';
import type { BuilderNode } from '@/lib/types/builder';

import { IdentityNode } from './nodes/IdentityNode';
import { GoalNode } from './nodes/GoalNode';
import { TriggerNode } from './nodes/TriggerNode';
import { MemoryNode } from './nodes/MemoryNode';
import { ActionNode } from './nodes/ActionNode';

// Define nodeTypes OUTSIDE component to prevent re-renders on every render
const nodeTypes: NodeTypes = {
  identity: IdentityNode,
  goal: GoalNode,
  trigger: TriggerNode,
  memory: MemoryNode,
  action: ActionNode,
};

const ADD_NODE_OPTIONS = [
  { label: 'Identity', type: 'identity' },
  { label: 'Goal', type: 'goal' },
  { label: 'Trigger', type: 'trigger' },
  { label: 'Memory', type: 'memory' },
  { label: 'Action', type: 'action' },
] as const;

export function AgentCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectNode,
    resetCanvas,
    exportConfig,
    addNode,
  } = useBuilderStore();

  const [addMenuOpen, setAddMenuOpen] = useState(false);

  const handleNodeClick: NodeMouseHandler<BuilderNode> = useCallback(
    (_event, node) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  const handlePaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  const handleExport = useCallback(() => {
    const config = exportConfig();
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent-config.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [exportConfig]);

  const handleAddNode = useCallback(
    (type: string) => {
      const id = `${type}-${Date.now()}`;
      const newNode: BuilderNode = {
        id,
        type,
        position: { x: 150 + Math.random() * 200, y: 150 + Math.random() * 200 },
        data: {
          label: type.charAt(0).toUpperCase() + type.slice(1),
          type: type as BuilderNode['data']['type'],
          config: {},
          isConfigured: false,
        },
      };
      addNode(newNode);
      setAddMenuOpen(false);
    },
    [addNode]
  );

  return (
    <div className="relative flex flex-col w-full h-full">
      {/* Toolbar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {/* Reset */}
        <button
          onClick={resetCanvas}
          className={cn(
            'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium',
            'bg-surface border border-border text-foreground-secondary',
            'hover:bg-surface-hover hover:text-foreground hover:border-border-hover',
            'transition-all duration-150'
          )}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Canvas
        </button>

        {/* Export */}
        <button
          onClick={handleExport}
          className={cn(
            'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium',
            'bg-surface border border-border text-foreground-secondary',
            'hover:bg-surface-hover hover:text-foreground hover:border-border-hover',
            'transition-all duration-150'
          )}
        >
          <Download className="w-3.5 h-3.5" />
          Export Config
        </button>

        {/* Add Node dropdown */}
        <div className="relative">
          <button
            onClick={() => setAddMenuOpen((prev) => !prev)}
            className={cn(
              'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold',
              'bg-primary text-white',
              'hover:bg-primary-hover',
              'transition-all duration-150'
            )}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Node
            <ChevronDown className="w-3 h-3 ml-0.5" />
          </button>

          {addMenuOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-40 rounded-lg bg-surface border border-border shadow-xl overflow-hidden z-20">
              {ADD_NODE_OPTIONS.map((opt) => (
                <button
                  key={opt.type}
                  onClick={() => handleAddNode(opt.type)}
                  className="flex items-center w-full px-3 py-2 text-xs font-medium text-foreground-secondary hover:bg-surface-hover hover:text-foreground transition-colors duration-100"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        className="bg-background-secondary"
        defaultEdgeOptions={{ animated: true, style: { stroke: '#7c3aed', strokeWidth: 2 } }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="var(--border)"
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(node) => {
            const colorMap: Record<string, string> = {
              identity: '#7c3aed',
              goal: '#22d3ee',
              trigger: '#f59e0b',
              memory: '#10b981',
              action: '#ef4444',
            };
            return colorMap[node.type ?? ''] ?? '#2a2a40';
          }}
          maskColor="rgba(6, 6, 11, 0.6)"
        />
      </ReactFlow>
    </div>
  );
}
