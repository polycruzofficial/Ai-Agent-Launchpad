import type { Node, Edge } from '@xyflow/react';

export type BuilderNodeType = 'identity' | 'goal' | 'trigger' | 'memory' | 'action';

export interface BuilderNodeData extends Record<string, unknown> {
  label: string;
  type: BuilderNodeType;
  config: Record<string, unknown>;
  isConfigured: boolean;
}

export type BuilderNode = Node<BuilderNodeData>;
export type BuilderEdge = Edge;

export interface CanvasState {
  nodes: BuilderNode[];
  edges: BuilderEdge[];
  selectedNodeId: string | null;
}
