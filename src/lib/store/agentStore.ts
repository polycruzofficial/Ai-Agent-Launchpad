import { create } from 'zustand';
import type { Agent, AgentStatus, SimulationResult } from '../types/agent';
import { mockAgents } from '../templates/mockAgents';

interface AgentStore {
  agents: Agent[];
  selectedAgentId: string | null;
  filter: AgentStatus | 'all';

  setFilter: (filter: AgentStatus | 'all') => void;
  selectAgent: (id: string | null) => void;
  addAgent: (agent: Agent) => void;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  deleteAgent: (id: string) => void;
  pauseAgent: (id: string) => void;
  resumeAgent: (id: string) => void;
  stopAgent: (id: string) => void;

  // Simulation
  simulationResults: SimulationResult[];
  addSimulationResult: (result: SimulationResult) => void;

  getAgent: (id: string) => Agent | undefined;
  getFilteredAgents: () => Agent[];
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: mockAgents,
  selectedAgentId: null,
  filter: 'all',

  setFilter: (filter) => set({ filter }),
  selectAgent: (id) => set({ selectedAgentId: id }),

  addAgent: (agent) => set((state) => ({ agents: [...state.agents, agent] })),

  updateAgent: (id, updates) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      ),
    })),

  deleteAgent: (id) =>
    set((state) => ({ agents: state.agents.filter((a) => a.id !== id) })),

  pauseAgent: (id) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, status: 'paused' as const, updatedAt: new Date().toISOString() } : a
      ),
    })),

  resumeAgent: (id) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, status: 'active' as const, updatedAt: new Date().toISOString() } : a
      ),
    })),

  stopAgent: (id) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, status: 'stopped' as const, updatedAt: new Date().toISOString() } : a
      ),
    })),

  simulationResults: [],
  addSimulationResult: (result) =>
    set((state) => ({ simulationResults: [...state.simulationResults, result] })),

  getAgent: (id) => get().agents.find((a) => a.id === id),

  getFilteredAgents: () => {
    const { agents, filter } = get();
    if (filter === 'all') return agents;
    return agents.filter((a) => a.status === filter);
  },
}));
