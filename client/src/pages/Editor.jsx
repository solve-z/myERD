import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useStore } from '../store/useEditorStore.js';
import TableNode from '../components/TableNode/TableNode.jsx';
import Toolbar from '../components/Toolbar/Toolbar.jsx';
import ExportModal from '../components/ExportModal/ExportModal.jsx';
import { projects as projectsApi } from '../utils/api';

const nodeTypes = {
  tableNode: TableNode,
};

const Editor = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { 
    nodes, edges, onNodesChange, onEdgesChange, onConnect, setNodes, setEdges 
  } = useStore();
  const [loading, setLoading] = useState(!!projectId);
  const [dragStartPos, setDragStartPos] = useState(null);

  // 선 클릭 시 삭제 기능
  const onEdgeClick = (evt, edge) => {
    evt.stopPropagation();
    if (window.confirm('Delete this relationship?')) {
      const changes = [{ id: edge.id, type: 'remove' }];
      onEdgesChange(changes);
    }
  };

  // 노드 드래그 시작 시 위치 저장
  const onNodeDragStart = (evt, node) => {
    setDragStartPos({ x: node.position.x, y: node.position.y });
  };

  // Shift 키를 이용한 정렬 드래그
  const onNodeDrag = (evt, node) => {
    if (evt.shiftKey && dragStartPos) {
      const dx = Math.abs(node.position.x - dragStartPos.x);
      const dy = Math.abs(node.position.y - dragStartPos.y);

      if (dx > dy) {
        node.position.y = dragStartPos.y;
      } else {
        node.position.x = dragStartPos.x;
      }
    }
  };

  const onNodeDragStop = () => {
    setDragStartPos(null);
  };

  useEffect(() => {
    const fetchProject = async () => {
      if (!projectId) return;

      try {
        const { data } = await projectsApi.get(projectId);
        const diagramData = JSON.parse(data.diagram.data);
        setNodes(diagramData.nodes || []);
        setEdges(diagramData.edges || []);
      } catch (err) {
        console.error(err);
        alert('Failed to load project');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  const handleSave = async () => {
    if (!projectId) {
      alert('Please login to save your project');
      navigate('/login');
      return;
    }

    try {
      await projectsApi.update(projectId, undefined, { nodes, edges });
      alert('Project saved successfully!');
    } catch (err) {
      alert('Failed to save project');
    }
  };

  return (
    <div className="flex flex-col w-screen h-screen bg-slate-50 overflow-hidden">
      <Toolbar onSave={handleSave} isSavedProject={!!projectId} />
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeDragStart={onNodeDragStart}
          onNodeDrag={onNodeDrag}
          onNodeDragStop={onNodeDragStop}
          onEdgeClick={onEdgeClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#cbd5e1" variant="dots" gap={20} size={1} />
          <Controls />
        </ReactFlow>
      </div>
      <ExportModal />
    </div>
  );
};

export default Editor;
