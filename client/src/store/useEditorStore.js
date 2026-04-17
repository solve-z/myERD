import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { addEdge, applyNodeChanges, applyEdgeChanges, MarkerType } from '@xyflow/react';

const useEditorStore = (set, get) => ({
  nodes: [],
  edges: [],
  isExportModalOpen: false,
  selectedEdgeType: '1:n', // 기본값 1:N

  setExportModalOpen: (open) => set({ isExportModalOpen: open }),
  setSelectedEdgeType: (type) => set({ selectedEdgeType: type }),

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    const edgeType = get().selectedEdgeType;
    let markerEnd = { type: MarkerType.ArrowClosed, color: '#3b82f6' }; // Default 1:N (Blue)
    let markerStart = null;
    let style = { stroke: '#3b82f6', strokeWidth: 2 };
    let animated = false;

    if (edgeType === '1:1') {
      markerEnd = { type: MarkerType.Arrow, color: '#94a3b8' };
      style = { stroke: '#94a3b8', strokeWidth: 2 };
    } else if (edgeType === 'm:n') {
      markerStart = { type: MarkerType.ArrowClosed, color: '#8b5cf6' };
      markerEnd = { type: MarkerType.ArrowClosed, color: '#8b5cf6' };
      style = { stroke: '#8b5cf6', strokeWidth: 2, strokeDasharray: '5,5' };
      animated = true; // M:N은 복잡한 관계임을 나타내기 위해 애니메이션 추가
    }

    const newEdge = {
      ...connection,
      id: `e-${Date.now()}`,
      type: 'smoothstep',
      style,
      markerEnd,
      markerStart,
      animated,
      data: { type: edgeType }
    };

    set({
      edges: addEdge(newEdge, get().edges),
    });
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
    });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
      ),
    });
  },

  addColumn: (nodeId) => {
    const newColumn = {
      id: `col-${Date.now()}`,
      name: 'new_column',
      type: 'VARCHAR(255)',
      pk: false,
    };
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              columns: [...(node.data.columns || []), newColumn],
            },
          };
        }
        return node;
      }),
    });
  },

  updateColumn: (nodeId, columnId, updates) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              columns: node.data.columns.map((col) =>
                col.id === columnId ? { ...col, ...updates } : col
              ),
            },
          };
        }
        return node;
      }),
    });
  },

  deleteColumn: (nodeId, columnId) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              columns: node.data.columns.filter((col) => col.id !== columnId),
            },
          };
        }
        return node;
      }),
      edges: get().edges.filter(
        (edge) =>
          !(
            (edge.source === nodeId && edge.sourceHandle === columnId) ||
            (edge.target === nodeId && edge.targetHandle === columnId)
          )
      ),
    });
  },
});

export const useStore = create(
  persist(useEditorStore, {
    name: 'erd-editor-storage',
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
      nodes: state.nodes,
      edges: state.edges,
    }),
  })
);
