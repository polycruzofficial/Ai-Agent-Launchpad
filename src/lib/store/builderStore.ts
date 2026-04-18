import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from '@xyflow/react';
import type { BuilderNode, BuilderEdge } from '../types/builder';

const defaultNodes: BuilderNode[] = [
  {
    id: 'identity-1',
    type: 'identity',
    position: { x: 250, y: 50 },
    data: {
      label: 'Agent Identity',
      type: 'identity',
      config: { name: '', avatar: '', description: '', domain: 'nft-curator' },
      isConfigured: false,
    },
  },
  {
    id: 'goal-1',
    type: 'goal',
    position: { x: 250, y: 200 },
    data: {
      label: 'Goal',
      type: 'goal',
      config: { naturalLanguage: '', priority: 'medium' },
      isConfigured: false,
    },
  },
  {
    id: 'trigger-1',
    type: 'trigger',
    position: { x: 50, y: 380 },
    data: {
      label: 'Trigger',
      type: 'trigger',
      config: { triggerType: 'time', cron: '*/5 * * * *' },
      isConfigured: false,
    },
  },
  {
    id: 'memory-1',
    type: 'memory',
    position: { x: 450, y: 380 },
    data: {
      label: 'Memory',
      type: 'memory',
      config: { shortTerm: true, longTerm: false, shared: false },
      isConfigured: false,
    },
  },
  {
    id: 'action-1',
    type: 'action',
    position: { x: 250, y: 550 },
    data: {
      label: 'Actions',
      type: 'action',
      config: { actions: [] },
      isConfigured: false,
    },
  },
];

const defaultEdges: BuilderEdge[] = [
  { id: 'e-identity-goal', source: 'identity-1', target: 'goal-1', animated: true },
  { id: 'e-goal-trigger', source: 'goal-1', target: 'trigger-1', animated: true },
  { id: 'e-goal-memory', source: 'goal-1', target: 'memory-1', animated: true },
  { id: 'e-trigger-action', source: 'trigger-1', target: 'action-1', animated: true },
  { id: 'e-memory-action', source: 'memory-1', target: 'action-1', animated: true },
];

interface BuilderStore {
  nodes: BuilderNode[];
  edges: BuilderEdge[];
  selectedNodeId: string | null;
  configPanelOpen: boolean;

  onNodesChange: (changes: NodeChange<BuilderNode>[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  selectNode: (id: string | null) => void;
  updateNodeConfig: (nodeId: string, config: Record<string, unknown>) => void;
  setConfigPanelOpen: (open: boolean) => void;
  addNode: (node: BuilderNode) => void;
  removeNode: (nodeId: string) => void;

  resetCanvas: () => void;
  loadFromTemplate: (nodes: BuilderNode[], edges: BuilderEdge[]) => void;
  exportConfig: () => object;
}

export const useBuilderStore = create<BuilderStore>((set, get) => ({
  nodes: defaultNodes,
  edges: defaultEdges,
  selectedNodeId: null,
  configPanelOpen: false,

  onNodesChange: (changes) =>
    set({ nodes: applyNodeChanges(changes, get().nodes) }),

  onEdgesChange: (changes) =>
    set({ edges: applyEdgeChanges(changes, get().edges) }),

  onConnect: (connection) =>
    set({ edges: addEdge({ ...connection, animated: true }, get().edges) }),

  selectNode: (id) => set({ selectedNodeId: id, configPanelOpen: id !== null }),

  updateNodeConfig: (nodeId, config) =>
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                config: { ...node.data.config, ...config },
                isConfigured: true,
              },
            }
          : node
      ),
    }),

  setConfigPanelOpen: (open) => set({ configPanelOpen: open }),

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  removeNode: (nodeId) =>
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
    }),

  resetCanvas: () => set({ nodes: defaultNodes, edges: defaultEdges, selectedNodeId: null }),

  loadFromTemplate: (nodes, edges) =>
    set({ nodes, edges, selectedNodeId: null }),

  exportConfig: () => {
    const { nodes, edges } = get();
    return {
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.data.type,
        config: n.data.config,
      })),
      edges: edges.map((e) => ({
        source: e.source,
        target: e.target,
      })),
      exportedAt: new Date().toISOString(),
    };
  },
}));
